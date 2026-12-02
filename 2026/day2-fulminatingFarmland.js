import { input } from './inputs/day2.js';

const instructions = input[0].split('');

const order = 'roygbv'.split('');

const fulminatingFarmland = () => {
  let result = 0;
  let index = 0;
  for (let instruction of instructions) {
    const nextIndex = order.indexOf(instruction);
    if (nextIndex > index) {
      result += nextIndex - index;
    } else {
      result += nextIndex - index + 6;
    }
    index = nextIndex;
  }
  return result;
};

const fulminatingFarmland2 = () => {
  const colorToWeight = { r: 6, v: 5, b: 4, g: 3, y: 2, o: 1 };
  instructions.sort((a, b) => colorToWeight[b] - colorToWeight[a]);
  return fulminatingFarmland();
};

console.log(fulminatingFarmland());
console.log(fulminatingFarmland2());
