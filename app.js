const express=require('express');
const expressLayouts=require('express-ejs-layouts');
const path=require('path');
require("dotenv").config();
const session=require("express-session")
const app=express();

app.set('view engine', 'ejs');
app.set('views',path.join(__dirname,'views'));

app.use(expressLayouts);
app.set('layout','layout');
app.set("layout extractScripts",true);
app.set("layout extractStyles",true);

app.use(express.static(path.join(__dirname,'public')));

app.use(express.urlencoded({ extended:true}));
app.use(express.json());

const connectDB = require("./config/db");
connectDB();

app.use(session({
    secret: "yourSecretKey",
    resave: false,
    saveUninitialized: true
}));

app.use('/',require('./routes/layout'));
app.use('/auth',require('./routes/auth'));
app.use((req, res, next) => {
    res.locals.userRole = req.session.userRole || null;
    res.locals.user = req.session.user || null;
    next();
});
app.use('/admin',require('./routes/admin'));
app.use('/donor',require('./routes/donor'));
app.use('/ngo',require('./routes/ngo'));
app.use('/volunteer',require('./routes/volunteer'));

const PORT=process.env.PORT||3000;
app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});