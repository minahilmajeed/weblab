const express=require("express");
const router=express.Router()
const {
    getnotices,
    getnoticesbyid,
    addnotices,
    updatenotices,
  deletenotices
}=require("../controller/noticecontroller");
router.get("/",getnotices);
router.get("/:id",getnoticesbyid);
router.post("/",addnotices);
router.put("/:id",updatenotices);
router.delete("/:id",deletenotices);
module.exports=router