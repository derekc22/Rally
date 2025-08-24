const express = require("express");
const userController = require("../controllers/userController");
const ticketController = require("../controllers/ticketController");
const authenticationController = require("../controllers/authenticationController");
const router = express.Router();


// router.delete("/delete-user", authenticationController.protect, authenticationController.restrict("admin"), userController.deleteUser)

// router.patch("/update-user", authenticationController.protect, userController.updateUser)

// router.patch("/update-password", authenticationController.protect, authenticationController.updatePassword)

// router.post("/forgot-password", authenticationController.forgotPassword)

// router.patch("/reset-password/:token", authenticationController.resetPassword)





router.post("/signup", authenticationController.signup)

router.post("/login", authenticationController.login)

router.route("/saved-tickets/:userID")
    .get(userController.getUserTickets("savedTickets"))
    .patch(userController.patchUserTickets)


router.route("/selling-tickets/:userID")
    .get(userController.getUserTickets("sellingTickets"))
    .patch(userController.patchUserTickets)

    
// router.route("/:userID").get(authenticationController.protect, userController.getUser)
    
router.route("/transfer-pending/:userID")
    .get(userController.getTransferPending)
    .patch(userController.patchTransferPending)





// Add a check to ensure that the ID being accessed corresponds to the user who is logged in
// TODO
// Add this to ALL routes that include a ':userID' parameter



module.exports = router















// const mongoose = require('mongoose');

// // Add validation middleware
// const validateMongoId = (req, res, next) => {
//   if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
//     return res.status(400).json({
//       status: 'fail',
//       message: 'Invalid ID format'
//     });
//   }
//   next();
// };

// // ...existing code...

// router.route("/:id")
//     .get(validateMongoId, userController.getUser)
//     .patch(validateMongoId, userController.patchUser)
//     .delete(validateMongoId, userController.deleteUser)

// // ...existing code...