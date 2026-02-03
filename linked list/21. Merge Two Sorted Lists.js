function ListNode(val, next) {
  this.val = val === undefined ? 0 : val;
  this.next = next === undefined ? null : next;
}

const node14 = new ListNode(4, null);
const node12 = new ListNode(2, node14);
const node11 = new ListNode(1, node12);

const node24 = new ListNode(4, null);
const node23 = new ListNode(3, node24);
const node21 = new ListNode(1, node23);

// const node12 = new ListNode(2, null)
// const list1 = new ListNode(1, node12)
//
// const node23 = new ListNode(4, null)
// const list2 = new ListNode(3, node23)

var mergeTwoLists = function (list1, list2) {
  debugger;
  let dummy = new ListNode(0, null);
  let current = dummy;

  while (list1 && list2) {
    console.log("current", JSON.stringify(current));
    console.log("dummy", JSON.stringify(dummy));

    if (list1.val < list2.val) {
      current.next = list1;
      list1 = list1.next;
    } else {
      current.next = list2;
      list2 = list2.next;
    }
    console.log("current", JSON.stringify(current));

    current = current.next;

    console.log("current", JSON.stringify(current));
    console.log("dummy", JSON.stringify(dummy));
    console.log("===============================");
  }

  current.next = list1 || list2;

  return dummy.next;
};

console.log(JSON.stringify(mergeTwoLists(node11, node21)));

// 50 минут
