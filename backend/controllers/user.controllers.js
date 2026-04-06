import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

//Register User
export const registerUser = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;
    if (!phone || !/^\d{10}$/.test(phone)) {
      return res.status(400).json({
        msg: "Phone number must be exactly 10 digits"
      });
    }
    if (!password || !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password)) {
      return res.status(400).json({
        msg: "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character"
      });
    }
    const userExists = await User.findOne({ $or: [{ email }, { phone }] });
    if (userExists) {
      return res.status(400).json({
        msg: "User already exists with this email id or phone number"
      });
    }

    const hashedPassword = await bcrypt.hash(password,10);
    await User.create({
        name,
        email,
        phone,
        password:hashedPassword
    });
    res.status(201).json({
        msg:"User registered successfully"
    })
  } catch (error) {
    res.status(500).json({
        error : error.message
    });
  }
};

// Login User
export const loginUser = async (req,res) => {
    try {
        const {email,phone,password} = req.body;

        if(!email && !phone){
            return res.status(400).json({
                msg:"Provide email or phone"
            });
        }

        const user = await User.findOne({ 
        $or: [{email},{phone}]
      });
    if(!user){
        return res.status(400).json({msg:"User not found"});
    }
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
      return res.status(400).json({msg:"Incorrect Password"})
    }
    const token = jwt.sign(
      {id:user._id},
      process.env.JWT_SECRET,
      {expiresIn:"7d"}
    );

    res.json({token});

    } catch (error) {
        res.status(400).json({error: error.message});
    }
}
