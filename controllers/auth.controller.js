const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

//user Register API
//PoST-Method

const registerAPI = async(req,res) => {
    const { name, email, password, role } = req.body;

  try {
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const emailCheck = await userModel.findOne({ email });

    if (emailCheck) {
      return res.status(400).json({ message: "User account already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new userModel({
      name,
      email,
      password: hashedPassword,
      role
    });

    await newUser.save();

    res.status(201).json({ message: "User Account Created Successfully" });

  } catch (err) {
    res.status(500).json({ message: "Registration Failed", error: err.message });
  }
};

//Login API
//Post

const loginAPI = async(req,res) => {
    const {email,password} = req.body;

    const user = await userModel.findOne({email});
    if(!user){
        return res.status(400).json({message:"user account not found"});
    }

    const passwordMatch = await bcrypt.compare(password,user.password);
    if(!passwordMatch){
        return res.status(401).json({message:"password is invalid"});
    }

    //JWT generation
    const token = jwt.sign(
        {userId:user._id,name:user.name,email:user.email,role:user.role},
        process.env.JWT_SECRET,
        {expiresIn:"1d"}
    )
    res.status(200).json({message:"Login Successful",token:token,role:user.role});
}

module.exports = { registerAPI,loginAPI };