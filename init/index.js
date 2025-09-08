const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing =require("../models/listing.js");

main()
.then(()=>{
    console.log("connected to mongodb");
})
.catch((err)=>{
    console.log(err);
});
/*
If you are getting "Cannot find module './models/listing.js'", make sure:
1. There is a file named 'listing.js' inside a folder named 'models' in the same directory as this 'index.js' file.
2. The path is correct and matches the file system (case-sensitive on some systems).
3. There are no typos in the folder or file names.
*/
async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

const initDB=async()=>{
    await Listing.deleteMany({});
    initData.data=initData.data.map((obj)=>({...obj,owner: "687a072dfe9d13339f2c7584"}));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
};

initDB();