
const text = "I received 28 hundred dollars last month"
const regex = /[0-9]+\s(hundred|thousand|million|billion)\sdollars/i;

console.log(regex.test(text));
console.log(text.match(regex));