const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB =
require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

//import routes
const leadRoutes =
require(
"./routes/leadRoutes"
);

app.use(
"/api/leads",
leadRoutes
);


const zohoRoutes =
require("./routes/zohoRoutes");

app.use(
"/api/zoho",
zohoRoutes
);

app.get("/", (req,res)=>{

 res.send("API Running");

});

app.listen(
 process.env.PORT,
 ()=>{

 console.log(
 `Server ${process.env.PORT}`
 );

});