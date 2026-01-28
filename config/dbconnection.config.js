const mongoose = require("mongoose");

const dbConnection = async () => {
   try {
    await mongoose.connect(process.env.atlasport,{
            ssl:true, //secure socket layer
            tlsAllowInvalidcertificates:false //transport layer system
        });
    console.log("Database Connected");
   }catch(err) {
    console.log("Database Disconnected")
   }
};

module.exports = dbConnection;