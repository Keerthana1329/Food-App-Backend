const saladModel = require("../models/salad.model");

//Post Api

const createSalad = async(req,res) => {
    const {Title,Description,Price,Rating} = req.body;

    try{
        if(!Title || !Description || !Price || !Rating){
            return res.status(400).json({message:"All fields are required"});
        }
        const newSalad = new saladModel({Title,Description,Price,Rating})
        await newSalad.save();
        res.status(201).json({message:"Salad created",newSalad});
    }catch(err){
        res.status(500).json({err:err.message});
    }
}
    //Get Api

    const getSalad = async (req,res) => {
        try{
            const salad = await saladModel.find();
            res.status(200).json(salad);
        }catch(err) {
            res.status(500).json({err:err.message});
        }
    }

    //get all

    const getallSalad = async (req,res) => {
        try{
            const salad = await saladModel.find();
            res.status(200).json(salad);
        }catch(err) {
            res.status(500).json({message:"Salad fetching failed"});
        }
    }

    //Put Api

    const updateSalad  = async(req,res) => {
        const {id} = req.params;
        try{
            const updatedSalad = await saladModel.findByIdAndUpdate(id,req.body,{new:true});
            res.status(200).json({message:"Salad Updated"});
        }catch(err) {
            res.status(500).json({err:err.message});
        }
    }
    
    //Delete Api

    const deleteSalad = async (req,res) => {
      const {id} = req.params;
      try{
        await saladModel.findByIdAndDelete(id);
        res.status(200).json({message:"Salad Deleted"});
      }catch(err) {
        res.status(500).json({err:err.message});
      }
    }


module.exports = { createSalad,getSalad,getallSalad,updateSalad,deleteSalad };