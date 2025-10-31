
const sentence = "This is an example sentence.";

let length = sentence.length;
let words = sentence.split(" ").length;
let vowels = sentence.match(/[aeiouAEIOU]/g);
vowels = vowels ? vowels.length : 0;
console.log("Length of the sentence:", length);
console.log("Number of words in the sentence:", words);
console.log("Number of vowels in the sentence:", vowels);

