// Array
// indexing = 0,    
let st1 = "sam";
let st2 = "paul";
let st3 = "john";

let students = ["sam", "paul", "john"];

console.log(students[1]);

// update 
students[2] = "michael";
console.log(students);

// in built methods

// push and pop

// push = updating value at the end
students.push("james");
console.log(students);

students.pop();
console.log(students);

students.unshift("bala");
console.log(students);

students.shift();
console.log(students);

console.log(students.length);


console.log(students.includes("paul"));
console.log(students.includes("bala"));
console.log(students.includes("bala"));

console.log(students.indexOf("paul"));
console.log(students.indexOf("bala"));
console.log(students.indexOf("india"));


for(let i = 0; i < students.length; i= i+2){
    console.log(students[i]);
}


for(let s of students){
    console.log(s);
}
