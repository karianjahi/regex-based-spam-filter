
const text = "I received 500 million dollars last month"
const regex = /[0-9]+\s*(?:hundred|thousand|million|billion)?\s+dollars/i;
console.log(regex.test(text));
console.log(text.match(regex));