const fs = require('fs');
const readline = require('readline');
const { EOL } = require('os');

const readFile = async (path, callback) => {
  const input = [];
  const rl = readline.createInterface({
    input: fs.createReadStream(path),
    crlfDelay: Infinity,
  });
  rl.on('line', (line) => {
    const newLine = callback ? callback(line) : line;
    input.push(newLine);
  });
  await new Promise((res) => rl.once('close', res));
  return input;
};

const readFileAndSaveAsJS = async (path) => {
  const input = [];
  const rl = readline.createInterface({
    input: fs.createReadStream(path),
    crlfDelay: Infinity,
  });
  const newPath = path.replace('.txt', '.js');
  const writeStream = fs.createWriteStream(newPath, {
    encoding: 'utf8',
  });

  writeStream.write(`export const input = [${EOL}`);
  for await (const line of rl) {
    writeStream.write(`  '${line}', ${EOL}`);
  }
  writeStream.write(`];${EOL}`);

  await new Promise((res) => rl.once('close', res));
};

module.exports = { readFile, readFileAndSaveAsJS };
