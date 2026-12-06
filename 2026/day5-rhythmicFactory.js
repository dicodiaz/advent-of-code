import { input } from './inputs/day5.js';

const buttons = input[0].split(' ').map((button) => button.slice(1, button.length - 1));

const decToOct = (number) => {
  if (number === 0) {
    return 0;
  }
  let result = '';
  while (number !== 0) {
    result = `${number % 8}`.concat(result);
    number = Math.floor(number / 8);
  }
  return Number(result);
};

const pressButton = (screen, button) => {
  if (button.length === 1) {
    if (screen === '0') {
      return button;
    } else {
      return screen.concat(button);
    }
  } else if (button.startsWith('*')) {
    const number = Number(button.replace('*', ''));
    return `${Number(screen) * number}`;
  } else if (button.startsWith('/')) {
    const number = Number(button.replace('/', ''));
    return `${Math.floor(Number(screen) / number)}`;
  } else if (button.includes('->')) {
    const [from, to] = button.split('->');
    return screen.replaceAll(from, to);
  } else if (button === 'oct') {
    return `${decToOct(Number(screen))}`;
  } else if (button === 'bksp') {
    if (screen.length === 1) {
      return '0';
    } else {
      return screen.slice(0, screen.length - 1);
    }
  }
  return screen;
};

const pressButton2 = (screen, button) => {
  let newScreen = screen;
  if (button.length === 1) {
    if (screen === '0') {
      newScreen = button;
    } else {
      newScreen = screen.concat(button);
    }
  } else if (button.startsWith('*')) {
    const number = Number(button.replace('*', ''));
    newScreen = `${Number(screen) * number}`;
  } else if (button.startsWith('/')) {
    const number = Number(button.replace('/', ''));
    newScreen = `${Math.floor(Number(screen) / number)}`;
  } else if (button.includes('->')) {
    const [from, to] = button.split('->');
    newScreen = screen.replaceAll(from, to);
  } else if (button === 'oct') {
    newScreen = `${decToOct(Number(screen))}`;
  } else if (button === 'bksp') {
    if (screen.length === 1) {
      newScreen = '0';
    } else {
      newScreen = screen.slice(0, screen.length - 1);
    }
  }
  if (newScreen.length > 4) {
    return screen;
  }
  return newScreen;
};

const rhythmicFactory = () => {
  let result = 0;
  let numbers = new Set([0]);
  for (let i = 1; i <= 3; i++) {
    const newNumbers = new Set();
    for (let number of numbers) {
      for (let button of buttons) {
        const screen = `${number}`;
        const newScreen = pressButton(screen, button);
        newNumbers.add(Number(newScreen));
      }
    }
    numbers = numbers.union(newNumbers);
  }
  for (let number of numbers) {
    result += number;
  }
  return result;
};

const rhythmicFactory2 = () => {
  let result = 0;
  const numbers = new Set([0]);
  for (let number of numbers) {
    result += number;
    for (let button of buttons) {
      const screen = `${number}`;
      const newScreen = pressButton2(screen, button);
      numbers.add(Number(newScreen));
    }
  }
  return result;
};

console.log(rhythmicFactory());
console.log(rhythmicFactory2());
