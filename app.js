// Chapter 10 and #11
// #1

// var city = prompt("Enter Your City");
// if(city === "Karachi"){  // Its case sensitive write Karachi not karachi
//     document.write("Welcome to city of Lights");
// }

// #2
// var gender = prompt("Please Enter Your Gender");
// if(gender === "male"){
//     document.write("Good Morning Sir")
// } else if(gender === "female"){
//     document.write("Good Morning Ma’am")
// } else {
//     document.write("Not Allowed");
// }

// #3
// var signalColor = prompt("What Traffic Signal Color Means  \nEnter any one color \nRed\nYellow\nGreen ");
// if(signalColor === 'Red'){
//     document.write('Must Stop')
// } else if(signalColor === 'Yellow'){
//     document.write('Ready to Move')
// } else if(signalColor === 'Green'){
//     document.write('Move Now')
// } else {
//     document.write('Invalid Color')
// }

// #4
// var fuelInput = +prompt("Please input remaining fuel amount");
// if(fuelInput < 0.25){
//     document.write('Please refill the fuel in your car');
// } else {
//     document.write('your car has sufficient fuel for now')
// }

// #5
// var a = 4;
// if (++a === 5){
// alert("given condition for variable a is true");
// }
// Alert Displayed Here because the value is true for this condition

// var b = 82;
// if (b++ === 83){
// alert("given condition for variable b is true");
// }
// Alert not Displayed Here because the value is false for this condition

// var c = 12;
// if (c++ === 13){
// alert("condition 1 is true");
// }
// Alert not Displayed Here because the value is false for this condition

// if (c === 13){
// alert("condition 2 is true");
// }
// Alert Displayed Here because the value is true for this condition

// if (++c < 14){
// alert("condition 3 is true");
// }
// Alert not Displayed Here because the value is false for this condition

// if(c === 14){
// alert("condition 4 is true");
// }
// Alert Displayed Here because the value is true for this condition

// var materialCost = 20000;
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;
// if (totalCost === laborCost + materialCost){
// alert("The cost equals");
// }
// Alert Displayed Here because the value is true for this condition

// if (true){
// alert("True");
// }
// Alert Displayed Here because the value is true for this condition

// if (false){
// alert("False");
// }
// Alert not Displayed Here because the value is false for this condition

// if("car" < "cat"){
// alert("car is smaller than cat");
// }
// Alert Displayed Here because the value is true for this condition

// #6 Marksheet
// var obtained1 = +prompt("Enter Subject 1 Marks");
// var obtained2 = +prompt("Enter Subject 2 Marks");
// var obtained3 = +prompt("Enter Subject 3 Marks");
// var totalMarks = 100 * 3;
// var obtainedMarks = obtained1 + obtained2 + obtained3;
// var percent = obtainedMarks / totalMarks * 100;
// let grade, remarks;
// if(percent >= 80 && percent < 100){
//     grade = 'A+';
//     remarks = 'Excellent'
// } else if(percent >= 70 && percent < 80){
//     grade = 'A';
//     remarks = 'Good';
// } else if(percent >= 60 && percent < 70){
//     grade = 'B';
//     remarks = 'You Need to improve';
// } else {
//     grade = 'F';
//     remarks = 'Sorry'
// }
// document.write(`
//     <h1>Marksheet</h1>
//     <table border="1" cellspacing="0" cellpadding="10" >
//         <tr>
//             <th>Subject 1</th>
//             <th>Subject 2</th>
//             <th>Subject 3</th>
//             <th>Total Marks</th>
//             <th>Obtained Marks</th>
//             <th>Percentage</th>
//             <th>Grade</th>
//             <th>Remarks</th>
//         </tr>
//         <tr align="center">
//             <td>${obtained1}</td>
//             <td>${obtained2}</td>
//             <td>${obtained3}</td>
//             <td>${totalMarks}</td>
//             <td>${obtainedMarks}</td>
//             <td>${percent}</td>
//             <td>${grade}</td>
//             <td>${remarks}</td>
//         </tr>
//     </table>
//     `)


// #7
// var number = 5;
// var userNumber = +prompt("Select any number from 1 - 10");
// if(userNumber === number){
//     document.write('Bingo! Correct answer')
// } else if(userNumber+1 === number){
//     document.write('Close enough to the correct answer');
// } else {
//     document.write('Wrong Guess')
// }

// #8
// var number = +prompt('Please Enter any Number');
// if(number % 3 === 0){
//     document.write('Your given number is divisible by 3');
// } else {
//     document.write('Your given number is not divisible by 3')
// }

