// Class TWO(week 2)
//Functions
// function functionName (parameters){
//     //code that runs when you call the function
// }

//functions without params - static funtion, valus never change
function add(){ //no input - so you need to always declare it over and over inside the function block
    let a = 10//local scope
    let b = 20
    let c = a + b 
    console.log(c)
}

add() //calling a function

//functions with params - expected values
function add2(a, b){ //with input -  you can declare it anywhere when you want to use the function
    let c = a + b 
    console.log(c)
}
add2(8, 4) // arguments - the values
add2(4,6)

function displayName(name){
    console.log(`Hello ${name}`)
}
displayName('Zizi')
displayName('Darling')
displayName('Uzor')
displayName('Opara')
displayName('Gift')//one function doing 5 things

function boyFriends(surname){
    console.log(`My ex is ${surname}`)
}
boyFriends('Samson')
boyFriends('Muhammed')

function deliveryCheckout(orderAmount, deliveryFee){
    let totalAmount = (orderAmount + deliveryFee)
    console.log(`Total amount to pay is: ${totalAmount}`)
}
deliveryCheckout(20000, 1500)
deliveryCheckout(10000, 1300)
deliveryCheckout(80000, 4500)

function deliveryCheckout2(orderAmount){
    if(orderAmount >= 50000){
        console.log(`Free delivery! Total amount to pay is: ${orderAmount}`)
    } else if(orderAmount >= 20000 && orderAmount <= 49999)
        console.log(`Total amount to pay is: ${orderAmount + 1000}`)
        else if(orderAmount < 20000)
        console.log(`Total amount to pay is: ${orderAmount + 2000}`)
     else {
        console.log(`Total amount to pay is: ${totalAmount}`)}
}
deliveryCheckout2(20000)
deliveryCheckout2(10000)
deliveryCheckout2(80000)

/**classwork

//  * do the following:

//  * subtraction of two numbers (Params)

//  * division of two numbers (Params)

//  * multiplication of two numbers (Params)

//  * modulo of two numbers (Params)

 */
function subtract(a, b){
    let c = a - b 
    console.log(c)
}
subtract(8, 4)

function divide(a, b){
    let c = a / b 
    console.log(c)
}
divide(8, 4)

function multiplication(a, b){
    let c = a * b 
    console.log(c)
}
multiplication(8, 4)

function modulo(a, b){
    let c = a % b 
    console.log(c)
}
modulo(8, 4)


function greet(name){
    return `WELCOME TO OUR SITE, DEAR ${name}`
}
console.log(greet('ESTHER'))
console.log(greet('ZINO'))
console.log(greet('BEATRICE'))



function ageChecker(age){
    if (age >= 18){
        return ('You be Egbonnnn')
    } else {
        return ('Small pikin')
    }
}
console.log(ageChecker(20))
console.log(ageChecker(17))
console.log(ageChecker(19))
console.log(ageChecker(12))

function isAdult(adultAge){
    if (adultAge >= 18){
        return ('You are an adult')
    } else {
        return ('You are not an adult')
    }
}
console.log(isAdult(20))
console.log(isAdult(17))
console.log(isAdult(19))
console.log(isAdult(12))

function isAdult2(adultAge2){
 return adultAge2 >= 18
    }
console.log(isAdult2(20))


const greet2 = function(name){
    return 'Hi ' + name;
}
console.log(greet2('Baby girl'))



function multiply(a,b) { return a*b; }//function expression(function is not stored)
console.log(multiply(2,4))


const multiply2 = function(a,b) { return a*b; }//function declaration(using a varaiable to store the function)
console.log(multiply2(2,4))


const multiply3 = (a,b) => {return a*b}//arrow function(replacing keyword function  with =>)
console.log(multiply3(2,4))

function waveAt(people){return 'Hi ' + people}
console.log(waveAt('Amanda'))

const waveAt2 = function(people2){return 'Hi ' + people2}
console.log(waveAt2('Helen'))

const waveAt3 = (people3) => {return 'Hi ' + people3}
console.log(waveAt3('Maggie'))

const waveAt4 = people4 => 'Hi ' + people4 //one line function - remove return keyword and curly braces(makes it unreuseable though); also, one parameter, bracket removed
console.log(waveAt3('Zino'))



// NOTE ON ORDER & && OPERATOR:
// When conditions are ordered from highest to lowest (70 -> 50 -> 40),
// && is not needed because if/else if stops at the first true match.
// Example: 80 hits (score >= 70) first and exits, so it never reaches (score >= 50).
// If flipped (50 above 70), 80 would wrongly hit >= 50 first.
// Only use && when checking out of order or combining two separate conditions.

const grader = score => { //ONE PARAMETER, NO BRACKET
    if(score >= 70) return 'Grade A'
    else if (score >= 50 ) return 'Grade B'
    else if (score >= 40) return 'Grade C'
    else return "Grade F"
}
console.log(grader(30))
console.log(grader(40))
console.log(grader(60))

//Global Scope - Variable is declared outside the function(I can be used anywhere) 
let schoolFees;
const payFees = () => {
    schoolFees = 5000
return schoolFees }
console.log(payFees())
console.log(schoolFees)

//Local Scope - Variable is declared inside the function( I exist for this fnction alone)
const payFees2 = () => {
    let schoolFees2 = 5000
    console.log(schoolFees2)
    return schoolFees2
}
// console.log(payFees2())
// console.log(schoolFees2) //throws an error(it is inside a function so anything outside cannot use it)

 schoolFees = 10000 //variable can still be used outside the global scope function
console.log(schoolFees);

//IFI - Immediately Inovoked Function Expression
(() => {
  console.log("Arrow IIFE ran immediately!");
})();
