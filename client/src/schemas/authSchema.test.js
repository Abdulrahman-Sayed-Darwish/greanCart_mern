import { describe, it, expect } from "vitest";
import { loginSchema } from "./authSchema";

describe("loginSchema", () => {
  it("يقبل إيميل وباسورد صح", () => {
    const result = loginSchema.safeParse({
      email: "ahmed@test.com",
      password: "123456",
    });
    expect(result.success).toBe(true);
  });

  it("يرفض إيميل غلط", () => {
    const result = loginSchema.safeParse({
      email: "not-an-email",
      password: "123456",
    });
    expect(result.success).toBe(false);
  });

  it("يرفض باسورد فاضي", () => {
    const result = loginSchema.safeParse({
      email: "ahmed@test.com",
      password: "",
    });
    expect(result.success).toBe(false);
  });
});
