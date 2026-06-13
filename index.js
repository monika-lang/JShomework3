"use strict"

//1

// function StringStats(string) {
// let letter_ammount = 0;
// let number_ammount = 0;
// let other_ammount = 0;

// let char_arr = Array.from(string);

// char_arr.forEach((char) => {
//     let ascii = char.charCodeAt(0);
//     if ((ascii >= 65 && ascii <= 90) || (ascii >= 98 && ascii <= 122)) {
//         letter_ammount++;
//     }
//     else if (ascii >= 48 && ascii <= 57) {
//         number_ammount++;
//     }
//     else {
//         other_ammount++;
//     }
// })

// alert(`
//     Letter Ammount: ${letter_ammount}
//     Number Ammount: ${number_ammount}
//     Other symbol ammount: ${other_ammount}`);
// }

// let str = prompt("Enter text to gets stats about it: ");

// StringStats(str);

//2

// function NumberToText(numb) {
//     let ten_bool = false;
//     let text = "";
//     if (numb >= 10 && numb <= 99) {
//         switch (Math.floor(numb / 10)) {
//             case 1:
//                 text = "Ten";
//                 ten_bool = true;
//                 break;
//             case 2:
//                 text += "Twenty";
//                 break;
//             case 3:
//                 text += "Thirty";
//                 break;
//             case 4:
//                 text += "Forty";
//                 break;
//             case 5:
//                 text += "Fifty";
//                 break;
//             case 6:
//                 text += "Sixty";
//                 break;    
//             case 7:
//                 text += "Seventy";
//                 break;
//             case 8:
//                 text += "Eighty";
//                 break;
//             case 9:
//                 text += "Ninety";
//                 break;
//         }
//         if (ten_bool) {
//             switch (numb % 10) {
//                 case 1:
//                     text = "Eleven";
//                     break;
//                 case 2:
//                     text = "Twelve";
//                     break;
//                 case 3:
//                     text = "Thirteen";
//                     break;
//                 case 4:
//                     text = "Fourteen";
//                     break;
//                 case 5:
//                     text = "Fifteen";
//                     break;
//                 case 6:
//                     text = "Sixteen";
//                     break;
//                 case 7:
//                     text = "Seventeen";
//                     break;
//                 case 8:
//                     text = "Eighteen";
//                     break;
//                 case 9:
//                     text = "Nineteen";
//                     break;
//             }
//         }
//         else {
//             switch (numb % 10) {
//                 case 1:
//                     text += "-one";
//                     break;
//                 case 2:
//                     text += "-two";
//                     break;
//                 case 3:
//                     text += "-three";
//                     break;
//                 case 4:
//                     text += "-four";
//                     break;
//                 case 5:
//                     text += "-five";
//                     break;
//                 case 6:
//                     text += "-six";
//                     break;
//                 case 7:
//                     text += "-seven";
//                     break;
//                 case 8:
//                     text += "-eight";
//                     break;
//                 case 9:
//                     text += "-nine";
//                     break;
//             }
//         }
//         alert(text);
//     }
//     else {
//         alert("That's not a 2 number digit mate.")
//     }
// }


// let number = Number(prompt("Enter a number to be displayed in text: "));

// NumberToText(number);

//3

// function CaseChange(str) {
//     let string = "";

//     let str_arr = Array.from(str);

//     str_arr.forEach((char) => {
//         if (char.charCodeAt(0) >= 48 && char.charCodeAt(0) <= 57) {
//             string += '_';
//         }
//         else {
//             if (char.toLowerCase() === char) {
//                 string += char.toUpperCase();
//             }
//             else {
//                 string += char.toLowerCase();
//             }
//         }
//     })
//     return string;
// }

// console.log(CaseChange("aV050781"));


//4

// function CamelCase(str = "") {
//     let newStr = "";

//     for (let i = 0; i < str.length; i++) {
//         if (str[i] !== '-') {
//             newStr+= str[i];
//         }
//         else {
//             newStr += str[i+1].toUpperCase();
//             i++;
//         }
//     }
//     return newStr;
// }


// console.log(CamelCase("font-size"));
// console.log(CamelCase("background-color"));
// console.log(CamelCase("text-align"));


//5

// function Abbriviate(str = "") {
//     let abbr = "";
//     abbr += str[0].toUpperCase();
//     for (let i = 1; i < str.length; i++){
//         if (str[i] === ' ' || str[i] === '-') {
//             abbr += str[i+1].toUpperCase();
//             i++;
//         }
//         else if(str[i].toUpperCase() === str[i]) {
//             abbr += str[i];
//         }
//     }
//     return abbr;
// }

// console.log(Abbriviate("cascading style sheet"));
// console.log(Abbriviate("JavaScript"));
// console.log(Abbriviate("Object-Orientered programming"));

//6

