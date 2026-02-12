const text = "I have 2 $";
const regex = /\d\ $/;

console.log(regex.test(text));
console.log(text.match(regex));