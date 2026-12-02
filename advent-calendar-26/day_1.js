import fs from 'fs';

const text = fs.readFileSync('input-1.txt', 'utf-8');

const numberCounts = {};

const numbers = text.match(/\d+/g);
if (numbers) {
  for (const number of numbers) {
    numberCounts[number] = (numberCounts[number] || 0) + 1;
  }
}

const sortedNumbers = Object.entries(numberCounts).sort((a, b) => b[1] - a[1]);

const topThreeNumbers = sortedNumbers.slice(0, 3).map(entry => parseInt(entry[0], 10));

console.log("Top three most common numbers:", topThreeNumbers);

const productOfTopThreeNumbers = topThreeNumbers.reduce((acc, num) => acc * num, 1);
console.log("Product of the three most common numbers:", productOfTopThreeNumbers);

const lowestThreeNumbers = sortedNumbers.slice(-3).map(entry => parseInt(entry[0], 10));
console.log("Lowest three most common numbers:", lowestThreeNumbers);

const productOfLowestThreeNumbers = lowestThreeNumbers.reduce((acc, num) => acc * num, 1);
console.log("Product of the three least common numbers:", productOfLowestThreeNumbers);