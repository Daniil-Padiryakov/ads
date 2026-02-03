var MinStack = function () {
  this.stack = [];
  this.stackMinValues = [];
};

/**
 * @param {number} val
 * @return {void}
 */
MinStack.prototype.push = function (val) {
  this.stack.push(val);

  if (!this.stackMinValues.length) {
    this.stackMinValues.push(val);
    return;
  }

  if (val <= this.stackMinValues[this.stackMinValues.length - 1]) {
    this.stackMinValues.push(val);
  }
};

/**
 * @return {void}
 */
MinStack.prototype.pop = function () {
  if (!this.stack.length) return;

  const removedValue = this.stack.pop();

  if (this.stackMinValues[this.stackMinValues.length - 1] === removedValue) {
    if (this.stackMinValues.length) {
      this.stackMinValues.pop();
    }
  }
};

/**
 * @return {number}
 */
MinStack.prototype.top = function () {
  if (!this.stack.length) return;

  return this.stack[this.stack.length - 1];
};

/**
 * @return {number}
 */
MinStack.prototype.getMin = function () {
  if (!this.stack.length) return;

  return this.stackMinValues[this.stackMinValues.length - 1];
};

/**
 * Your MinStack object will be instantiated and called as such:
 * var obj = new MinStack()
 * obj.push(val)
 * obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.getMin()
 */

minStack = new MinStack();
console.log("push(0)", minStack.push(0));
console.log("push(1)", minStack.push(1));
console.log("push(0)", minStack.push(0));

console.log("getMin()", minStack.getMin());

// console.log('========================')
//
// console.log('stack', minStack.stack)
// console.log('stackMinValues', minStack.stackMinValues)
// console.log('minValue', minStack.minValue)

console.log("pop()", minStack.pop());

// console.log('stack', minStack.stack)
// console.log('stackMinValues', minStack.stackMinValues)
// console.log('minValue', minStack.minValue)
//
// console.log('========================')

console.log("getMin()", minStack.getMin());

console.log("pop()", minStack.pop());

console.log("getMin()", minStack.getMin());

console.log("pop()", minStack.pop());

console.log("push(-2)", minStack.push(-2));
console.log("push(-1)", minStack.push(-1));
console.log("push(-2)", minStack.push(-2));

console.log("getMin()", minStack.getMin());

console.log("pop()", minStack.pop());

console.log("top()", minStack.top());

console.log("getMin()", minStack.getMin());

console.log("pop()", minStack.pop());

console.log("getMin()", minStack.getMin());

console.log("pop()", minStack.pop());

console.log("stack", minStack.stack);
console.log("stackMinValues", minStack.stackMinValues);
console.log("minValue", minStack.minValue);

// 39 mins
