import express, { urlencoded } from 'express'

const app = express()

app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.use(function(req,res,next){
    console.log("This is a middleware and It is working")
    next();
})

app.use(function(req,res,next){
    console.log("Another middleware is here bro")
    next();
})

app.use((err,req,res,next)=>{
   console.log(err.stack);
   if(err){
    res.status(500).send("something went wrong")
   }
})

app.get('/',(req,res)=>{
    res.send("hello there");
})

app.listen(3000,()=>{
    console.log("server running in port:3000");
});