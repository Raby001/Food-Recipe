import User from "../models/user.model.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"


export const userSignUp = async(req, res) => {
    const {email, password} = req.body
    if(!email || !password){
        return res.status(404).json({message: "Email Can't be empty"})
    }
    let user = await User.findOne({email})
    if(user){
        return res.status(404).json({message: "User Email is Already exist"})
    }

    const hashPwd = await bcrypt.hash(password, 10)
    const newUser = await User.create({
        email, password: hashPwd
    })
    let token = jwt.sign({email, id:newUser._id}, process.env.SECRET_KEY)
    return res.status(200).json({token, user:newUser})


}

export const userLogIn = async(req, res) => {
    const {email, password} = req.body
    if(!email || !password){
        return res.status(404).json({message: "Email Can't be empty"})
    }
    let user = await User.findOne({email})
    if(user && await bcrypt.compare(password, user.password)){
        let token = jwt.sign({email, id:user._id}, process.env.SECRET_KEY)
        return res.status(200).json({token, user})
    }else{
        return res.status(400).json({error:"Invalid Credential"})
    }
}

export const getUser = async(req, res) => {
    const user = await User.findById(req.params.id)
    res.json({email:user.email})
}