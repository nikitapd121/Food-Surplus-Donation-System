const User = require("../models/user");
const bcrypt = require("bcryptjs");

exports.login=(req,res)=>{
    res.render('auth/login',{
        pageTitle:"Login",
        user:null,
        userRole: null
    });
}
exports.register=(req,res)=>{
    res.render('auth/register',{
        pageTitle:"Register",
        user:null,
        userRole: null
    });
}
exports.registerUSer=async(req,res)=>{
    try{
        const {name,email,phone,address,role,password}=req.body;
        const exists=await User.findOne({email});
        if(exists) return res.send('User already exists with this email');

        const hashed=await bcrypt.hash(password,10);

        await User.create({
            name,
            email,
            phone,
            address,
            role,
            password:hashed
        });
        res.redirect('/auth/login');
    }
    catch(err){
        console.error(err);
        res.status(500).send('Server Error');
    }
}
exports.loginUser=async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user=await User.findOne({email});
        if(!user) return res.send("Invalid email or password");

        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch) return res.send("Invalid email or password");
        
        if (user.role === "donor") return res.redirect("/donor/dashboard");
        if (user.role === "ngo") return res.redirect("/ngo/dashboard");
        if (user.role === "volunteer") return res.redirect("/volunteer/dashboard");
        if (user.role === "admin") return res.redirect("/admin/dashboard");

        res.redirect('/');
    }
    catch(err){
        console.error(err);
        res.status(500).send('Server Error');
    }
}
