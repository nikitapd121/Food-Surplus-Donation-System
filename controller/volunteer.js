exports.dashboard=(req,res)=>{
    res.render('volunteer/dashboard',{
        pageTitle:"Volunteer Dashboard",
        user:null,
        userRole:'volunteer'
    });
}
exports.tasks=(req,res)=>{
    res.render('volunteer/tasks',{
        pageTitle:"Tasks",
        user:null,
        userRole:'volunteer'
    });
}
