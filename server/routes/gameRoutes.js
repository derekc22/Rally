const express = require("express");
const gameController = require("../controllers/gameController");
const authenticationController = require("../controllers/authenticationController");
const router = express.Router();



router.route("/").get(authenticationController.protect, gameController.getAllGames)





        
module.exports = router