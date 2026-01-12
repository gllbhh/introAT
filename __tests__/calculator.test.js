import { add, divide } from "../src/calculator.js";

describe("add", () => {
	it("adds two positive numbers", () => {
		expect(add(2, 3)).toBe(5);
	});

	it("adds two negative numbers", () => {
		expect(add(-2, -3)).toBe(-5);
	});

	it("throws when inputs are not numbers", () => {
		expect(() => add("2", 3)).toThrow("add expects two numbers");
	});

	it("normal division", () => {
		expect(divide(15, 3)).toBe(5);
	});

	it("float division", () => {
		expect(divide(10, 3)).toBeCloseTo(10 / 3, 10);
	});

	it("zero in the nominator", () => {
		expect(divide(0, 2)).toBe(0);
	});

	it("throws on 0 denominator", () => {
		expect(() => divide(3, 0)).toThrow("Division by zero is not allowed");
	});
	it("throws on -0 denominator", () => {
		expect(() => divide(3, -0)).toThrow("Division by zero is not allowed");
	});
	it("divides negative by positive", () => {
		expect(divide(-10, 2)).toBe(-5);
	});

	it("divides positive by negative", () => {
		expect(divide(10, -2)).toBe(-5);
	});

	it("divides negative by negative", () => {
		expect(divide(-10, -2)).toBe(5);
	});
	it("throws when the first input is string", () => {
		expect(() => divide("4", 2)).toThrow("Both arguments must be numbers");
	});
	it("throws when the second input is string", () => {
		expect(() => divide(4, "0")).toThrow("Both arguments must be numbers");
	});
	it("throws when the first input is NaN", () => {
		expect(() => divide(NaN, 2)).toThrow("Arguments cannot be NaN");
	});
	it("throws when the second input is NaN", () => {
		expect(() => divide(4, NaN)).toThrow("Arguments cannot be NaN");
	});
	it("throws when both inputs are NaN", () => {
		expect(() => divide(NaN, NaN)).toThrow("Arguments cannot be NaN");
	});
});
