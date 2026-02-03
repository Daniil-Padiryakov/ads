const tickets = [2, 3, 2],
  k = 2; // 1
// const tickets = [5,1,1,1], k = 0
/*
[3 2 1] 0
[2 1 2] 2
[1 2 1] 1
[2 1] 0
[1 1] 0
 */

var timeRequiredToBuy = function (tickets, k) {
  let currentIndex = k;
  let result = 0;

  while (tickets.length) {
    let firstEl = tickets.shift();

    result++;

    if (firstEl > 1) {
      tickets.push(firstEl - 1);
    } else {
      firstEl--;
    }

    if (currentIndex === 0) {
      if (firstEl >= 1) {
        currentIndex = tickets.length - 1;
      } else {
        return result;
      }
    } else {
      currentIndex--;
    }

    console.log("currentIndex", currentIndex);
  }
};

console.log("timeRequiredToBuy", timeRequiredToBuy(tickets, k));

// 40m
