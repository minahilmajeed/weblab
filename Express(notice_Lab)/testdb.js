const pool=require("./db");
pool.query("SELECT NOW()")
.then((result)=>console.log("Connected at:",(result).rows[0].now))
.catch((error)=>console.log("connection faled:",(error).message))
.finally(()=>pool.end())