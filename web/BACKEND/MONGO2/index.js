const express=require('express');
const app=express();
const mongoose=require("mongoose");
const path=require('path');
const Chat=require("./models/chat.js");
const methodOverride=require("method-override");

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride(function (req, res) {
  if (req.query && req.query._method) {
    return req.query._method;
  }
  if (req.body && typeof req.body === 'object' && '_method' in req.body) {
    var method = req.body._method;
    delete req.body._method;
    return method;
  }
}));



main()
.then(()=>{
    console.log("connection successful");
})
.catch(err=>console.log(err));

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

// let chat1=new Chat({
//     from:"Neha",
//     to:"Priya",
//     msg:"Send me your exam sheets",
//     created_at:new Date()
// })

// chat1.save().then((res)=>{
//     console.log(res);
// });

app.get("/chats",async(req,res)=>{
    let chats=await Chat.find();
    console.log(chats);
    res.render("index.ejs",{chats});

});
app.get("/chats/new",(req,res)=>{
    res.render("new.ejs");
});

// create route
app.post("/chats",(req,res)=>{
     let {from, to, msg}=req.body;
     let newChat=new Chat({
        from:from,
        to:to,
        msg:msg,created_at:new Date()
     });
     newChat.save().then((res)=>{
        console.log("chat was Saved");
     })
     .catch((err)=>{
        console.log("Error in Saving caht");
     });
     res.redirect("/chats");

})
//edit route

app.get("/chats/:id/edit",async(req,res)=>{
    let {id}=req.params;
    let chat=await Chat.findById(id);
    res.render("edit.ejs",{chat});
})

//update route
app.put("/chats/:id",async(req,res)=>{
    try {
        let {id} =req.params;
        let {msg:newMsg}=req.body;
        let updatedChat=await Chat.findByIdAndUpdate(id,{msg:newMsg},{runValidators:true,new:true});
        console.log(updatedChat);
        res.redirect("/chats");
    } catch (err) {
        console.log(err);
        res.status(500).send("Error updating chat");
    }
});

//Destroy route
app.delete("/chats/:id",async (req,res)=>{
    let{id}=req.params;
    let deletedChat=await Chat.findByIdAndDelete(id)
    console.log(deletedChat);
    res.redirect("/chats")
})


app.get("/",(req,res)=>{
    res.send("route is working");
})


app.listen(8080,()=>{
    console.log("server is listening on port 8080");
});