const express=require("express");
const logger=require("./middleware/logger")
const router=require("./router/noticerouter")
const app=express()
app.use(logger);
app.use(express.json())
app.use("/notices",router);
app.listen(3000,()=>
{
    console.log("server running on port 3000");
});

