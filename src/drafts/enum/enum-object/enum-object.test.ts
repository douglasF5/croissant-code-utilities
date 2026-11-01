import { describe, expect, it } from "vitest";

import { createEnumObject } from "./enum-object";

describe("createEnumObject", () => {
  it("maps every value to an identical key and value", () => {
    const status = createEnumObject(["draft", "published", "archived"] as const);

    expect(status).toEqual({
      draft: "draft",
      published: "published",
      archived: "archived",
    });
  });

  it("returns a frozen plain object", () => {
    const status = createEnumObject(["draft"] as const);

    expect(Object.isFrozen(status)).toBe(true);
    expect(() => {
      (status as Record<string, string>).draft = "changed";
    }).toThrow(TypeError);
    expect(status.draft).toBe("draft");
  });

  it("handles an empty list", () => {
    expect(createEnumObject([] as const)).toEqual({});
  });

  it("collapses duplicate values into one enum member", () => {
    expect(createEnumObject(["draft", "draft"] as const)).toEqual({
      draft: "draft",
    });
  });
});
