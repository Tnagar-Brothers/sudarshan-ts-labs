/**
 RegEx:
 =====
 Java Script has different RegEx
 1. Character Class
  Example: [abc] --> a,b,c
 [A-Z a-z] --> Any one should be following in this characters
 \d --> digit
 \D --> Non-Digit
 \w --> word char (a-zA-Z0-9_)
 \W --> Non Word
 \s --> space
 \S --> non-space

 Quantifier
 =========
 +  --> 1 or more
 *  --> 0 or more
 ?  --> 0 or 1 (it will match only one character)
{n} --> It should match exactly n
{n,}--> It should match exactly n or more
{m,n}--> It will match between m and n

^ --> Start With
$ --> Ends With
 */

let myPattern1 = /Info/;
const myInstituteName = "KV Info Tech";
const didPatternMatched = myPattern1.test(myInstituteName);
console.log("Did Pattern Matched : "+didPatternMatched);

let myPattern2 = /[a-z]/; // Any one character in the string should be having small case
console.log("Any one character in the string should be having small case : "+myPattern2.test("MAaTHAN"));

let myPattern3 = /[a-zA-Z0-9]/; // Any one character in the string should be having small case or capital case or numbers
console.log("Any one character in the string should be having small case or capital case or numbers : "+myPattern3.test("9"));

let myPattern4 = /[\w]/; // Any one character in the string should be having small case or capital case or numbers
console.log("Any one character in the string should be having small case or capital case or numbers : "+myPattern4.test("Mathan"));

let myPattern5 = /[\d]/; // Any one character in the string should be having  numbers
console.log("Any one character in the string should be having  numbers : "+myPattern5.test("55"));

let myPattern6 = /[\d]+/; // Any one or more character in the string should be having  numbers
console.log("Any one or more character in the string should be having  numbers : "+myPattern6.test("43535433"));

let myPattern7 = /[\d]*/; // Any Zero or more character in the string should be having numbers
console.log("Any Zero or more character in the string should be having numbers : "+myPattern7.test("Mathan"));

let myPattern8 = /[\d]?/; // Any Zero or one character in the string should be having numbers
console.log("Any Zero or one character in the string should be having numbers : "+myPattern8.test("53"));

let mobile = /\d{10}/; // It will match the digit of minimum 10
console.log(" It will match the digit of minimum 10 : "+mobile.test("98411408905435"));

let exactMobile = /^\d{10}$/; // It will match the digit of exactly 10
console.log(" It will match the digit of exact 10 digit: "+exactMobile.test("9841140890"));

let passwordPattern = /^[A-Z][\w]{8,12}$/;
console.log("Validate Password : "+passwordPattern.test("password1"));
console.log("Validate Password : "+passwordPattern.test("Passwo1"));
console.log("Validate Password : "+passwordPattern.test("Password1"));