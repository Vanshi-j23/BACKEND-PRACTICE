const express=require("express");
const app=express();
console.dir(app);


let port=3000;





app.listen(port,()=>{
    console.log(`App is listening on port ${port}`);
});


// app.use((req,res)=>{
//     console.log("request received");
//     res.send({
//         fruit:"apple",
//         color:"red"
//     });
// });

app.get("/",(req,res)=>{
    res.send("Hello i am root");
});

// app.get("/:username",(req,res)=>{
//     let {username}=req.params;
//     res.send(`Hi i am ${username}`);
// });

// app.get("/apple",(req,res)=>{
//     res.send("You contacted the apple path");
// });

// app.get("/orange",(req,res)=>{
//     res.send("You contacted the orange path");
// });


// app.get("*",(req,res)=>{
//     res.send("Path not found");
// });
app.get("/search",(req,res)=>{
    // console.log(req.query);
    let {q}=req.query;
    if(!q){
        res.send(`<h1>Nothing searched</h1>`);
    }

    res.send(`search results for query ${q}`);
})






























