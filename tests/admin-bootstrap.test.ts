import assert from "node:assert/strict";
import test from "node:test";

import { validateAdminBootstrapInput } from "../server/admin-bootstrap.ts";

test("rejects missing bootstrap credentials instead of applying defaults", () => {
  const result = validateAdminBootstrapInput({});

  assert.deepEqual(result, {
    valid: false,
    message: "Username, password, and email are required",
  });
});

test("rejects non-object request bodies", () => {
  assert.equal(validateAdminBootstrapInput(["not", "an", "object"]).valid, false);
  assert.equal(validateAdminBootstrapInput(null).valid, false);
  assert.equal(validateAdminBootstrapInput("not-an-object").valid, false);
});

test("rejects short passwords", () => {
  const result = validateAdminBootstrapInput({
    username: "admin",
    password: "short",
    email: "admin@example.com",
  });

  assert.deepEqual(result, {
    valid: false,
    message: "Password must be at least 12 characters long",
  });
});

test("accepts operator-supplied credentials", () => {
  const result = validateAdminBootstrapInput({
    username: "site-owner",
    password: "a-unique-password-2026",
    email: "owner@example.com",
  });

  assert.deepEqual(result, {
    valid: true,
    value: {
      username: "site-owner",
      password: "a-unique-password-2026",
      email: "owner@example.com",
    },
  });
});
