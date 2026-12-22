const test = require("node:test");
const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const origin = "http://127.0.0.1:" + (process.env.PORT || 4000);
async function call(method, path, expected, body, token) {
  const response = await fetch(origin + path, {
    method,
    body: JSON.stringify(body),
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
  });
  const data = await response.json();
  assert.equal(response.status, expected, JSON.stringify(data.error));
  assert.ok(!JSON.stringify(data).includes("passwordHash"));
  console.log(method, path, response.status, data.error || "OK");
  return data;
}
test("two students share a feed but only the author can change a report", async () => {
  const a = { email: randomUUID() + "@example.org", password: randomUUID() };
  const b = { ...a, email: randomUUID() + "@example.org" };
  await call("POST", "/auth/register", 400, {});
  await call("GET", "/reports", 401);
  for (const account of [a, b])
    await call("POST", "/auth/register", 201, account);
  await call("POST", "/auth/register", 409, a);
  await call("POST", "/auth/login", 401, { ...a, password: randomUUID() });
  const owner = (await call("POST", "/auth/login", 200, a)).token;
  const other = (await call("POST", "/auth/login", 200, b)).token;
  const item = {
    name: "Brass key",
    location: "Library",
    status: "Lost",
    category: "Keys",
    description: "Green key ring",
    contact: a.email,
  };
  await call("POST", "/reports", 400, {}, owner);
  const { report } = await call("POST", "/reports", 201, item, owner);
  const path = "/reports/" + report.id;
  assert.equal(
    (await call("GET", path, 200, undefined, other)).report.name,
    item.name,
  );
  await call("PUT", path, 403, item, other);
  await call("DELETE", path, 403, undefined, other);
  await call("PUT", path, 200, { ...item, status: "Found" }, owner);
  assert.equal(
    (await call("GET", path, 200, undefined, other)).report.status,
    "Found",
  );
  await call("DELETE", path, 200, undefined, owner);
  await call("GET", path, 404, undefined, owner);
  assert.ok(
    !(await call("GET", "/reports", 200, undefined, owner)).reports.some(
      (r) => r.id === report.id,
    ),
  );
});
