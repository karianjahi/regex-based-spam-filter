
// const text = "I received 500 million dollars last month"
const regex = /(?:\s|^)[s5][t7][o0][c{[(]k [a@4]l[e3]r[t7](?:\s|$)/i;
const text = "The s70(k @lert manipulation";
console.log(regex.test(text));
console.log(text.match(regex));