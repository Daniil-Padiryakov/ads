var RecentCounter = function () {
  this.queue = [];
};

/**
 * @param {number} t
 * @return {number}
 */
RecentCounter.prototype.ping = function (t) {
  this.queue.push(t);
  const begin = t - 3000;

  while (this.queue[0] < begin) {
    this.queue.shift();
  }

  return this.queue.length;
};

// 60m
