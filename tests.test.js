import { capitalize, reverseString, calculator, caesarCipher, analyzeArray } from "./functions";



test("capitalize", () => {
  expect(capitalize("hello")).toBe("Hello");
});

test("reverseString", () => {
  expect(reverseString("hello")).toBe("olleh");
});

describe("calculator", () => {
  test("add", () => {
    expect(calculator.add(1, 2)).toBe(3);
  });

  test("subtract", () => {
    expect(calculator.subtract(5, 2)).toBe(3);
  });
  test("multiply", () => {
    expect(calculator.multiply(3, 4)).toBe(12);
  });

  test("divide", () => {
    expect(calculator.divide(10, 2)).toBe(5);
  });
});

describe('caesarCipher', () => {
    test('letter shift', () => {
        expect(caesarCipher('abc', 1)).toBe('bcd');
    });
    test('wrap around', () => {
        expect(caesarCipher('xyz', 2)).toBe('zab');
    });
    test('letter case', () => {
        expect(caesarCipher('Hello', 3)).toBe('Khoor');
    });
    test('non-alphabetic characters', () => {
        expect(caesarCipher('Hello, World!', 5)).toBe('Mjqqt, Btwqi!');
    });
});

describe('analyzeArray', () => {
    test('average', () => {
        expect(analyzeArray([1, 2, 3])).toEqual(expect.objectContaining({ average: 2 }));
    });
    test('min', () => {
        expect(analyzeArray([1, 2, 3])).toEqual(expect.objectContaining({ min: 1 }));
    });
    test('max', () => {
        expect(analyzeArray([1, 2, 3])).toEqual(expect.objectContaining({ max: 3 }));
    });
    test('length', () => {
        expect(analyzeArray([1, 2, 3])).toEqual(expect.objectContaining({ length: 3 }));
    });
});
