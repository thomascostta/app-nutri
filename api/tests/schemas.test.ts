import { describe, expect, it } from "vitest";
import { loginBodySchema } from "../src/schemas/auth.schema";
import { aiActionsResponseSchema } from "../src/schemas/ai-actions.schema";
import { patchPatientBodySchema } from "../src/schemas/patient.schema";

describe("loginBodySchema", () => {
  it("accepts valid credentials", () => {
    const result = loginBodySchema.parse({
      email: "nutri@demo.com",
      password: "Nutri@123",
    });
    expect(result.email).toBe("nutri@demo.com");
  });

  it("rejects invalid email", () => {
    expect(() =>
      loginBodySchema.parse({ email: "bad", password: "x" }),
    ).toThrow();
  });
});

describe("patchPatientBodySchema", () => {
  it("requires favorite boolean", () => {
    expect(patchPatientBodySchema.parse({ favorite: true })).toEqual({
      favorite: true,
    });
    expect(() => patchPatientBodySchema.parse({})).toThrow();
  });
});

describe("aiActionsResponseSchema", () => {
  it("accepts valid actions payload", () => {
    const data = aiActionsResponseSchema.parse({
      actions: [
        {
          title: "Reduzir açúcar",
          description: "Limitar doces a 2x/semana",
          priority: "high",
        },
      ],
    });
    expect(data.actions).toHaveLength(1);
  });

  it("rejects empty actions", () => {
    expect(() => aiActionsResponseSchema.parse({ actions: [] })).toThrow();
  });
});
