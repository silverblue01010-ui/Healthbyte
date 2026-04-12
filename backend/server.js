const express=require('express')
const app=express()



app.get('/',(req,resp)=>{
    resp.send("server is running")
})

app.listen(3000,(err)=>{
    console.log("server is started");
    
})