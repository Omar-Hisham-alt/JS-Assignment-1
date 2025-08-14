// ! 1- Write a program that allow to user enter number then print it

// ? var userNum = +window.prompt('Enter your Number');
// ? console.log(userNum);

// *________________________________________________________________________________________________* //

// ! 2- Write a program that take number from user then print yes if that number can divide by 3 and 4 otherwise print no

// ? var userNum = +window.prompt('Enter your Number');

// ? if (userNum % 3 == 0 && userNum % 4 == 0) {
// ?     console.log('yes');
// ? }
// ? else {
// ?     console.log('no');
// ? }

// *________________________________________________________________________________________________* //

// ! 3- Write a program that allows the user to insert 2 integers then print the max

// ? var userNum1 = +window.prompt('Enter your First Number');
// ? var userNum2 = +window.prompt('Enter your Second Number');

// ? if (userNum1 > userNum2) {
// ?     console.log(userNum1);
// ? }
// ? else if (userNum2 > userNum1) {
// ?     console.log(userNum2);
// ? }
// ? else {
// ?     console.log('The two numbers are equal');
// ? }

// *________________________________________________________________________________________________* //

// ! 4- Write a program that allows the user to insert an integer then print negative if it is negative number otherwise print positive.

// ? var userNum = +window.prompt('Enter your Number');

// ? if (userNum > 0) {
// ?     console.log('positive');
// ? }
// ? else if (userNum < 0) {
// ?     console.log('negative');
// ? }
// ? else {
// ?     console.log('Zero is neither a negative nor a positive number');
// ? }

// *________________________________________________________________________________________________* //

// ! 5- Write a program that take 3 integers from user then print the max element and the min element.

// ? var userNum1 = +window.prompt('Enter your First Number');
// ? var userNum2 = +window.prompt('Enter your Second Number');
// ? var userNum3 = +window.prompt('Enter your Thired Number');

// *-------- for max --------*//

// ? if (userNum1 > userNum2 && userNum1 > userNum3) {
// ?     console.log(`max element = ${userNum1}`);
// ? }
// ? else if (userNum2 > userNum1 && userNum2 > userNum3) {
// ?     console.log(`max element = ${userNum2}`);
// ? }
// ? else if (userNum3 > userNum1 && userNum3 > userNum2) {
// ?     console.log(`max element = ${userNum3}`);
// ? }
// ? else {
// ?     console.log('The three numbes are equal');
// ? }

// *-------- for min --------*//

// ? if (userNum1 < userNum2 && userNum1 < userNum3) {
// ?     console.log(`min element = ${userNum1}`);
// ? }
// ? else if (userNum2 < userNum1 && userNum2 < userNum3) {
// ?     console.log(`min element = ${userNum2}`);
// ? }
// ? else if (userNum3 < userNum1 && userNum3 < userNum2) {
// ?     console.log(`min element = ${userNum3}`);
// ? }

// *________________________________________________________________________________________________* //

// ! 6- Write a program that allows the user to insert integer number then check If a number is oven or odd

// ? var userNum = +window.prompt('Enter your Number');
// ?
// ? if (userNum % 2 == 0) {
// ?     console.log('even');
// ? }
// ? else {
// ?     console.log('odd');
// ? }

// *________________________________________________________________________________________________* //

// ! 8- Write a program that take character from user then if it is vowel chars (a,e,I,o,u) then print vowel otherwise print consonant

// ? var userChar = window.prompt('Enter your Character');

// ? if (userChar == 'a' || userChar == 'A') {
// ?     console.log('vowel');
// ? }
// ? else if (userChar == 'e' || userChar == 'E') {
// ?     console.log('vowel');
// ? }
// ? else if (userChar == 'i' || userChar == 'I') {
// ?     console.log('vowel');
// ? }
// ? else if (userChar == 'o' || userChar == 'O') {
// ?     console.log('vowel');
// ? }
// ? else if (userChar == 'u' || userChar == 'U') {
// ?     console.log('vowel');
// ? }
// ? else {
// ?     console.log('Consonant');
// ? }

// *________________________________________________________________________________________________* //

// ! 9- Writeaprogramthat allowsusertoinsertintegerthenprintallnumbersbetween1to that’s number

//  ? var userNum = +window.prompt('Enter your Number');

//  ? for (var i = 1; i <= userNum; i++) {
//  ?     console.log(i);
//  ? }

// *________________________________________________________________________________________________* //

// ! 10- Write a program that allows userto insert integerthen print a multiplication table up to 12.

// ? var userNum = +window.prompt('Enter your Number');

