import isSymbol from "../src/isSymbol.js"

describe("symbol primitives and objects", () => {
    test("new symbol", () => {
        const symbol = Symbol();
        expect(isSymbol(symbol)).toBeTrue();
    });

    test("well-known symbol", () => {
        expect(isSymbol(Symbol.iterator)).toBeTrue();
    });

    test("symbol object", () => {
        const symbolObject = Object(Symbol());
        expect(isSymbol(symbolObject)).toBeTrue();
    });
});

describe("non-symbol values", () => {
    test("string", () => {
        expect(isSymbol("abc")).toBeFalse();
    });

    test("null", () => {
        expect(isSymbol(null)).toBeFalse();
    });

    test("object", () => {
        expect(isSymbol({})).toBeFalse();
    });

    // object can have "Symbol" tag without being a symbol
    test("object with modified tag", () => {
        const object = {
            get [Symbol.toStringTag]() {
            return "Symbol";
            }
        };
        expect(isSymbol(object)).toBeFalse();
    });
  });