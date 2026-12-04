

let empName = "Abrar";
let empAge = 25;
let empCity = "Chennai";
let empEdu = "BA Economics";

console.log(empName);
console.log(empAge);


let employee = {
    name: "Abrar",
    age: 25,
    city: "Chennai",
    edu: "BA Economics"
};

console.log(employee);

// Dot Notation
console.log(employee.age);
console.log(employee.city);

// Bracket Notation
console.log(employee["age"]);



// Objects with Array


let employee1 = {
    name: "Abrar",
    age: 25,
    hobbies: ["cricket", "football", "reading", "driving"],
    city: "Chennai",
    edu: "BA Economics"
};

console.log(employee1);
console.log(employee1.hobbies);


// Index starts with 0
console.log(employee1.hobbies[3]);



// Objects with Arrays (multiple testcases)


let users = [
    {username: "userABC", password: "pass123"},
    {username: "userDEF", password: "pass456"},
    {username: "userSTV", password: "pass789"},
    {username: "userXYZ", password: "pass777"}
];

console.log(users[2].username);
console.log(users[2].password);

console.log("Login Functionality");
console.log("Useranme Validation");
console.log("Password Validation");
console.log("New update");