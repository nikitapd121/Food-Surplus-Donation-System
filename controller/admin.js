exports.dashboard=(req,res)=>{
    res.render('admin/dashboard',{
        pageTitle:"Admin Dashboard",
        user:null,
        userRole: 'admin'
    });
}
exports.manageRequests=(req,res)=>{
    res.render('admin/manageRequests',{
        pageTitle:"Manage Requests",
        user:null,
        userRole: 'admin'
    });
}
exports.manageUsers=(req,res)=>{
    res.render('admin/manageUsers',{
        pageTitle:"Manage User",
        user:null,
        userRole: 'admin'
    });
}
exports.reports=(req,res)=>{
    res.render('admin/reports',{
        pageTitle:"Reports",
        user:null,
        userRole: 'admin'
    });
}
