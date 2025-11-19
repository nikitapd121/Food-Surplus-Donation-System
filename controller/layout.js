exports.layout=(req,res)=>{
    res.render('index',{
        pageTitle:"Home",
        user:null,
        userRole: null
    });
}
