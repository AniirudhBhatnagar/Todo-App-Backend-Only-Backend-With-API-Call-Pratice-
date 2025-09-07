const express = require("express");
const app = express();

require('dotenv').config();

const PORT = process.env.PORT || 4000;

app.use(express.json());

const todoRoutes = require("./routes/todo");

app.use("/api/v1",todoRoutes);

app.listen(PORT,() => {
    console.log(`Your server is listening on the port ${PORT}`);
})

const dbconnect = require("./config/database");
dbconnect();

app.get('/',(req,res) => {
    res.send("This is Home page Baby");
});