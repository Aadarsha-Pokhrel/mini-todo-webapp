import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.set('view engine', 'ejs');

app.get('/', function(req, res){
    fs.readdir(`views/files`, function(err, files){
        if (err) {
            return res.render('index', { files: [] });
        }

        res.render('index', { files });
    });
});


app.post('/create',function(req,res){
    console.log(req.body.details)
    fs.writeFile(`views/files/${req.body.title.split(' ').join('')}.txt`,req.body.details,function(err){
        if(err){
            res.send("unable to create file")
        }
        res.redirect('/');
    });
});

app.get('/goHome', function(req, res){
   res.redirect('/');
});

app.get('/files/:filename', function(req, res){

   fs.readFile(`views/files/${req.params.filename}`,"utf-8",function(err,data){
     res.render("show",{filename:req.params.filename,data})
    // res.send(data);
   })

});


app.get('/edit/:fileName',function(req,res){
    res.render("change",{fileName:req.params.fileName});
});

app.post('/changeName/:nameBefore',function(req,res){
    fs.rename(`views/files/${req.params.nameBefore}`,`views/files/${(req.body.newName).split(' ').join('')}.txt`,(err)=>{
    if(err){
        console.log("some error occurred");
        res.status(500).send("Error occurred");
    }else{
         res.redirect('/');
    }
})
   
})


app.listen(3000, () => {
    console.log('App running on port 3000');
});
