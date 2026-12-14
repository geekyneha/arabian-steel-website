import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { mock } from "node:test";
import handler from "../../api/contact.js";

const originalApiKey = process.env.RESEND_API_KEY;
const originalSender = process.env.CONTACT_FROM_EMAIL;

function createResponse() {
  return {
    headers: {},
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

function post(body) {
  return handler({ method: "POST", headers: {}, body }, createResponse());
}

afterEach(() => {
  if (originalApiKey === undefined) delete process.env.RESEND_API_KEY;
  else process.env.RESEND_API_KEY = originalApiKey;
  if (originalSender === undefined) delete process.env.CONTACT_FROM_EMAIL;
  else process.env.CONTACT_FROM_EMAIL = originalSender;
  mock.restoreAll();
});

test("rejects methods other than POST", async () => {
  const response = createResponse();
  await handler({ method: "GET", headers: {} }, response);
  assert.equal(response.statusCode, 405);
  assert.equal(response.headers.Allow, "POST");
});

test("validates fields before calling the email provider", async () => {
  const response = await post({ name: "Visitor", email: "invalid", message: "Too short" });
  assert.equal(response.statusCode, 400);
});

test("rejects oversized request bodies", async () => {
  const response = await handler(
    { method: "POST", headers: { "content-length": "12001" }, body: {} },
    createResponse(),
  );
  assert.equal(response.statusCode, 413);
});

test("accepts honeypot submissions without contacting the email provider", async () => {
  mock.method(globalThis, "fetch", async () => {
    assert.fail("Honeypot submissions must not reach the email provider.");
  });
  const response = await post({ website: "spam" });
  assert.equal(response.statusCode, 200);
});

test("reports missing Resend configuration instead of claiming delivery", async () => {
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_FROM_EMAIL;
  const response = await post({ name: "Visitor", email: "visitor@example.com", message: "Project enquiry details" });
  assert.equal(response.statusCode, 503);
});

test("sends a validated enquiry to the configured recipient", async () => {
  process.env.RESEND_API_KEY = "test-api-key";
  process.env.CONTACT_FROM_EMAIL = "Arabian Steel <website@example.com>";
  let sentMessage;
  mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url, "https://api.resend.com/emails");
    assert.equal(options.headers.Authorization, "Bearer test-api-key");
    sentMessage = JSON.parse(options.body);
    return { ok: true };
  });

  const response = await post({
    name: "<Customer>",
    email: "customer@example.com",
    organization: "Steel & Co",
    message: "Please contact me about an engineered vessel.",
  });

  assert.equal(response.statusCode, 201);
  assert.deepEqual(sentMessage.to, ["sales@arabiansteelco.com"]);
  assert.equal(sentMessage.reply_to, "customer@example.com");
  assert.match(sentMessage.html, /&lt;Customer&gt;/);
  assert.match(sentMessage.html, /Steel &amp; Co/);
});

test("reports provider delivery failure", async () => {
  process.env.RESEND_API_KEY = "test-api-key";
  process.env.CONTACT_FROM_EMAIL = "Arabian Steel <website@example.com>";
  mock.method(globalThis, "fetch", async () => ({ ok: false }));
  const response = await post({ name: "Visitor", email: "visitor@example.com", message: "Project enquiry details" });
  assert.equal(response.statusCode, 502);
});
