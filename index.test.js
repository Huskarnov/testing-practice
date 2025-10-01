import * as imports from './index.js';

test('capitalize string', () => {
  expect(imports.capitalize('string')).toBe('String');
});

test('reverse string', () => {
  expect(imports.reverseString('st')).toEqual('ts');
});

test('add', () => {
  expect(imports.calculator.add(2, 2)).toBe(4);
});

test('substract', () => {
  expect(imports.calculator.substract(2, 2)).toBe(0);
});

test('multiply', () => {
  expect(imports.calculator.multiply(3, 3)).toBe(9);
});

test('caesarCipher', () => {
  expect(imports.caesarCipher('xyz', 4)).toBe('abc');
});
