// const data=require("chalk")
// console.log(data.green("hello"))
// console.log(data.red("node"))

const data=require("fs")
data.writeFileSync("eg.txt","hello node js")
const readData =data.readFileSync("eg.txt","utf-8")
console.log(readData)
data.appendFileSync("eg.txt"," practice makes a man perfect")