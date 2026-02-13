
// const text = "I received 500 million dollars last month"
// const regex = /[0-9]+\s*(?:hundred|thousand|million|billion)?\s+dollars/i;
const text = "hands-free money management"
const regex = /fr[e3][e3] m[0o]n[e3]y/i;
console.log(regex.test(text));
console.log(text.match(regex));