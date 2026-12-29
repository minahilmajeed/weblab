const pool=require("../db")
//function to get the values
const getnotices= async(req,res)=>{
    try{
    const result=await pool.query("SELECT * FROM notices ORDER BY ID");
    res.json(result.rows)
    }
    catch(error){
        console.log(error.message);
        res.status(500).json({message:"Database Error"});
    }
};
//function to get the value that user eneters te id for (means search the value)
const getnoticesbyid=async(req,res)=>{
    const {id}=req.params;
    try{
    const result=await pool.query("SELECT * FROM notices WHERE id=$1",[id]);
    if(result.rows.length===0)
    {
        return res.status(404).json({message:"notice not found"});
    }
    res.json(result.rows[0]);
}
    catch(error){
       console.log(error.message);
       res.status(500).json({message:"Datbase error"})
    }

};
//function for adding newnotice 
const addnotices=async (req,res)=>{
    const{title,category}=req.body||{};
    //check if id title or category are not null
    if(!title||!category)
    {
        return res.status(400).json({message:"title or category is requires"})
    }
    //now add the notices
    try{
        const result= await pool.query("INSERT INTO notices (title,category) VALUES ($1,$2) RETURNING *",
            [title,category]);
        res.status(201).json(result.rows[0]);
    }
    catch(error){
        console.log(error.message);
        res.status(500).json({message:"database error"});
    }
};

// functon for updating the notices
const updatenotices= async(req,res)=>{
    const {id}=req.params;
    const{title,category}=req.body||{};
    //check if notices not found
    if(!title||!category){
         return res.status(400).json({message:"title and category is required"});
    }
    
    try{
        const result=await pool.query("UPDATE notices SET title=$1,category=$2 WHERE id=$3 RETURNING *",
            [title,category,id]
        
        );
        //check if  id of notices  sent by user is not in databse 
    if(result.rows.length===0)
    {
       return  res.status(400).json({message:"notices not found"});
    }
        res.json(result.rows[0]);
    }
    catch(error){
        console.log(error.message);
        res.status(500).json({message:"Database error"});
    }
};
// function for deleting the notices
const deletenotices=async(req,res)=>{
    const {id}=req.params;
    try{
        const result=await pool.query("DELETE FROM notices WHERE id=$1 RETURNING *",[id]);
        if(result.rows.length===0)
        {
           return res.status(400).json({message:"Notices not found"});
        }
        res.json(result.rows[0]);
    }
    catch(error)
    {
        console.log(error.message);
        res.status(500).json({message:"Database error"});

    }
};
module.exports=
   { getnotices,
    getnoticesbyid,
    addnotices,
    updatenotices,
  deletenotices
}