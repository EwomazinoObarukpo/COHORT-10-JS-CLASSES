// //class one 
// console.log("HELLO WORLD")

// //var allows reassignment and redeclaration
// var content = "JS class" //variable is declared(cup) and assigned(what it holds eg water) 
// var content = "JS modle" //variable is reassigned 
// content = "me" //variable is redeclared 

// //lt only allows reassignment and cannot be redeclared
// let myName = "Zino" //variable is declared(cup) and assigned(what it holds eg water)
// myName = "Baru" //variable is reassigned 

// //const is static and unchanging
// const age = "32"

// console.log(myName)
// console.log(age)
// console.log(content)

// let textStr = "Hello class"
// let textNum = 50
// let textBool = true
// let textNull = null //variable is declared but empty
// let textUndefined; //variable is declared but not assigned 

// console.log(textStr)
// console.log(textNum)
// console.log(textBool)
// console.log(textNull)
// console.log(textUndefined)

// //Null example:
// let login = 'Zino, Zino@gmail.com' //while i am on the app
// //login = null //while i am not
// console.log(login)


// //Undefind example:
// let exam;
// exam = 20
// console.log(exam)






//class two - assignment
//arithmetic operators
// let num1 = 25
// let num2 = 4  
// console.log(num1 + num2)
// console.log(num1 - num2)
// console.log(num1 * num2)
// console.log(num1 / num2)
// ++num1
// console.log(num1)
// --num1 
// console.log(num1)
// console.log(num1 % num2)

// //comparison operators
// console.log(num1 == num2)
// console.log(num1 === num2)
// console.log(num1 != num2)
// console.log(num1 !== num2)
// console.log(num1 > num2)
// console.log(num1 < num2)
// console.log(num1 >= num2)  
// console.log(num1 <= num2)


let age = 12 
let hasId = true
console.log(age >= 18 && hasId)//AND - false && true = false
console.log(age >= 18 || hasId)//OR - false || true = true
console.log(!hasId)//NOT - false


let votersCard = true 
let citizen = false
console.log(votersCard && citizen)//AND(both conditions must be met) - true && false = false
console.log(votersCard || citizen)//OR - true && false = true
console.log(!citizen)//NOT - true
console.log(!votersCard)//NOT - false


//Assignment Operators
let x = 10
let y = 5
console.log(x) //10
x+= y//x = x + 5 15
console.log(x)
x-= y//x = x - 5 10
console.log(x)
x*= y//x = x - 5 10
console.log(x)
x/= y//x = x - 5 10
console.log(x)
x++
console.log(x) //11
y--
console.log(y)//10

/*class work - build a website where students register for a coding bootcamp
store each student's details in JS(use variables, data types and oprators) */
const studentName = 'John Doe'
const courseTitle = 'JS Basics'
let weeksCompleted = 0
let totalScore = 0
let isEnrolled = true
const courseFee = 5000

//After week one:
 weekscompleted = weeksCompleted++
 totalScore = totalScore + 85



 
// //class two class work
// let myName = 'Zino'
// let age = 12
// let ifCreative = true 
// let testScore = null
// let maritalStatus;
// console.log(myName)
// console.log(age)
// console.log(ifCreative)
// console.log(testScore)
// console.log(maritalStatus)


// // Addition, subtraction, multiplication, division, increment , decrement and modulus.

// let num1 = 10;
// let num2 = 3;

// console.log(num1 + num2)
// console.log(num1 - num2)
// console.log(num1 * num2)
// console.log(num1 / num2)
// ++num1
// console.log(num1)
// --num1 
// console.log(num1)
// console.log(num1 % num2)


// // ==, ===, !=, !==, >, <, >=, <=.
// console.log(num1 == num2)
// console.log(num1 === num2)
// console.log(num1 != num2)
// console.log(num1 !== num2)
// console.log(num1 > num2)
// console.log(num1 < num2)
// console.log(num1 >= num2)
// console.log(num1 <= num2)

//QUESTIONS
let price = 10000
let discount = 2000
finalPrice = 10000 - 2000
console.log(finalPrice)