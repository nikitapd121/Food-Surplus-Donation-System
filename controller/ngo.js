const user=require('../models/user');

exports.dashboard=(req,res)=>{
    res.render('ngo/dashboard',{
        pageTitle:"Admin Dashboard",
        user:req.user,
        userRole:'ngo'
    });
}
exports.browseDonations=(req,res)=>{
    res.render('ngo/browseDonations',{
        pageTitle:"Browse Donations",
        user:req.user,
        userRole:'ngo'
    });
}
exports.myRequests=(req,res)=>{
    res.render('ngo/myRequests',{
        pageTitle:"My Requests",
        user:req.user,
        userRole:'ngo'
    });
}
