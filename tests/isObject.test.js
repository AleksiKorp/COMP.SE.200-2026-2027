import isObject from '../src/isObject'

test("Empty object", () => {
    expect(isObject({})).toBe(true);
});

test("String NOT object", () => {
    expect(isObject("Foo")).toBe(false);
});

test("Bigint NOT object", () => {
    expect(isObject(123n)).toBe(false);
});

test("null NOT object", () => {
    expect(isObject(null)).toBe(false);
});

test("undefined NOT object", () => {
    expect(isObject(undefined)).toBe(false);
});

test("Error object", () => {
    expect(isObject(Error())).toBe(true);
});

test("Regex object", () => {
    expect(isObject(/hello/i)).toBe(true);
});
