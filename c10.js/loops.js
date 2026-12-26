// CLASS One(Week 2) - FOR LOOPS
// for (start; condition(how long the code should run); update(what it does while it is running)) {
       //code to repeat}
for (let evenOrders = 0; evenOrders <= 20; evenOrders++) 
    if (evenOrders % 2 === 0){
    console.log(`Processing order: ${evenOrders}`)}


for(let countDown = 10; countDown >0; countDown--)
   { console.log(countDown)}
console.log('Match Started')


for(let serverRetry = 15; serverRetry >= 0; serverRetry--){
    if (serverRetry % 3 === 0){
        console.log(serverRetry)
}}
console.log('Connection Failed')

for(let invoiceNumbering = 5; invoiceNumbering <= 50; invoiceNumbering+=5)
{console.log('Generating invoice ' + invoiceNumbering)}

for (let i = 1; i <= 5; i++) {
console.log(i)
}

for (let x = 0; x<= 12; x++){
    console.log("Count: " + x)
}

    console.log('We are going to be reading the times table today')
for (let figure = 1; figure <= 40; figure++ ){
    console.log(`20 X ${figure} = ${20*figure}`)
}

for (let y = 0; y <= 20; y++)
    console.log(`2 X ${y} = ${y*2}`)
    // start here for y is 0 and y < 20 is getting 20 values that is from 1 to 20
    // timestable is therefore 2 x table

for (let z = 20; z>= 10; z--){
    console.log(z) 
}

let arrayOfNames = ['Esther', 'John', "Josh", 'Titi']
console.log(arrayOfNames[0])
console.log(arrayOfNames[1])
console.log(arrayOfNames[2])
console.log(arrayOfNames[3])
console.log(arrayOfNames.length)
console.log(arrayOfNames)


for (let names = 0; names < arrayOfNames.length; names++){
    console.log(arrayOfNames[names]) //names is the index as shown above but it is names because it starts at 0
}


let arrayOfItems = ['Rice', 'Beans', "Garri", 'Yam']


for (let items = 0; items < arrayOfItems.length; items++){
    console.log(` i need ${arrayOfItems[items]}`)
}

let arrayOfStudents = ['Zino', 'Esther', 'Tunde', 'Chidi']
for(let students = 0; students < arrayOfStudents.length; students++){
    console.log(`I am ${arrayOfStudents[students]}`)
}

let arrayOfAmount = [4500, 2500, 18000, 50000, 12000]

for (let amount = 0; amount < arrayOfAmount.length; amount++){
    if(arrayOfAmount[amount] > 10000){
        console.log(`Alert: Large Transfer of ${arrayOfAmount[amount]}`)
    }
}

let arrayOfPlayerScore = [45, 82, 90, 30, 75, 60]
for(let playerScore = 0; playerScore < arrayOfPlayerScore.length; playerScore++){
    if (arrayOfPlayerScore[playerScore]>= 70){
        console.log(`Qualified with score: ${arrayOfPlayerScore[playerScore]}`)
    }
}

// Class TWO
// WHILE LOOPS
// // while (condition){
// //     code to repeat
// // }

let loginAttempts = 0; 
while (loginAttempts < 3){
    console.log('Attempt number: ' + (loginAttempts + 1));
    loginAttempts++
}

let num = 2
while(num <= 5){
    console.log(num)
    num++
}

let number = 10
while(number >= 0){
    console.log(number)
    number--
}



let count = 1
while(count <= 12){
    console.log(`5 x ${count} = ${5 * count}`)
    count++
 }

 let students = ['Esther', 'Adbimpe', 'Josh', 'Titi', 'Dominion']

 let i = 0
 while(i < students.length){
    console.log(students[i])
    i++
 }

 let arrayOfFoodstuffs = ['Spag', 'Mac', "Garri", 'Yam']
let foodStuffs = 4
while(foodStuffs <= arrayOfFoodstuffs.length){
    console.log(` i need ${arrayOfFoodstuffs[3]}`)
 foodStuffs++
}


let retryAttempt = 1
while (retryAttempt <= 5){
    console.log(`Pinging server.....retry ${retryAttempt}`)
    retryAttempt++
}
 console.log('Server Unreachable')

let atmDispenser = 5000
while(atmDispenser >0){
    atmDispenser-=1000
        console.log(`Balance is: ${atmDispenser}`)

} 
console.log('Please take your cash')