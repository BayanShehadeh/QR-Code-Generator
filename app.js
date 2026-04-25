const express =require('express');
const QRCode = require('qrcode') ;
const path =require('path');

const app= express();

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname ,"views"));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/qrcode',(req,res)=>{
    //res.send("Test Route")
    //res.render('form.ejs', (req,res)=>{
        res.render('form');
    });



app.post('/qrcode' , (req,res)=>{
    const url=req.body.url;
    QRCode.toDataURL(url,(err,QRUrl)=>{
        if(err) res.send("Something went wrong");
        res.render('qr.ejs',{QRUrl});
    })
})

app.listen(5000,()=>{
    console.log('Server is listening on port 5000')
})