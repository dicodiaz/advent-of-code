import { input } from './inputs/day3.js';

const map = input.map((line) => line.split(''));

const treePositions = [];
const treePositionsStr = [];
for (let i = 0; i < map.length; i++) {
  for (let j = 0; j < map[i].length; j++) {
    if (map[i][j] === '#') {
      treePositions.push([i, j]);
      treePositionsStr.push(`${i},${j}`);
    }
  }
}

const foggyForest = () => {
  let result = 0;

  for (let i = 0; i < treePositions.length - 1; i++) {
    let j = i + 1;
    while (treePositions[i][0] === treePositions[j]?.[0]) {
      const distance = treePositions[j][1] - treePositions[i][1];
      const bottomLeft = `${treePositions[i][0] + distance},${treePositions[i][1]}`;
      const bottomRight = `${treePositions[j][0] + distance},${treePositions[j][1]}`;
      if (treePositionsStr.includes(bottomLeft, i) && treePositionsStr.includes(bottomRight, i)) {
        result++;
      }
      j++;
    }
  }
  return result;
};

const foggyForest2 = () => {
  let result = 0;
  for (let i = 0; i < treePositions.length - 1; i++) {
    for (let j = i + 1; j < treePositions.length; j++) {
      const iDistance = treePositions[j][0] - treePositions[i][0];
      const jDistance = treePositions[j][1] - treePositions[i][1];
      const bottomLeft = `${treePositions[i][0] + jDistance},${treePositions[i][1] - iDistance}`;
      const bottomRight = `${treePositions[j][0] + jDistance},${treePositions[j][1] - iDistance}`;
      if (treePositionsStr.includes(bottomLeft, i) && treePositionsStr.includes(bottomRight, i)) {
        result++;
      }
    }
  }
  return result;
};

console.log(foggyForest());
console.log(foggyForest2());
