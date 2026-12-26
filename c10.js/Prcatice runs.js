// 1. Create a const variable for itemPrice set to 2500, and a let variable for walletBalance set to 5000.
// 2. Use a compound assignment operator (-=) to subtract itemPrice from walletBalance.
// 3. Create a boolean variable canAfford that checks if walletBalance is greater than or equal to 0.
// 4. console.log() both the updated walletBalance and canAfford


const itemPrice = 2500
walletBalance = 5000

if(walletBalance >= 2500) {
    console.log('Big guy')}
else 
    {console.log('Broke boyyyyyyyyyy')
    }


// const itemPrice = 2500
// let walletBalance = 5000
// walletBalance -= itemPrice
// let canAfford = walletBalance >0
// console.log(canAfford, walletBalance)


// let object = {name: "Zino", age: 22, profession: 'lawyer', body: 'apple'}

// console.log(object.name, object.body, object.profession)

// console.log('5' + 8)


// • Problem: An event backend needs a reusable function that processes a list of guest ages and determines ticket revenue and VIP eligibility.
// • Requirements:
// 	• Build a function that accepts a list of guest ages.
// 	• Loop through every age in the list:
// 		• Under 18: Print Age [age]: Entry Denied.
// 		• 18 to 25: Print Age [age]: Standard Ticket - 5000.
// 		• Above 25: Print Age [age]: VIP Ticket - 15000.
// 	• Test your function on this guest list: [15, 22, 30, 18, 12, 28].

function processTickets(arrayOfAges){
for(let age = 0; age < arrayOfAges.length; age++)
if(arrayOfAges[age] < 18){
    console.log(`Age: ${arrayOfAges[age]} Access Denied`)
} else if (arrayOfAges[age] >= 18 && arrayOfAges[age] <= 25)
    console.log(`Age: ${arrayOfAges[age]} Standard Ticket - 5000`)
    else if (arrayOfAges[age] > 25)
    console.log(`Age: ${arrayOfAges[age]} VIP Ticket - 15000`)
else {
    console.log('Nil')
    } }

processTickets([15, 22, 30, 18, 12, 28])
processTickets([100])






