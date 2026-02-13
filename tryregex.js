
// const text = "I received 500 million dollars last month"
let regex = /[0-9]+\s*(?:hundred|thousand|million|billion)?\s+dollars/i;
let text = "hands-free money management. I got some free money after the event"
text = "we need some free money "
regex = /(?:\s|^)fr[e3][e3] m[0o]n[e3]y(?:\s|$)/i;
console.log(regex.test(text));
console.log(text.match(regex));