// let today = new Date();
// console.log("Date:", today);

//let students = ["Tejith", "jack", "dave", "kim"];
// students.push("mike"); // at end
// students.unshift("deepak"); // at start
// students.splice(2, 1, "kiran"); // at position
// students.pop();
// console.log(students);

// for (let student in students) {
//     console.log(students[student]);

// }
// let rollno = 21
// while (rollno <= 23) {
//     console.log("roll no: " + rollno);
//     rollno++;
// }
// let floor = 1;
// do {
//     console.log("floor: " + floor);
//     floor++;

// } while (floor <= 3);
// console.log(Math.round(4.4));
// console.log("Round 4.7:", Math.round(4.7));    // 5
// console.log("Round 4.3:", Math.round(4.3));    // 4
// console.log("Ceil 4.1:", Math.ceil(4.1));      // 5
// console.log("Floor 4.9:", Math.floor(4.9));    // 4
// console.log("Truncate 4.9:", Math.trunc(4.9)); // 4
// console.log("Absolute of -25:", Math.abs(-25)); // 25
// console.log("2^3:", Math.pow(2, 3));           // 8
// console.log("Square root of 49:", Math.sqrt(49)); // 7
let studentMap = new Map();
studentMap.set("101", { name: "TEJITH", dept: "CSE" });
studentMap.set("102", { name: "deepak", dept: "ECE" });
studentMap.set("103", { name: "varun", dept: "EEE" });
console.log(studentMap.get("101"));