// ? for (var i = 1; i <= 12; i++) {
// ?     console.log(userNum * i);
// ? }

// *________________________________________________________________________________________________* //

// ! 11- Write a program that allows to user to insert number then print all even numbers between 1 to this number

// ? var userNum = +window.prompt('Enter your Number');

// ? for (var i = 1; i <= userNum; i++) {
// ?    if (i % 2 == 0) {
// ?        console.log(i);
// ?    }
// ?    else {
// ?        continue;
// ?    }

// *________________________________________________________________________________________________* //

// ! 12- Writeaprogramthattaketwointegersthenprintthepower

// ? var userNum = +window.prompt('Enter your Number');
// ? var exponent = +window.prompt('Enter the Exponent');
// ? var sum = 1;

// ? for (var i = 0; i < exponent; i++) {
// ?     sum *= userNum;
// ? }

// ? console.log(sum);

// *________________________________________________________________________________________________* //

// ! 12- Write a program to enter marks of five subjects and calculate total, average and percentage.

// ? var total = 0;
// ? var average = 0;
// ? var percentage = 0;

// ? for (var i = 1; i <= 5; i++) {
// ?     total += +window.prompt(`Enter the mark number ${i}`);
// ? }

// ? average = total / 5;
// ? percentage = (total / 500) * 100;

// ? console.log(`Total Marks = ${total}`);
// ? console.log(`Average Marks = ${average}`);
// ? console.log(`Percentage = ${percentage}%`);

// *________________________________________________________________________________________________* //

// ! 13-Write a program to input month number and print number of days in that month.

// ? var monthNum = +window.prompt('Enter the number of Month');

// ? if (monthNum == 1) {
// ?     console.log('Days in Month: 31');
// ? }
// ? else if (monthNum == 2) {
// ?     console.log('Days in Month: 28 or 29');
// ? }
// ? else if (monthNum == 3) {
// ?     console.log('Days in Month: 31');
// ? }
// ? else if (monthNum == 4) {
// ?     console.log('Days in Month: 30');
// ? }
// ? else if (monthNum == 5) {
// ?     console.log('Days in Month: 31');
// ? }
// ? else if (monthNum == 6) {
// ?     console.log('Days in Month: 30');
// ? }
// ? else if (monthNum == 7) {
// ?     console.log('Days in Month: 31');
// ? }
// ? else if (monthNum == 8) {
// ?     console.log('Days in Month: 31');
// ? }
// ? else if (monthNum == 9) {
// ?     console.log('Days in Month: 30');
// ? }
// ? else if (monthNum == 10) {
// ?     console.log('Days in Month: 31');
// ? }
// ? else if (monthNum == 11) {
// ?     console.log('Days in Month: 30');
// ? }
// ? else if (monthNum == 12) {
// ?     console.log('Days in Month: 31');
// ? }
// ? else {
// ?     console.log('Wrong entry');
// ? }

// *________________________________________________________________________________________________* //

// ! 14- Write a program to input marks of five subjects Physics, Chemistry, Biology, Mathematics and Computer, Find percentage and grade
// ! Percentage >= 90%: Grad A
// ! Percentage >= 80%: Grad B
// ! Percentage >= 70%: Grad C
// ! Percentage >= 60%: Grad D
// ! Percentage >= 40%: Grad E
// ! Percentage < 40%: Grad F

// ? var mark = 0;
// ? var percentage = 0;

// ? for (var i = 1; i <= 5; i++) {
// ?     mark = +window.prompt(`Enter the mark number ${i}`);
// ?     percentage = (mark / 100) * 100;
// ?     if (percentage >= 90) {
// ?         console.log(`Percentage = ${percentage}`);
// ?         console.log('Grad A');
// ?     }
// ?     else if (percentage <= 89 && percentage >= 80) {
// ?         console.log(`Percentage = ${percentage}`);
// ?         console.log('Grad B');
// ?     }
// ?     else if (percentage <= 79 && percentage >= 70) {
// ?         console.log(`Percentage = ${percentage}`);
// ?         console.log('Grad C');
// ?     }
// ?     else if (percentage <= 69 && percentage >= 60) {
// ?         console.log(`Percentage = ${percentage}`);
// ?         console.log('Grad D');
// ?     }
// ?     else if (percentage <= 59 && percentage >= 50) {
// ?         console.log(`Percentage = ${percentage}`);
// ?         console.log('Grad E');
// ?     }
// ?     else {
// ?         console.log(`Percentage = ${percentage}`);
// ?         console.log('Grad F');
// ?     }
// ? }

