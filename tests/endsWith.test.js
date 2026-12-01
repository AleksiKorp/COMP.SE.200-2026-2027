import endsWith from "../src/endsWith";

test("Positive test 1", () => {
    expect(endsWith("abc", 'b')).not.toBe(true);
});

test("Positive test 2", () => {
    expect(endsWith("abc", 'b', 2)).toBe(true);
});

test("Positive test 3", () => {
    expect(endsWith("abc", "abc")).toBe(true);
});

test("Target longer than string", () => {
    expect(endsWith("abc", "abcd")).toBe(false);
});

test("Target is a number", () => {
    expect(() => endsWith("abc", 4)).toThrow();
});

test("Position bigger than length", () => {
    expect(endsWith("abc", 'c', 4)).toBe(false);
});

test("Position negative", () => {
    expect(() => endsWith("abc", 'c', -3)).toThrow();
});

test("String missing, defaults to empty", () => {
    expect(endsWith('bc')).toBe(false);
});
