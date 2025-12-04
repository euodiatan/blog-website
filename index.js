import express from "express";
import bodyParser from "body-parser";
import jQuery  from "jquery";

const app = express();
const port = 3000;
var entryList = [];
var date = "";
var time = "";
var postCount = 1;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/",(req,res)=>{
    res.render("index.ejs", { entryList });
});

app.get("/create",(req,res)=>{
    const currentDate = new Date();
    const dateOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    const timeOptions = { hour: 'numeric', minute: 'numeric'};
    date = currentDate.toLocaleDateString('en-US', dateOptions);
    time = currentDate.toLocaleTimeString('en-US', timeOptions);
    res.render("create.ejs",{date:date, time:time});
});

app.post("/submit",(req,res)=>{
    let entry = req.body;
    entry['date'] = date;
    entry['time'] = time;
    entry['postCount'] = postCount;
    postCount++;
    entry['isEdit'] = 0;
    if (entry.editPostCount) {
        entryList = entryList.filter(e => e.postCount !== Number(entry.editPostCount));
    }
    entryList.unshift(entry);
    res.render("index.ejs", { entryList })
});

app.post("/edit",(req,res)=> {
    const edit = JSON.parse(req.body.entry);
    edit['isEdit'] = 1;
    const currentDate = new Date();
    const dateOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    const timeOptions = { hour: 'numeric', minute: 'numeric'};
    date = currentDate.toLocaleDateString('en-US', dateOptions);
    time = currentDate.toLocaleTimeString('en-US', timeOptions);
    res.render("create.ejs", {edit, date, time});
});

app.post("/delete",(req,res)=>{
    const entry = JSON.parse(req.body.entry);
    const postCount = entry.postCount;
    entryList = entryList.filter(e => e.postCount !== postCount);
    res.render("index.ejs", { entryList });

});

app.listen(port,()=>{
    console.log(`Server running on port ${port}.`)
});

