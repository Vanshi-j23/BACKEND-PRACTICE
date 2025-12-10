// const { faker } = require('@faker-js/faker');
// const mysql= require('mysql2');
// const express=require('express');
// const app=express();
// const path=require("path");

// app.set("view engine","ejs");
// app.set("views",path.join(__dirname,"views"));




// const connection=mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     database: 'delta_app',
//     password: '12345'
// });



// let getRandomUser = () => {
//   return [
//     faker.string.uuid(),
//     faker.internet.username(),
//     faker.internet.email(),
//     faker.internet.password()
// ];
// };



// // let q=`INSERT INTO user (id,username,email,password) VALUES ?`;
// // let users=[["123b","b_username","123b@gmail.com","ababc"],["123c","123c_username","acb@gmail.com","abc"]];


// // let data=[];
// // for(let i=0;i<100;i++){
// //     data.push(getRandomUser());
// // }


// // try{
// //     connection.query(q,[data],(err,result)=>{
// //         if(err) throw err;
// //         console.log(result);

// //     });

// // }catch(err){
// //     console.log(err);
// // }
// // connection.end()






//   console.log(getRandomUser());

// app.get("/",(req,res)=>{
//     let q=`SELECT count(*) FROM user`
//     try{
//         connection.query(q,(err,result)=>{
//             if(err) throw err;
//             console.log(result[0]["count(*)"]);
//             res.render('home',{count:result[0]["count(*)"]});

//         });

//     }catch(err){
//         console.log(err);
//         res.send("Some error in DB");
//     }
        
       
// });

// app.listen("8080",()=>{
//     console.log("server started on port 8080");
// })

const { faker } = require('@faker-js/faker');
const mysql = require("mysql2");
const express = require("express");
const path = require("path");
const app = express();
const methodOverride=require("method-override");
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const fs = require("fs");
const viewsPath = path.join(__dirname, "views");
console.log("Views directory set to:", viewsPath);

try {
    const files = fs.readdirSync(viewsPath);
    console.log("Files inside views folder:", files);
} catch (err) {
    console.error("Could not read views folder:", err);
}


app.use(express.static(path.join(__dirname,"public/css")));
app.use(express.static(path.join(__dirname,"public/js")));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));

const connection=mysql.createConnection({
    host:'localhost',
    user:'root',
    database:'delta_app',
    password:'12345'
});

let getRandomUser=()=>{
    return[
        faker.datatype.uuid(),
        faker.internet.userName(),
        faker.internet.email(),
        faker.internet.password(),

    ];
};


app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});




app.get("/",(req,res)=>{
    let q=`SELECT count(*) FROM user`;


    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            let count=result[0]["count(*)"];
            res.render("home.ejs",{count});
        })
    }catch(err){
        console.log(err);
        res.send("Some error in DB");
    }
})

app.get("/user",(req,res)=>{
    let q=`SELECT * FROM user`;
try{
    connection.query(q,(err,users)=>{
        if(err) throw err;
        // res.send(result);
        res.render("showusers.ejs",{users});
    });
}catch(err){
    console.log(err);
    res.send("Some error in DB");
}
});


//ADD Route
app.get("/user/new",(req,res)=>{
    res.render("add.ejs");
});


app.post("/user/new", (req, res) => {
  console.log("POST /user/new body:", req.body); // debug

  // destructure safely
  let enteredID = req.body.id;
  let EnteredUsername = req.body.username;
  let enteredEmail = req.body.email;
  let formPass = req.body.password;

  if (!enteredID || !EnteredUsername || !enteredEmail || !formPass) {
    return res.status(400).send("Please provide all fields (id, username, email, password).");
  }

  let q = `INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?)`;

  connection.query(q, [enteredID, EnteredUsername, enteredEmail, formPass], (err, result) => {
    if (err) {
      console.error("DB insert error:", err); // don't throw — log and respond
      // Handle duplicate id specifically (MySQL ER_DUP_ENTRY)
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).send("A user with that ID or unique field already exists.");
      }
      return res.status(500).send("Database error while inserting user.");
    }
    // success
    return res.redirect("/user");
  });
});



//ADD USER
// app.post("/user",(req,res)=>{
//     //res.send("Added");
//     let data=[getRandomUser()];
//     let q=`INSERT INTO user (id,username,email,password) VALUES ?`;

//     try{    
//         connection.query(q,[data],(err,result)=>{
//             if(err) throw err;
//             res.redirect("/user");
//         }
//         );
//     }catch(err){
//         console.log(err);
//         res.send("Some error in DB");
//     }
// });

//EDIT Route
app.get("/user/:id/edit",(req,res)=>{
    let { id  }=req.params;
    let q=`SELECT * FROM user WHERE id='${id}'`;

    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            let user=result[0];
            res.render("edit.ejs",{ user });

        });
    }catch(err){
        console.log(err);
        res.send("Some error in DB");
    }
});



//UPDATE ROUTE
app.patch("/user/:id",(req,res)=>{
    //res.send("Updated");
    let { id  }=req.params;
    let {password:formPass,username:newUsername}=req.body;

    let q=`SELECT * FROM user WHERE id='${id}'`;

    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            let user=result[0];
            if(formPass!==user.password){
                res.send("Wrong Password");
            }else{
                let q2=`UPDATE user SET username='${newUsername}' WHERE id='${id}'`;
                connection.query(q2,(err,result)=>{
                    if(err) throw err;
                    res.redirect("/user");
                });
            }
           

        });
    }catch(err){
        console.log(err);
        res.send("Some error in DB");
    }
});

//DELETE ROUTE

app.get("/user/:id/delete", (req, res) => {
    let { id } = req.params;
    let q = `SELECT * FROM user WHERE id='${id}'`;

    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            let user = result[0];
            res.render("delete.ejs", { user });
        });
    } catch (err) {
        console.log(err);
        res.send("Some error in DB");
    }
});


//DELETE ROUTE

app.delete("/user/:id/delete",(req,res)=>{
    //res.send("Updated");
    let { id  }=req.params;
    let {password:formPass}=req.body;

    let q=`SELECT * FROM user WHERE id='${id}'`;

    try{
        connection.query(q,(err,result)=>{
            if(err) throw err;
            let user=result[0];
            if(formPass!==user.password){
                res.send("Wrong Password");
            }else{
                let q2=`DELETE FROM user WHERE id='${id}'`;
                connection.query(q2,(err,result)=>{
                    if(err) throw err;
                    res.redirect("/user");
                });
            }
           

        });
    }catch(err){
        console.log(err);
        res.send("Some error in DB");
    }
});




console.log("Views directory set to:", path.join(__dirname, "views"));


app.listen(8080, () => {
    console.log("Server started on port 8080");
});








