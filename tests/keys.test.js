import keys from '../src/keys.js';

describe("regular values", () => {
    test("array (array-like)", () => {
        expect(keys(["a", "b", "c"])).toEqual(["0", "1", "2"]);
    });

    test("object, not array-like", () => {
        const object = {
            name: "John",
            age: 30
        };
        expect(keys(object)).toEqual(["name", "age"]);
    });

    test("empty string", () => {
        expect(keys("")).toEqual([]);
    });

    test("not array-like, non-object", () => {
        expect(keys(123)).toEqual([]);
    });
});

describe("exceptional values", () => {
    test("null", () => {
        expect(keys(null)).toEqual([]);
    });

    test("undefined", () => {
        expect(keys(undefined)).toEqual([]);
    });
});
