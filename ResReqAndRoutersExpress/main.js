const express = require('express')
const blog =require('./routes/blog')
const shop =require('./routes/shop')

const app = express()
const port = 3000

app.use(express.static("public"))
app.use('/blog',blog)
app.use('/shop',shop)

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.post('/about', (req, res) => {
  res.send('Hello my friend!')
})


app.post('/ab', (req, res) => {
    console.log("testing post")
    res.send('Hello world post!')
})
app.put('/',(req,res)=>{
    console.log("testing put")
    res.send('hello world put!')
})
app.get("/index",(req,res)=>{
  console.log("hey its index")
  res.sendFile('templates/index.html',{root:__dirname})
})
app.get("/api",(req,res)=>{
  res.json({a:1,b:3,c:6,name:["harry:1","json"]})
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})