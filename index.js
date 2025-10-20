const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

//to host on same domain if not using cors
// app.get("/", function(req,res){
//     res.sendFile(__dirname + "/public/index.html");
// })

app.post("/sum", function(req, res){
    const a = parseInt(req.body.a);
    const b = parseInt(req.body.b);

    res.json({
        answer: a + b
    })
})

app.listen(3000);


//steps to create a node project
// npm init -y
// npm install express
//create index.js file 

// use this cmd to get rid of port in used error 
//kill -9 $(lsof -ti:3000) || true
//node index.js

//cors
//npm install cors