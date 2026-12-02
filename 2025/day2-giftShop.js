import { input } from './inputs/day2.js';

const ranges = input[0].split(',').map((range) => range.split('-').map(Number));

const isInvalid = (id) => {
  const str = id.toString();
  if (str.length % 2 !== 0) {
    return false;
  }
  const firstHalf = str.slice(0, str.length / 2);
  const secondHalf = str.slice(str.length / 2);
  if (firstHalf === secondHalf) {
    return true;
  }
  return false;
};

const isInvalid2 = (id) => {
  const str = id.toString();
  for (let i = 2; i <= str.length; i++) {
    if (str.length % i === 0) {
      const subStrs = str.match(new RegExp(`.{${str.length / i}}`, 'g'));
      const set = new Set(subStrs);
      if (set.size === 1) {
        return true;
      }
    }
  }
  return false;
};

const giftShop = () => {
  let result = 0;
  let result2 = 0;
  for (let range of ranges) {
    for (let id = range[0]; id <= range[1]; id++) {
      if (isInvalid(id)) {
        result += id;
      }
      if (isInvalid2(id)) {
        result2 += id;
      }
    }
  }
  return [result, result2];
};

console.log(giftShop());
