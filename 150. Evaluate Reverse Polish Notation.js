// const tokens = ["2", "1", "+", "3", "*"]
// const tokens = ["4", "13", "5", "/", "+"]
const tokens = [
  "10",
  "6",
  "9",
  "3",
  "+",
  "-11",
  "*",
  "/",
  "*",
  "17",
  "+",
  "5",
  "+",
];

var evalRPN = function (tokens) {
  const stack = [];
  const map = new Map();

  map.set("+", (a, b) => a + b);
  map.set("-", (a, b) => a - b);
  map.set("*", (a, b) => a * b);
  map.set("/", (a, b) => Math.trunc(a / b));

  for (let i = 0; i < tokens.length; i++) {
    if (!map.has(tokens[i])) {
      stack.push(tokens[i]);
    } else {
      const operand2 = Number(stack.pop());
      const operand1 = Number(stack.pop());

      const value = map.get(tokens[i])(operand1, operand2);
      stack.push(value);
    }
  }

  return Number(stack.pop());
};

console.log(evalRPN(tokens));

// 23m
