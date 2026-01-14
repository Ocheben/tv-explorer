import { sanitizeHtml } from "../sanitizeHtml";

describe("sanitizeHtml", () => {
  it("returns undefined for nullish or empty values", () => {
    expect(sanitizeHtml(null)).toBeUndefined();
    expect(sanitizeHtml(undefined)).toBeUndefined();
    expect(sanitizeHtml("")).toBeUndefined();
  });

  it("strips HTML tags and decodes entities", () => {
    const dirty = "<p>Fish &amp; Chips &#35;1</p>";
    expect(sanitizeHtml(dirty)).toBe("Fish & Chips #1");
  });

  it("collapses whitespace after removing tags", () => {
    const dirty = "<div>Hello   <strong>world</strong> </div>";
    expect(sanitizeHtml(dirty)).toBe("Hello world");
  });
});
