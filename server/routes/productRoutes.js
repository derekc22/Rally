const express = require("express");
const productController = require("../controllers/productController");
const authenticationController = require("../controllers/authenticationController");
const router = express.Router();



// router.route("/").get(authenticationController.protect, productController.getAllProducts)
// router.route("/").get(productController.getAllProducts)


router.route("/")
    .get(authenticationController.protect, productController.getAllProducts)
    .post(authenticationController.protect, productController.postProduct)



// router.route("/new-product").post(authenticationController.protect, productController.postProduct)

    
// router.route("/:id")
//     .get(productController.getProduct)
//     .patch(productController.patchProduct)
//     .delete(
//         authenticationController.protect, 
//         authenticationController.restrict("seller", "admin"), 
//         productController.deleteProduct)


        
module.exports = router