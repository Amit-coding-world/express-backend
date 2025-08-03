const express= require('express')
const router= express.Router()

//define the home page route
router.get('/',(req,res)=>{
    res.send('shop home Page')
})

//define the about route
router.get('/about',(req,res)=>{ //call http://localhost:3000/shop/about
    res.send('shop about Page')
})

//define the shoppost with slug route
router.get('/shoppost/:slug',(req,res)=>{ //http://localhost:3000/shop/shoppost/amit
    res.send(`fetch the shoppost for ${req.params.slug}`)
})

module.exports=router