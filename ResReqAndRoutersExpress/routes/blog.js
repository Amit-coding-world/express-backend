const express= require('express')
const router= express.Router()

//define the home page route
router.get('/',(req,res)=>{
    res.send('Blog home Page')
})

//define the about route
router.get('/about',(req,res)=>{ //call http://localhost:3000/blog/about
    res.send('Blog about Page')
})

//define the blogpost with slug route
router.get('/blogpost/:slug',(req,res)=>{ //http://localhost:3000/blog/blogpost/amit
    res.send(`fetch the blogpost for ${req.params.slug}`)
})

module.exports=router


