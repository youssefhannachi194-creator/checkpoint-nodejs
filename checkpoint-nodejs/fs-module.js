//require fs module

const fs = require("fs")

//fs.writeFile("Welcome.txt", "Hello Node", (error) => {
//    error ? console.log(error)
//    : console.log("file created successfully")
//} );

//read file sync 

// step 1 
//console.log("Starting...")

//step 2 
//const data = fs.readFileSync("Welcome.txt")
//console.log(data.toString())

//step 3
//console.log("Finished...")

//read file async 

// step 1 
console.log("Starting...")

//step 2 
fs.readFile("Welcome.txt", (error, data) => {
    error ? console.log(error)
    :console.log(data.toString())
})

//step 3
console.log("Finished...")