// #9
// var number = +prompt('Please Enter Any Number');
// if(number % 2 === 0){
//     document.write('You Entered Even Number')
// } else {
//     document.write('You Entered Odd Number')
// }

// #10
// var temp = +prompt("Enter Temperature in your city");
// if(temp > 40){
//     document.write("It is too hot outside.");
// } else if(temp > 30){
//     document.write("The Weather today is Normal.");
// } else if(temp > 20){
//     document.write("Today’s Weather is cool.");
// } else if(temp > 10) {
//     document.write("OMG! Today’s weather is so Cool.")
// } else if(temp > 0 || temp < 10){
//     document.write("OMG! Today’s weather is so Cool.")
// } else {
//     document.write("This Temperature not defined in our system")
// }

// #11
// var firstNumber = +prompt("Enter First Number");
// var secondNumber = +prompt('Enter Second Number');
// var operate = prompt("Enter The Operation to Perform \n ( + - / *)");

// let result;
// if(operate === "+"){
//     result = firstNumber + secondNumber;
//     document.write(firstNumber + '+' + secondNumber + ' = ' + result);
// } else if(operate === "-"){
//     result = firstNumber - secondNumber;
//     document.write(firstNumber + '-' + secondNumber + ' = ' + result);
// } else if(operate === "*"){
//     result = firstNumber * secondNumber;
//     document.write(firstNumber + '*' + secondNumber + ' = ' + result);
// } else if(operate === "/"){
//     result = firstNumber / secondNumber;
//     document.write(firstNumber + '/' + secondNumber + ' = ' + result);
// }else if(operate === "%"){
//     result = firstNumber % secondNumber;
//     document.write(firstNumber + '%' + secondNumber + ' = ' + result);
// } else {
//     result = "You entered an invalid operator"
// }

// Chapter 11, 12 and 13
// #1 Checking Input is Number or Letter
// var input = prompt('Enter a Character');
// var ascii = input.charCodeAt(0);
// // console.log(ascii);

// if(ascii >= 48 && ascii < 57){
//     document.write('The given input is a number');
// } else if(ascii >=65 && ascii <= 90){
//     document.write('The given input is an uppercae letter')
// } else if(ascii >= 97 && ascii <= 122){
//     document.write('The given input is a lowercase letter')
// } else{
//     document.write('The given input is niether a number nor alphabet letter')
// }

// #2
// var number1 = +prompt("Enter 1st Number");
// var number2 = +prompt("Enter 2nd NUmber");
// if(number1 > number2){
//     document.write(`
//         1st number: ${number1}<br>
//         2nd number: ${number2}<br>
//         Larger number is ${number1} (number 1)
//         `)
// } else if(number1 < number2){
//     document.write(`
//         1st number: ${number1}<br>
//         2nd number: ${number2}<br>
//         Larger number is ${number2} (number 2)
//         `)
// } else {
//     document.write(`
//         1st number: ${number1}<br>
//         2nd number: ${number2}<br>
//         both numbers are equal
//         `)
// }

// #3
// var number3 = +prompt("Enter number");
// if(number3 > 0){
//     document.write('The Number is positive');
// } else if(number3 < 0){
//     document.write('The number is negative');
// } else {
//     document.write('The number is zero');
// }

// #4
// var string = prompt("Enter any alphabet").toLowerCase();
// if(string === "a" || string === "e" || string === "i" || string === "o" || string === "u"){
//     document.write("Its a vowel")
// } else{
//     document.write("its not a vowel")
// }

// #5
// var pass = "abc@123XA";
// var userPass = prompt("Enter your password");

// if(userPass === ''){
//     document.write('Please enter your password');
// } else if(userPass === pass){
//     document.write('Correct! The password you entered matches the original password')
// } else {
//     document.write('Incorrect password')
// }

// #6
// var greeting;
// var hour = 13;
// if (hour < 18) {
// greeting = "Good day";
// document.write(greeting);
// } else {
// greeting = "Good evening";
// document.write(greeting);
// }

// #7
// var time = +prompt("Enter Time");
// if(time >= 0o00 && time < 1200){
//     document.write('Good Morning')
// } else if(time >= 1200 && time < 1700){
//     document.write('Good Afternoon')
// } else if(time >= 1700 && time < 2100){
//     document.write('Good Evening')
// } else if(time >= 2100 && time <= 2359) {
//     document.write('Good night')
// } else {
//     document.write('Invalid Time Format Given')
// }





