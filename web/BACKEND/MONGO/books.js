const mongoose = require('mongoose');

// mongoose.connect("mongodb://127.0.0.1:27017/test");
main()
    .then(()=>{
        console.log("connection successful")
    })
    .catch(err=>console.log(err));
async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/amazon');
}
const bookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        maxLength:20,
    },
    author:{
        type:String,
    },
    price:{
        type:Number,
        min:1,
    },
    discount:{
        type:Number,
        default:0,
    },
    category:{
        type:String,
        enum:["fiction","non-fiction"],
    },
    genre:[String],
})

const Book =mongoose.model("Book",bookSchema);

let book1=new Book({
    title:"Marvel Comics v2",
    author:"RSFFSF",
    price:499,
    genre:["action","adventure"]
});
book1.save().then(res=>{
    console.log(res);
}).catch(err=>{
    console.log(err);
})