// *________________________________________________________________________________________________* //

// ! 15- Write a program to print total number of days in month

// ? var monthNum = +window.prompt('Enter the number of Month');

// ? switch (monthNum) {
// ?     case 1:
// ?         console.log('Days in Month: 31');
// ?         break;
// ?     case 2:
// ?         console.log('Days in Month: 28 or 29');
// ?         break;
// ?     case 3:
// ?         console.log('Days in Month: 31');
// ?         break;
// ?     case 4:
// ?         console.log('Days in Month: 30');
// ?         break;
// ?     case 5:
// ?         console.log('Days in Month: 31');
// ?         break;
// ?     case 6:
// ?         console.log('Days in Month: 30');
// ?         break;
// ?     case 7:
// ?         console.log('Days in Month: 31');
// ?         break;
// ?     case 8:
// ?         console.log('Days in Month: 31');
// ?         break;
// ?     case 9:
// ?         console.log('Days in Month: 30');
// ?         break;
// ?     case 10:
// ?         console.log('Days in Month: 31');
// ?         break;
// ?     case 11:
// ?         console.log('Days in Month: 30');
// ?         break;
// ?     case 12:
// ?         console.log('Days in Month: 31');
// ?         break;
// ?     default:
// ?         console.log('Wrong entry');
// ? }

// *________________________________________________________________________________________________* //

// ! 16- Write a program to check whether an alphabet is vowel or consonant

// ? var userChar = window.prompt('Enter your Character');

// ? switch (userChar) {
// ?     case 'A':
// ?         console.log('vowel');
// ?         break;
// ?     case 'a':
// ?         console.log('vowel');
// ?         break;
// ?     case 'I':
// ?         console.log('vowel');
// ?         break;
// ?     case 'i':
// ?         console.log('vowel');
// ?         break;
// ?     case 'O':
// ?         console.log('vowel');
// ?         break;
// ?     case 'o':
// ?         console.log('vowel');
// ?         break;
// ?     case 'U':
// ?         console.log('vowel');
// ?         break;
// ?     case 'u':
// ?         console.log('vowel');
// ?         break;
// ?     case 'E':
// ?         console.log('vowel');
// ?         break;
// ?     case 'e':
// ?         console.log('vowel');
// ?         break;
// ?     default:
// ?         console.log('consonant');
// ?         break;
// ? }

// *________________________________________________________________________________________________* //

// ! 17- Write a program to find maximum between two numbers

// ? var userNum1 = +window.prompt('Enter your first Number');
// ? var userNum2 = +window.prompt('Enter your second Number');

// ? switch (true) {
// ?     case userNum1 > userNum2:
// ?         console.log(`max = ${userNum1}`);
// ?         break;
// ?     case userNum2 > userNum1:
// ?         console.log(`max = ${userNum2}`);
// ?         break;
// ?     default:
// ?         console.log('The two numbes are equal');
// ?         break;
// ? }

// *________________________________________________________________________________________________* //

// ! 18- Write a program to check whether a number is even or odd

// ? var userNum1 = +window.prompt('Enter your first Number');

// ? switch (true) {
// ?     case userNum1 % 2 == 0:
// ?         console.log('even');
// ?         break;
// ?     default:
// ?         console.log('odd');
// ?         break;
// ? }

// *________________________________________________________________________________________________* //

// ! 19- Write a program to check whether a number is positive or negative or zero

// ? var userNum1 = +window.prompt('Enter your first Number');

// ? switch (true) {
// ?     case userNum1 > 0:
// ?         console.log('positive');
// ?         break;
// ?     case userNum1 < 0:
// ?         console.log('negative');
// ?         break;
// ?     default:
// ?         console.log('zero is neither a negative nor a positive number');
// ?         break;
// ? }

// *________________________________________________________________________________________________* //

// ! 20- Write a program to create Simple Calculator

// ? var userNum1 = +window.prompt('Enter your first Number');
// ? var userNum2 = +window.prompt('Enter your second Number');
// ? var operation = window.prompt('Enter the operation you want (* , / , + , -)');

// ? switch (operation) {
// ?     case '*':
// ?         console.log(userNum1 * userNum2);
// ?         break;
// ?     case '/':
// ?         console.log(userNum1 / userNum2);
// ?         break;
// ?     case '+':
// ?         console.log(userNum1 + userNum2);
// ?         break;
// ?     case '-':
// ?         console.log(userNum1 - userNum2);
// ?         break;
// ?     default:
// ?         console.log('wrong entry');
// ?         break;
// ? }