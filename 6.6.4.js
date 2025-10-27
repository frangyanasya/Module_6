let result = "";
for (let i = 0; i < 3; i++) {
  const row = i % 2 === 0 ? "x o x" : "o x o";
  result += row + "\n";
}
console.log(result);
