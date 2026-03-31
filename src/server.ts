import express = require("express");

const app = express();

const PORT: number = 5656; //explicitly define the type

app.get("/ping", (req,res)=>{
    res.send("This is a PONG..!!")
})

app.listen(PORT, ()=> {
    console.log(`Server is started on: http://loacalhost:${PORT}`);
})