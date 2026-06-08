let energy = 10;
let depth = 0;
let gold = 0;

while (energy > 0) {
  depth = depth + 1;
  energy = energy - 1;
  if (depth % 3 === 0) {
    gold = gold + 1;
  }

  console.log(`Глубина: ${depth}м. Энергия: ${energy}. Золото: ${gold}`);

  if (depth === 7) {
    console.log('Монстр! Гном в панике убегает!');
    break;
  }
}

console.log(`Смена окончена. Итоговая глубина: ${depth}, добыто золота: ${gold}`);