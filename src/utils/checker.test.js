import test from "node:test";
import assert from "node:assert/strict";
import { checkShippingFormData } from "./checker.js";

test("failed validation leaves shared shipping fields untouched", () => {
  const email = Object.freeze({ id: "email", type: "email", value: " bad ", error: "" });
  const { valid, fields } = checkShippingFormData({ email });

  assert.equal(valid, false);
  assert.notEqual(fields.email, email);
  assert.equal(fields.email.value, "bad");
  assert.equal(fields.email.error, "Invalid email address");
});

test("successful validation returns trimmed fields and clears old errors", () => {
  const city = { id: "City", value: " Pune ", error: "Old error" };
  const { valid, fields } = checkShippingFormData({ City: city });

  assert.equal(valid, true);
  assert.deepEqual(fields.City, { id: "City", value: "Pune", error: "" });
  assert.equal(city.value, " Pune ");
});
