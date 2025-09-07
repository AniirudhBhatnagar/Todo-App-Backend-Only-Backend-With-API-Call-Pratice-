const mongoose = require("mongoose");

require("dotenv").config();

const dbconnect= () =>{
    mongoose.connect(process.env.DATABASE_URL)
    // ,{
    //    useNewUrlParser: true,
    //    useUnifiedTopology: true,
    // }

    .then(() => {
        console.log("DB ka connection is Successfull");
    })
    .catch((error) => {
        console.log("An Error occured");
        console.log(error.message);
        process.exit(1);
    });
}

module.exports = dbconnect; 