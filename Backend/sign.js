const express = require('express');
const router = express.Router();
const {info} = require('./db.js');

router.post("/signup",async function(req,res){
    const {name,password} = req.body;
    try{
        const exist = await info.findOne({username:name});
        if(exist){
            return res.status(401).json({msg:"user already exist"})
        }
        const newUser= new info({
            username:name,
            password:password
        })
        await newUser.save();
        return res.status(200).json({msg:"info added"})
    }
    catch(err){
        res.status(411).json({msg:"something went wrong"+err})
    }
})

router.post("/signin",async function(req,res){
    const {name,password} = req.body;
    try{
        const exist = await info.findOne({username:name,password:password});
        if(!exist){
            return res.status(411).json({msg:"user not found"});
        }
        return res.status(200).json({msg:"Login successfull"})
    }
    catch(err){
        return res.status(500).json({msg:"wrong"+err})
    }
})
module.exports={router};