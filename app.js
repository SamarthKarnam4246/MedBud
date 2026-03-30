const express=require("express");
const app=express()

let port=8080;
app.set("view engine","ejs");


app.get("/",(req,res)=>{
    res.render('home.ejs')
})
app.get("/chatBot",(req,res)=>{
    res.render('Chatbot.ejs');
})
app.get("/socialMedia",(req,res)=>{
    res.render('socialmedia.ejs');
})
app.get("/aboutUs",(req,res)=>{
    res.render('aboutus.ejs');
})

app.get("/dietChart",(req,res)=>{
    res.render('diet.ejs');
})
app.get("/SOS",(req,res)=>{
    res.render('emergency_health_dashboard.ejs');
})

app.listen(port,()=>{
    console.log("Listening for requests on 8080");
})