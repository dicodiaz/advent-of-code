import { input } from './inputs/day4.js';

const hasDuplicates = (array) => new Set(array).size !== array.length;

const getCharToIndexes = (barcode) => {
  const charToIndexes = {};
  for (let i = 0; i < barcode.length; i++) {
    const char = barcode[i];
    if (char !== '?') {
      if (charToIndexes[char]) {
        charToIndexes[char].push(i);
      } else {
        charToIndexes[char] = [i];
      }
    }
  }
  return charToIndexes;
};

const getMinInstructions = (charToIndexes, length) => {
  const chars = Object.keys(charToIndexes);
  for (let i = chars.length; i < length; i++) {
    const charToModules = {};
    for (let char of chars) {
      charToModules[char] = [...new Set(charToIndexes[char].map((index) => index % i))];
    }
    const modules = Object.values(charToModules).flat();
    if (!hasDuplicates(modules)) {
      return i;
    }
  }
  return length;
};

const perilousPier = () => {
  let result = 0;
  for (let barcode of input) {
    const charToIndexes = getCharToIndexes(barcode);
    const chars = Object.keys(charToIndexes);
    if (chars.length <= 1) {
      result++;
      continue;
    }
    if (chars.length === barcode.length) {
      result += chars.length;
      continue;
    }
    result += getMinInstructions(charToIndexes, barcode.length);
  }
  return result;
};

const perilousPier2 = () => {
  let result = 0;
  const barcode = input.join('');
  const charToIndexes = getCharToIndexes(barcode);
  return getMinInstructions(charToIndexes, barcode.length);
};

console.log(perilousPier());
console.log(perilousPier2());
