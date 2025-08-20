import express from "express"

const app = express()

const PORT = 5000

app.get("/", (req,res) => {
    res.send("Hello World");
});

app.get("/register", (req,res) => {
    res.send("This is a register Page");
});

app.get("/global", (req,res) => {
    res.send("This is global Page");
});


// In simple app.get has 2 params
//  Method ==> HTTP Methods GET,POST,PUT,DELETE
// 1. Route ==> "/"
// 2. (req,res)=>{} arrow function

app.listen(PORT, () => {
    console.log("Server is Running");
});