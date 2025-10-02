const mongoose = require("mongoose");
mongoose.connect("mongodb+srv://saudyad42_db_user:UhH8II1aPfJCIScz@cluster0.brxscrm.mongodb.net/credentials")
const infoSchema = mongoose.Schema({
    username:String,
    password:String
}) 
const info = mongoose.model('user_data',infoSchema);
module.exports={info};