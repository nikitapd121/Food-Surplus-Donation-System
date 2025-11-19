exports.dashboard=(req,res)=>{
    res.render('ngo/dashboard',{
        pageTitle:"Admin Dashboard",
        user:null,
        userRole:'ngo'
    });
}
exports.browseDonations=(req,res)=>{
    res.render('ngo/browseDonations',{
        pageTitle:"Browse Donations",
        user:null,
        userRole:'ngo'
    });
}
exports.myRequests=(req,res)=>{
    res.render('ngo/myRequests',{
        pageTitle:"My Requests",
        user:null,
        userRole:'ngo'
    });
}
