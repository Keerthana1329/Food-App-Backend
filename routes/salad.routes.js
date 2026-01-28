const express = require("express");
const { createSalad, getSalad, updateSalad, deleteSalad, getallSalad } = require("../controllers/salad.controller");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");


//http://localhost:8081/salad/create-salad
router.post("/create-salad",authMiddleware(["admin"]),createSalad);

//http://localhost:8081/salad
router.get("/",getSalad);

//http://localhost:8081/salad
router.get("/",getallSalad);

//http://localhost:8081/salad/id
router.put("/:id",authMiddleware(["admin"]),updateSalad);

///http://localhost:8081/salad/id
router.delete("/:id",authMiddleware(["admin"]),deleteSalad);

module.exports = router;