export interface AdminBootstrapInput {
  username: string;
  password: string;
  email: string;
}

export type AdminBootstrapValidation =
  | { valid: true; value: AdminBootstrapInput }
  | { valid: false; message: string };

export function validateAdminBootstrapInput(body: unknown): AdminBootstrapValidation {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return {
      valid: false,
      message: "A JSON object with username, password, and email is required",
    };
  }

  const { username, password, email } = body as Record<string, unknown>;
  if (
    typeof username !== "string" ||
    typeof password !== "string" ||
    typeof email !== "string" ||
    !username.trim() ||
    !password ||
    !email.trim()
  ) {
    return {
      valid: false,
      message: "Username, password, and email are required",
    };
  }

  if (password.length < 12) {
    return {
      valid: false,
      message: "Password must be at least 12 characters long",
    };
  }

  return { valid: true, value: { username, password, email } };
}
