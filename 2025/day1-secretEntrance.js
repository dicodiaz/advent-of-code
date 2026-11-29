const { readFile } = require('../utils');

(async () => {
  const input = await readFile('day1.txt');
  console.log(secretEntrance(input));
  console.log(secretEntrance2(input));
})();

const secretEntrance = (input) => {
  let position = 50;
  let password = 0;
  input.forEach((line) => {
    const direction = line[0];
    const distance = Number(line.slice(1));
    switch (direction) {
      case 'L':
        position = (position - distance) % 100;
        break;
      case 'R':
        position = (position + distance) % 100;
        break;
    }
    if (position === 0) {
      password += 1;
    }
  });
  return password;
};

const secretEntrance2 = (input) => {
  let position = 50;
  let password = 0;
  let count = 0;
  input.forEach((line) => {
    const direction = line[0];
    const distance = Number(line.slice(1));
    switch (direction) {
      case 'L': {
        const newPosition = position - distance;
        if (newPosition > 0) {
          count = 0;
        } else {
          count = Math.floor(newPosition / -100) + (position === 0 ? 0 : 1);
        }
        position = newPosition % 100;
        if (position < 0) {
          position += 100;
        }
        break;
      }
      case 'R': {
        const newPosition = position + distance;
        count = Math.floor(newPosition / 100);
        position = newPosition % 100;
        break;
      }
    }
    password += count;
  });
  return password;
};
