var MyQueue = function () {
  this.stackMain = [];
  this.stackHelper = [];
};

MyQueue.prototype.push = function (x) {
  this.stackMain.push(x);
};

MyQueue.prototype.pop = function () {
  // [1, 2, 3 ,4] []
  // [1] [4, 3, 2]
  // [] [4, 3, 2]
  //
  // [5] [4, 3, 2]
  // [5] [4, 3, 2]

  // if (this.stackMain.length === 1 && !this.stackHelper.length) return this.stackMain.pop();
  if (this.stackHelper.length) return this.stackHelper.pop();

  const length = this.stackMain.length - 1;
  for (let i = 0; i < length; i++) {
    this.stackHelper.push(this.stackMain.pop());
  }

  return this.stackMain.pop();
};

MyQueue.prototype.peek = function () {
  if (this.stackHelper.length) {
    return this.stackHelper[this.stackHelper.length - 1];
  }

  const length = this.stackMain.length;
  for (let i = 0; i < length; i++) {
    this.stackHelper.push(this.stackMain.pop());
  }

  return this.stackHelper[this.stackHelper.length - 1];
};

MyQueue.prototype.empty = function () {
  return !this.stackMain.length && !this.stackHelper.length;
};

/**
 * Your MyQueue object will be instantiated and called as such:
 * var obj = new MyQueue()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.peek()
 * var param_4 = obj.empty()
 */

const obj = new MyQueue();
obj.push(1);
obj.push(2);
obj.push(3);
obj.push(4);

console.log(obj.pop());

obj.push(5);

console.log(obj.pop());
