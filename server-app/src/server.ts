const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

// so we can fetch value
dotenv.config();

const port = process.env.PORT || 5001; 

const app = express();

app.get("/",(req,res)=>{
    res.send("Hello");
});


app.listen(port,()=>{
    console.log("server running on ",port);
})