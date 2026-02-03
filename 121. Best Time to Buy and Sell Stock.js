const prices = [7, 7, 1, 5, 3, 6, 4];
// const prices = [7,6,4,3,1]
// const prices = [1,2]
// const prices = [2, 4, 1]
// const prices = [10, 1, 2, 9, 3, 8]

// var maxProfit = function(prices) {
//     let maxProfit = 0;
//
//     for (let i = 0; i < prices.length; i++) {
//         for (let j = i + 1; j < prices.length; j++) {
//             const currentProfit = prices[j] - prices[i];
//             if (currentProfit > maxProfit) {
//                 maxProfit = currentProfit;
//             }
//         }
//     }
//
//     return maxProfit;
// };

// var maxProfit = function (prices) {
//     let minPrice = prices[0];
//     let maxProfit = 0;
//
//     for (let i = 0; i < prices.length; i++) {
//         if (prices[i] < minPrice) {
//             minPrice = prices[i];
//         }
//
//         const currentProfit = prices[i] - minPrice;
//         if (currentProfit > maxProfit) {
//             maxProfit = currentProfit
//         }
//     }
//
//     return maxProfit
// };

var maxProfit = function (prices) {
  let left = 0;
  let right = 1;
  let maxProfit = 0;

  while (right < prices.length) {
    if (prices[right] < prices[left]) {
      left = right;
    } else {
      const currentProfit = prices[right] - prices[left];
      maxProfit = Math.max(maxProfit, currentProfit);
    }

    right++;
  }

  return maxProfit;
};

console.log(maxProfit(prices));

// 35 mins
