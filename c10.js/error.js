try {
    //code that might fail goes here
let result = 10/0
console.log(result)
undefinedFunction() //this will throw a refrence error
console.log('This line will not run')
} catch (error) {
    //This runs ONLY if something gose wrong
    console.log('An error occured: ' + error.message)
}
console.log('The programme continues here')