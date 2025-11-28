const express = require( 'express' )
const app = express()
const port = process.env.port || 3000
const bodyParser = require('body-parser');

app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header('Access-Control-Allow-Methods', 'PUT, GET, POST, DELETE, OPTIONS');
    res.header("Access-Control-Allow-Headers", "X-Requested-With");
    next();
});

var cors = require('cors');

app.use(cors());

app.use(express.json());

app.get('/',(req,res)=> {
    const { spawn } = require('child_process');

    //const childPython = spawn('python',['--version']);
    const childPython = spawn('python',['JsonToCsv.py']);
    //obj = {Channel:"Arthur"};
    //const childPython = spawn('python',['JsonToCsv.py',JSON.stringify(obj)]); //usar para getCausa

    childPython.stdout.on('data',(data) =>{
        console.log(`stdout: ${data}`);
        res.type('text/plain')
        var fs = require("fs");

        console.log("chamou get");

        var jsonData = fs.readFileSync("./abertas.json", "utf8");

        //var returnArr = [];
        //returnArr.push("teste get");

        res.json(jsonData); 
    })

    childPython.stderr.on('data',(data) =>{
        //console.log(`stderr: ${data}`);
    });
})

app.get('/abertas',(req,res)=> {

    let csvToJson = require('convert-csv-to-json');

    let fileInputName = './Abertas.csv'; 
    let fileOutputName = './Abertas.json';

    csvToJson.generateJsonFileFromCsv(fileInputName,fileOutputName);

    //res.type('text/plain')
    var fs = require("fs");

    console.log("chamou abertas");

    var jsonData = fs.readFileSync("./Abertas.json", "utf8");

    res.json(jsonData); 
})


app.post('/',(req,res)=> {
    res.type('text/plain')
    
    console.log("chamou Post");
    console.log(req.body);
    
    
    const returnArr = [];
    
    returnArr.push(req.body.equipment);
    returnArr.push(req.body.component);
    
    res.json(returnArr); 
})

app.post('/chat',(req,res)=> {
    res.type('text/plain')
    
    console.log("chamou Post cHAT  ");
    
    const returnArr = [];

    const seExistirCausa = [];

    var ePrim = true;
    
    //returnArr.push(req.body.component);
//----
    const fs = require("fs");
    const { parse } = require("csv-parse");

    if(req.body.processo == "Maquina 1")
    {
        fs.createReadStream("Arvores/Maquina1.csv")
        .pipe(parse({ delimiter: ",", from_line: 1 }))
        .on("data", function (row) {
            //console.log(row);
            console.log(row[1].toUpperCase());
            if(row[1].toUpperCase() == req.body.processo)
            {
                if(row[2].toUpperCase() == req.body.component)
                    if(req.body.ultimaMensagemUsuario == req.body.component && returnArr.length < 2){
                        for(var i = 3;i<row.length;i++)
                            if(row[i] != "-" && row[i] != req.body.ultimaMensagemUsuario)
                            {
                                returnArr.push(row[i].toUpperCase());
                            }
                        
                    }else if(row[3].toUpperCase() == req.body.ultimaMensagemUsuario){
                        returnArr.length = 0;
                        for(var i = 4;i<row.length;i++)
                            if(row[i] != "-" && row[i] != req.body.ultimaMensagemUsuario)
                                returnArr.push(row[i].toUpperCase());
                        
                    }
            }       
        })
        .on("end", function () {
            console.log("finished");
            if(returnArr.length < 1){
                returnArr.push("Sim");
                returnArr.push("Nao");
                res.send(returnArr); 
            }else if(seExistirCausa.length > 0){
                res.send(seExistirCausa); 
            }else{
                res.send(returnArr);
            }
                
        })
        .on("error", function (error) {
            console.log(error.message);
        });

    }else if(req.body.processo == "Maquina 2")
    {
        fs.createReadStream("Arvores/Maquina2.csv")
        .pipe(parse({ delimiter: ",", from_line: 1 }))
        .on("data", function (row) {
            //console.log(row);
            //console.log(row[1].toUpperCase());
            if(row[1].toUpperCase() == req.body.processo)
            {
                if(row[2].toUpperCase() == req.body.component)
                    if(req.body.ultimaMensagemUsuario == req.body.component && returnArr.length < 2){
                        for(var i = 3;i<row.length;i++)
                            if(row[i] != "-" && row[i] != req.body.ultimaMensagemUsuario)
                            {
                                returnArr.push(row[i].toUpperCase());
                            }
                        
                    }else if(row[3].toUpperCase() == req.body.ultimaMensagemUsuario){
                        returnArr.length = 0;
                        for(var i = 4;i<row.length;i++)
                            if(row[i] != "-" && row[i] != req.body.ultimaMensagemUsuario)
                                returnArr.push(row[i].toUpperCase());
                        
                    }
            }       
        })
        .on("end", function () {
            console.log("finished");
            if(returnArr.length < 1){
                returnArr.push("Sim");
                returnArr.push("Nao");
                res.send(returnArr); 
            }else if(seExistirCausa.length > 0){
                res.send(seExistirCausa); 
            }else{
                res.send(returnArr);
            }
                
        })
        .on("error", function (error) {
            console.log(error.message);
        });
    }
})


app.get('/about',(req,res)=> {
    res.type('text/plain')
    res.send('Server expresso about')
})

app.get("/show_react",(req,res)=>{
    console.log("show_react called");
    res.send("hii react");
    });

app.use((req,res)=> {
    res.type('text/plain')
    res.status(404)
    res.send('404 not found')
})

app.listen(port, ()=> console.log(`server expresso is on port ${port} `))
