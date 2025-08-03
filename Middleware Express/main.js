const express = require('express')
const app = express()
const port = 3000
const fs=require("fs")

// app.use(express.static("public"))//we call it directly http://localhost:3000/amit.txt


//Middleware 1-logger for our application

app.use((req,res,next)=>{
  console.log('m1')
  //res.send("rajkumar")// if we here used res.send then middleware stop and give an error
  next()
})

//Middleware 2

app.use((req,res,next)=>{
  console.log(req.header)
  req.amit="i am amit";
  fs.appendFileSync("logs.txt",`${Date.now()} is a ${req.method}\n`)
  console.log(`${Date.now()} is a ${req.method}`)
  next()
})

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
  res.send('about the World!'+req.amit)
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
