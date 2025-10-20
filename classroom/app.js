const express = require("express");
const app= express();
const session = require("express-session");
// const cookieParser = require("cookie-parser");
const flash = require("connect-flash");
const path =require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


// app.use(cookieParser("secretcode"));

// app.get("/greet", (req, res)=>{
//     let {name} = req.cookies;
//     console.dir(req.cookies);
//     res.send(`Hi, ${name}`);
// })

// app.get("/addcookie", (req, res)=>{
//    res.cookie("age", "21"); 
//    res.cookie("class", "CSEA");
//    res.send("sent cookies"); 
// })

// app.get("/signedcookie", (req, res)=>{
//     res.cookie("made-in", "india", {signed: true});
//     res.send("cookie sent");
// })

// app.get("/verify", (req, res)=>{
//     console.log(req.signedCookies);
//     res.send("verification route");
// })




// const users = require("./routes/user")
// const posts = require("./routes/post")


// app.use("/users", users);
// app.use("/posts", posts);

const sessionOptions = 

    {
        secret: "mysecretcode",
        resave: false, 
        saveUninitialized: true
    }

app.use(session(sessionOptions));
app.use(flash());
app.use((req, res, next)=>{
    res.locals.successMsg = req.flash("success");
    res.locals.errorMsg = req.flash("error");
    next();
})


// app.get("/reqcount", (req, res)=>{
//     if(req.session.count){
//         req.session.count++;
//     }else{
//         req.session.count=1;
//     }

//     res.send(`you sent  a request ${req.session.count} times`);
// })

app.get("/register", (req, res)=>{
    let {name="anonymous"} = req.query;
    req.session.name = name;
    if(req.session.name=== "anonymous"){
        req.flash("error", "user not registered")
    }else{
        req.flash("success", "user registered successfully")
    }
    
    res.redirect("/hello");
})

app.get("/hello", (req, res)=>{
    console.log(req.session.cookie);
    res.render("page.ejs", {name: req.session.name});
});



app.listen(3000, ()=>{
    console.log("listening on 3000");
})