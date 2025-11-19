exports.dashboard=(req,res)=>{
    res.render('donor/dashboard',{
        pageTitle:"Admin Dashboard",
        user:null,
        userRole:'donor'
    });
}
exports.manageDonations=(req,res)=>{
    res.render('donor/manageDonations',{
        pageTitle:"Manage Donations",
        user:null,
        userRole:'donor'
    });
}
exports.addDonation=(req,res)=>{
    res.render('donor/addDonation',{
        pageTitle:"Add Donation",
        user:null,
        userRole:'donor'
    });
}