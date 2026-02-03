// const temperatures = [73, 74, 75, 71, 69, 72, 76, 73]
// const temperatures = [74,73]
const temperatures = [75, 71, 72, 76, 73];

var dailyTemperatures = function (temperatures) {
  const stack = [];
  const result = new Array(temperatures.length).fill(0);

  for (let i = 0; i < temperatures.length; i++) {
    while (
      stack.length &&
      temperatures[i] > temperatures[stack[stack.length - 1]]
    ) {
      const index = stack.pop();
      result[index] = i - index;
    }

    stack.push(i);
  }

  return result;
};

console.log(dailyTemperatures(temperatures));

// 55m
