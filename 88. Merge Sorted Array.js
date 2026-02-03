const nums1 = [1, 2, 3, 0, 0, 0];
const m = 3;
const nums2 = [2, 5, 6];
const n = 3;

// const nums1 = [2,0]
// const m = 1
// const nums2 = [1]
// const n = 1

// const nums1 = [4,5,6,0,0,0]
// const m = 3
// const nums2 = [1,2,3]
// const n = 3

var merge = function (nums1, m, nums2, n) {
  let j = n - 1;
  let k = m - 1;

  for (let i = m + n - 1; i >= 0; i--) {
    console.log("i", i);
    console.log("nums1[k]", nums1[k]);
    console.log("nums2[j]", nums2[j]);

    if (j < 0) break;

    if (k >= 0 && nums1[k] > nums2[j]) {
      nums1[i] = nums1[k];
      k--;
    } else {
      nums1[i] = nums2[j];
      j--;
    }
    console.log("nums1", nums1);
    console.log("=================");
  }
  // console.log(nums1)
};

console.log(merge(nums1, m, nums2, n));

// 74 mins
