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
