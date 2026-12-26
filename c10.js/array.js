//Week 3, Class One
let arrayOfStudents = ['Ada', 'Bayo', 'Janet', 'Emeka']
console.log(arrayOfStudents[0])//index position of items - starts at 0 - first item
console.log(arrayOfStudents[1])// 2nd item
console.log(arrayOfStudents[2])//3rd item
console.log(arrayOfStudents[3])//4th item
console.log(arrayOfStudents[arrayOfStudents.length - 1] )//calculates the position of students from the back when u do not know the number of items in the array


console.log(arrayOfStudents.length)//calculates the number of items in an array - starts at 1


//ARRAY METHODS - in built  Js functions used to manipulate data types i.e string, boolean.
//Basic array methods
 //push method - adds an item to the end of an array(pop method does the opposite - removes the last item from an array)
arrayOfStudents.push("Femi")//takes in a parameter
console.log(arrayOfStudents)
arrayOfStudents.pop()
console.log(arrayOfStudents)//no parameter

//unshift method - adds an item to the beginning of the array
arrayOfStudents.unshift('Lola')
console.log(arrayOfStudents)


//shift method - removes the first item from an array
arrayOfStudents.shift()
console.log(arrayOfStudents)


//Week 3, Class Two 
//Higher order array methods - FOR EACH
let fruits = ['Mango', 'Orange', 'Banana', 'Pawpaw']

fruits.forEach(function (fruit){ //function declaration
    console.log('I LOVE ' + fruit)
})

fruits.forEach((fruit) => { //arrow function
    console.log('I like ' + fruit)
})


let arrayOfLetters = ['a', 'b', 'c', 'd']
arrayOfLetters.forEach((letters) => {
    console.log('My password is ' + arrayOfLetters)
})

let arrOfNums = [1, 2, 3, 4, 5, 6]

arrOfNums.forEach((num) => {
    console.log(num * 2)
})

//Map Method - behaves like for each but prints results in a new array  - a new variable is also created
let doubledNums = arrOfNums.map((num) => {
    return num*2
})
console.log(doubledNums)

let prices = [500, 1200, 800, 3000]

let pricesWithVAT = prices.map(function(price){
    return price * 1.1
})
console.log(prices)
console.log(pricesWithVAT)



let friendsOfZino = ['Amaka', 'Peace', 'Gospel', 'Richy', 'Daniel']

let priorityOfFriends = friendsOfZino.map((friends) => {
   return  'I like ' + friendsOfZino})
 console.log(priorityOfFriends)


let arrayOfLetters2 = ['a', 'b', 'c', 'd']
let newletters2 = arrayOfLetters2.map(() => {
    return 'My letters are ' + arrayOfLetters2
})
console.log(newletters2)



//FILTER METHOD - Used for conditioning(returns only items that passes a condition)
 const studentScores = [20, 35, 22, 45, 78, 90, 34, 77, 67, 88, 92, 35,70 ]
 //filter out scores >= 70
 const passingScores = studentScores.filter((score) => {
    return score >= 70
 })
 console.log(passingScores)

const studentGrade = [20, 35, 22, 45, 78, 90, 34, 77, 67, 88, 92, 35,70 ]
    //filter grade greater than 90
 const passingGrade = studentGrade.filter((grade) => {
    return grade > 90
 })
console.log(passingGrade)

//FIND METHOD - like filter but return just the first item that matches the condition
const studentFailed = [20, 35, 22, 45, 78, 90, 34, 77, 67, 88, 92, 35,70 ]
    //find grade less than 30
 const failingGrade = studentFailed.find((fail) => {
    return fail < 30
 })
console.log(failingGrade)


 const studentFailed2 = [20, 35, 22, 45, 78, 90, 34, 77, 67, 88, 92, 35,70 ]
    //find grade less than 20
 const failingGrade2 = studentFailed2.find((fail2) => {
    return fail2 < 20 //returns undefined when no item matches the condition
 })
console.log(failingGrade2)

//FIND INDEX - returns index position of item that matches a condition 
//find index of first grade less than 30
 const failingGrade2Index = studentFailed2.findIndex((fail2Index) => {
    return fail2Index < 30 
 })
console.log(failingGrade2Index)

//find index of first grade less than 20
 const failingGrade2Index2 = studentFailed2.findIndex((fail2Index2) => {
    return fail2Index2 < 20 //returns -1  when no item matches the condition
 })
console.log(failingGrade2Index2)
