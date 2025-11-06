//         Question No 
document.write("<h3>Question # 1</h3>");
let userNum = +prompt("Enter a positive integer:");

document.write("a. Number: " + userNum + "<br>");
document.write("b. Round off value: " + Math.round(userNum) + "<br>");
document.write("c. Floor value: " + Math.floor(userNum) + "<br>");
document.write("d. Ceil value: " + Math.ceil(userNum) + "<br><br>");
//        Question NO 2
document.write("<h3>Question # 2</h3>");
let negFloat = +prompt("Enter a negative floating number:");
document.write("a. Number: " + negFloat + "<br>");
document.write("b. Round off value: " + Math.round(negFloat) + "<br>");
document.write("c. Floor value: " + Math.floor(negFloat) + "<br>");
document.write("d. Ceil value: " + Math.ceil(negFloat) + "<br><br>");
//           Question NO 3
document.write("<h3>Question # 3</h3>");
let absNum = +prompt("Enter any number:");
document.write("Absolute value of " + absNum + " is " + Math.abs(absNum));
//             Question NO 4
document.write("<h3>Question # 4</h3>");
let diceValue = Math.floor(Math.random() * 6) + 1;
document.write("Random dice value: " + diceValue);
//                Question No 5
document.write("<h3>Question # 5</h3>");
let coin = Math.floor(Math.random() * 2);
if (coin === 0) {
    document.write("Random coin value: Heads");
} else {
    document.write("Random coin value: Tails");
}
//                 Question No 6
document.write("<h3>Question # 6</h3>");
let randomNum = Math.floor(Math.random() * 100) + 1;
document.write("Random number between 1 and 100: " + randomNum);
//                Question NO 7
document.write("<h3>Question # 7</h3>");
let userWeight = prompt("Enter your weight:");
let weight = parseFloat(userWeight);
document.write("The weight of user is " + weight + " kilograms");
//              Question NO 8
document.write("<h3>Question # 8</h3>");
let secret = Math.floor(Math.random() * 10) + 1;
let userGuess = +prompt("Enter a number between 1 and 10:");
if (userGuess === secret) {
    document.write("Congratulations! You guessed the right number 🎉");
} else {
    document.write("Try again! The secret number was " + secret);
}
// 