
// for(let i = 0; i < 10; i++){
//     console.log(i);
// }





// Looping Statements

// for, while, do while


// initialization, condition, increment/decrement
// for(let i = 3; i <= 10; i= i+3){
//     // logic
//     console.log(i);
// }

// 0  -> 0<10 (true) -> 0   -> 0+1  =   1
// 1  -> 1<10

// 9  -> 9< 10 (true) -> 9   -> 9+1  =   10
// 10 -> 10<=10 (true) -> 10 -> 10+1 = 11
// 11 -> 11<=10 (false) -> exit loop


// for(let i = 10; i >= 1; i = i-2){
//     // logic
//     console.log(i);
// }

// while loop

// let i = 1;
// while(i <= 10){
//     console.log(i);
//     i++;
// }

// initialization
// condition
// logic
// increment/decrement

// while loop

// let i = 11;
// while(i <= 10){
//     console.log(i);
//     i++;
// }

// 11 -> 11<=10 (false) -> terminate loop


// do while

// initialization
// logic
// increment/decrement
// condition

// let j = 11;
// do{
//     console.log(j);
//     j++;
// }while(j <= 10);

// 11 -> 11 -> 11+1  =12 -> 12<=10 (false) -> terminate loop





// BreaK AND Continue Statement

// for(let i= 0; i< 10; i++){
//     if(i == 5){
//         continue;
//     }

//     console.log(i);
// }


let arr  = ["india", "China","Japan", "US", "UK", "Japan", "Russia"];
for(let i = 0; i < arr.length; i++){
    if(arr[i] == "Japan"){
        break;
    }
    console.log(arr[i]);
}













