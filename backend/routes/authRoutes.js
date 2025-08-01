const express =require('express');
const router = express.Router(); 
const bcrypt = require('bcrypt');
const QuizModel =require('../config/db');

router.post('/login' ,async (req,res) => {
    console.log("Login route hit");
    try{
        const {email,password} =req.body;
        console.log("Received login:" ,req.body);
        const user =await QuizModel.findOne({email:email.trim().toLowerCase()});
        console.log("User from DB:",user);
        
        if(!user){
            return res.status(401) .json({message:"User not found"});
        }
        const isMatch =await bcrypt.compare(password,user.password);
        console.log("Password match:",isMatch);

        if(!isMatch){
            return res.status(401) .json({message:"Incorrect password"});
        }
      req.session.userId=user._id; 
      req.session.user = { email: user.email };
      req.session.isAuthenticated = true;
     
     req.session.save(err => {
     if (err) {
     console.error("Session save error:", err);
     return res.status(500).json({ message: "Session error" });
    }
    res.status(200).json({ message: "Login successful", data: user });
});
    }catch(error) {
        console.error("Login err:" ,err);
        res.status(500).json({message:"Internal server error"});
    }

});


router.post('/register',async (req,res) =>{
       try{
        const{email,password } =req.body;
        const existingUser =await QuizModel.findOne({email:email.trim().toLowerCase()});
        if(existingUser){
          return res.status(409).json({message:"Email already registered"});
        }
        
        const hashedPassword =await bcrypt.hash(password ,10);
        const newUser =await QuizModel.create({
          email:email.trim().toLowerCase(),
          password:hashedPassword
        });
        res.status(200).json({message:"Register successful",data:newUser});
       }catch(error){
        res.status(400).json({ message: "Registration failed", error });
       }
});

router.post("/logout", (req, res) => {
  console.log("Logout route hit on server");
   req.session.destroy(err => {
    if (err) {
      console.error("Error :",err)
      return res.status(500).json({ message: "Logout failed" });
    }
    res.clearCookie("connect.sid",{
      secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        sameSite: 'lax',
        path: '/'
    });
    console.log("session destroyed and cookie cleared")
    res.status(200).json({ message: "Logout successfully" });
});
});


router.get("/check-auth" ,(req,res) => {
    if(req.session?.isAuthenticated){
      res.status(200).json({isAuthenticated :true });
    }else{
      res.status(200).json({isAuthenticated:false});
    }
});
module.exports = router;