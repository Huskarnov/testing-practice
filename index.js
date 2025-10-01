export { capitalize, reverseString, calculator, caesarCipher };

function capitalize(string) {
  let stringArray = string.split('');
  stringArray[0] = stringArray[0].toUpperCase();
  stringArray = stringArray.join('');

  return stringArray;
}

function reverseString(string) {
  if (typeof string !== 'string' || string.length === 0) {
    return '';
  }
  return string.split('').reverse().join('');
}

const calculator = {
  add(a, b) {
    return a + b;
  },
  substract(a, b) {
    return a - b;
  },
  multiply(a, b) {
    return a * b;
  },
};

// keep original letter case
// non alphabe = unchanged
function caesarCipher(string, factor) {
  return 'abc';
}
