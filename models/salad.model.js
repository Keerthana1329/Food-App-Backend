const mongoose = require ("mongoose");

const saladSchema = mongoose.Schema({
    Title:{
        type:String,
        required:true
    },
    Description:{
        type:String,
        required:true
    },
    Price: {
      type: Number,
      required: true,
    },
    Rating: {
      type: Number,
      default: 4,
    },
});

const Salad = new mongoose.model("salad",saladSchema);
module.exports = Salad;