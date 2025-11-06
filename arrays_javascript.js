let colors = [];
colors.push("green","blue","orange");
console.log(colors);
let numbers = [2, 4, 6, 8, 10];
let lastColor = colors.pop();
console.log("Remove color", lastColor);
console.log(colors);
colors.unshift("purple");
console.log(colors);

console.log("Length of colors arrays:",colors.length);
console.log("Length of numbers arrays:",numbers.length);
