//WEEK THREE, CLASS THREE
const object = {
    name: "Lovebug",
    profession: "Loving me",
    age: "since i met her",
    password: "eje bleje"
}
console.log(object.name, object.profession, object.password);

let objectStudentData = {
    name: 'Obarukpo',
    age: 20,
    course: 'Backend development',
    isEnrolled: true
}
//objects can be acessed using the array bracket and string or the dot method
console.log(objectStudentData['name'], objectStudentData.isEnrolled)

let phone ={
    brand: 'Samsung',
    model: 'Galaxy S22',
    price: 350000
}

//ADD A PROPERTY
phone.colour = "Phantom Black"
console.log(phone.colour)

//UPDATE A PROPERTY
phone.price = 400000
console.log(phone.price)

//REMOVE A PROPERTY
delete phone.model
console.log(phone.model)

//Object destructing - accessing on one line without writing individually
let employee = {
    name: 'Tunde Lawal',
    role: 'Frontend Developer',
    salary: 450000,
    city: 'Lagos'
} 

//without destructuring(longer way creating new variables)
let name1 = employee.name
let role1 = employee.role
console.log(name1, role1)

//shorter way
const {name, role, salary, city} = employee
console.log(employee)
//re naming while restructuring
const {name: fullName, role: Jobtitle} = employee
console.log(fullName, Jobtitle)