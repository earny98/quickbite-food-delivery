import User from "../models/user.model.js"
import bcrypt from bcrypt
import genToken from "../utils/token.js"

export const signUp = async (req, res) => {
    try {
        const {fullName,email,password,mobile,role} = req.body
        const user =await User.findOne({email})
        // checking that email is already present or not
        if(user) {
            return res.status(400).json({message: "User Already exist."})
        }
        if(password.length < 6) {
            return res.status(400).json({message: "Password must be at least 6 characters."})
        }
          if(mobile.length < 10) {
            return res.status(400).json({message: "Mobile number must be at least 10 digits."})
        }
        // password hash

        const hashedPassword = await bcrypt.hash(password,10)
        user = await User.create({
            fullName,
            email,
            role,
            mobile,
            password: hashedPassword
        })
         
        const token = await genToken(user._id)
        res.cookie("token",token,{
            secure: false,       //http for local host so that why false while in production it will be true because there will be https
            sameSite: "strict",  //if secure is false the this will be strict
            maxAge: 7*24*60*60*1000,   // when will cookie expire => 7 days
            httpOnly: true
        })

        return res.status(201).json(user)

    } catch (error) {
        return res.status(500).json(`sign up error ${error}`)
        
    }
}


export const signIn = async (req, res) => {
    try {
        const {email,password} = req.body
        const user =await User.findOne({email})
        if(!user) {
            return res.status(400).json({message: "User does not exist."})
        }

       const isMatch = await bcrypt.compare(password,user.password)

       if(!isMatch) {
        return res.status(400).json({message:"Incorrect Password"})
       }
         
        const token = await genToken(user._id)
        res.cookie("token",token,{
            secure: false,
            sameSite: "strict",  
            maxAge: 7*24*60*60*1000,   
            httpOnly: true
        })

        return res.status(200).json(user)

    } catch (error) {
        return res.status(500).json(`signIn error ${error}`)
        
    }
}

export const signOut = async (req, res) => {
    try {
        res.clearCookie("token")
        return res.status(200).json({message:"log out successfully"})
    } catch (error) {
        return res.status(500).json(`sign out error ${error}`)
    }
}