// function LineFuser(...lines) {
//     let str = "";
//     lines.map((value) => {str+=`${value} `});
//     return str;
// }

// console.log(LineFuser("The", "fitness", "Grampacer", "Test"));
// console.log(LineFuser("Gordon Freeman", "in the flesh"));

//7

// function Calculator(equation = "") {
//     let numbers = [0];
//     let operations = [];

//     let numb_index = 0;

//     let numb_bool = false;

//     for (const char of equation) {
//         if (char.charCodeAt(0) >= 48 && char.charCodeAt(0) <=57) {
//             numb_bool = true;
//             numbers[numb_index] *= 10;
//             numbers[numb_index] += char.charCodeAt(0) - 48;
//         }
//         else if (char === '+' || char === '-' || char === '*' || char === '/') {
//             if (numb_bool) {
//                 numb_index++;
//                 numb_bool = !numb_bool;
//                 numbers.push(0);
//             }
//             operations.push(char);
//         }
//         else {
//             if (numb_bool) {
//                 numb_index++;
//                 numb_bool = !numb_bool;
//                 numbers.push(0);
//             }
//         }
//     }

//     while (true) {
//         let oper = operations.find((value) => value === '*' || value === '/');
//         if (oper) {
//             let index = operations.indexOf(oper);
//             if (oper === '*') {
//                 let num = numbers[index] * numbers[index+1];
//                 numbers[index] = num;
//             }
//             else if (oper === '/') {
//                 let num = numbers[index] / numbers[index+1];
//                 numbers[index] = num;
//             }
//             numbers.splice(index+1, 1);
//             operations.splice(index, 1);
//         }
//         else {
//             oper = operations.find((value) => value === '+' || value === '-');
//             if (oper) {
//                 let index = operations.indexOf(oper);
//                 if (oper === '+') {
//                     let num = numbers[index] + numbers[index+1];
//                     numbers[index] = num;
//                 }
//                 else if (oper === '-') {
//                     let num = numbers[index] - numbers[index+1];
//                     numbers[index] = num;
//                 }
//                 numbers.splice(index+1, 1);
//                 operations.splice(index, 1);
//             }
//             else {
//                 break;
//             }
//         }
//     }
//     return numbers[0];
// }


// console.log(Calculator("2000 + 12 - 2 * 3 / 6"));

//8

// function UrlDivide(url = "") {
//     let protocol = "";
//     let domain = "";
//     let path = "";

//     let dash_count = 0;

//     for (let i = 0; i < url.length; i++) {
//         if (dash_count === 0 && url[i] != '/' && url[i] != ':') {
//             protocol += url[i];
//         }
//         else if (dash_count === 2 && url[i] != '/') {
//             domain += url[i];
//         }
//         else if (dash_count >= 3){
//             path += url[i];
//         }
//         if (url[i] === '/') {
//             dash_count++;
//             if (dash_count === 3) {
//                 path += url[i];
//             }
//         }
//     }
//     return `Protocol: ${protocol}; Domain: ${domain}; Path: ${path}`;
// }

// console.log(UrlDivide("https://gamebanana.com/mods/678361"));

//9

// function CustomSplit(og_str = "", splitter = '') {
//     let item = "";
//     let split_up = [];
//     for (let i = 0; i < og_str.length; i++) {
//         let split_bool = true;
//         for (let j = 0; j < splitter.length; j++) {
//             if (i+j >= og_str.length) {
//                 split_bool = false;
//                 break;
//             }
//             if (og_str[i+j] !== splitter[j]) {
//                 split_bool = false;
//                 break;
//             }
//         }
//         if (split_bool) {
//             split_up.push(item);
//             item ="";
//         }
//         else {
//             item += og_str[i];
//             if (i + 1 === og_str.length) {
//                 split_up.push(item);
//             }
//         }
//     }
//     return split_up;
// }


// console.log(CustomSplit("10/08/2020", "/"));

//10

// function print(blueprint = "", ...params) {
//     let finished_str = "";
//     for(let i = 0; i < blueprint.length; i++) {
//         if (blueprint[i] === '%') {
//             let count = 0;
//             let index = 0;
//             for (let j = 0; i+j+1 < blueprint.length; j++) {
//                 if (blueprint.charCodeAt(i+j+1) >= 48 && blueprint.charCodeAt(i+j+1) <= 57) {
//                 index *= 10;
//                 index += blueprint[i+1+j].charCodeAt(0) - 48;
//                 console.log(index);
//                 count++;
//                 }
//                 else {break;}
//             }
//             index--;
//             console.log(index);
//             if (index < params.length) {
//                 finished_str += `${params[index]}`;
//                 i += count;
//             }
//         }
//         else {
//             finished_str += blueprint[i];
//         }
//     }
//     console.log(finished_str);
// }

// print("Today is %1 %2.%3.%4", "Monday", 10, 8, 2020);