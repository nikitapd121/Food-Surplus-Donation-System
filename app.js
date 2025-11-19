const express=require('express');
const expressLayouts=require('express-ejs-layouts');
const path=require('path');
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

app.use('/',require('./routes/layout'));
app.use('/auth',require('./routes/auth'));
app.use('/admin',require('./routes/admin'));
app.use('/donor',require('./routes/donor'));
app.use('/ngo',require('./routes/ngo'));
app.use('/volunteer',require('./routes/volunteer'));

const PORT=process.env.PORT||3000;
app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});