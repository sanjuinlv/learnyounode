//Solution 1: Using array slice to get arguments from command line
// The first two vakue in array are node and the file name, so we slice them off
// const args = process.argv.slice(2);
// //sum the args
// const sum = args.reduce((acc, curr) => acc + Number(curr), 0);
// console.log(sum);    

//Approach 2: Using a for loop to iterate through the arguments
const args = process.argv;
let sum = 0;
for (let i = 2; i < args.length; i++) {
    sum += Number(args[i]);
}
console.log(sum);    