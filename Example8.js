// factorial
const n = parseInt(Process.argv[2]); // take input from CMD
let fact = 1;
if (NaN(n) || n < 0) {
    console.log("enter a valid positive number");

} else {
    for (let i = 1; i <= n; i++) {
        fact *= i;
    }
    console.log(`factorial of ${n} is ${fact}`);

}