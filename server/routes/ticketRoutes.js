const express = require("express");
const ticketController = require("../controllers/ticketController");
const authenticationController = require("../controllers/authenticationController");
const router = express.Router();



// router.route("/").get(authenticationController.protect, ticketController.getAllTickets)
// router.route("/").get(ticketController.getAllTickets)


router.route("/")
    .get(authenticationController.protect, ticketController.getAllTickets)
    .post(authenticationController.protect, ticketController.postTicket)



// router.route("/new-ticket").post(authenticationController.protect, ticketController.postTicket)

    
// router.route("/:id")
//     .get(ticketController.getTicket)
//     .patch(ticketController.patchTicket)
//     .delete(
//         authenticationController.protect, 
//         authenticationController.restrict("seller", "admin"), 
//         ticketController.deleteTicket)


        
module.exports = router