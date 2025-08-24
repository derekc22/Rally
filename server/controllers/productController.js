let Product = require("../models/productModel");
let ProductAPIFeatures = require("../utils/ProductAPIFeatures");
let catchAsyncErrors = require("../utils/catchAsyncErrors");
let AppError = require("../utils/appError");
require('../models/gameModel');



let getAllProducts = catchAsyncErrors(

    async function (request, response, next) {

        let features = new ProductAPIFeatures(Product.find(), request.query)
        .filter()
        .sort()
        // .limitFields()
        // .paginate()

  
      // 2) Execute the query
      let products = await features.queryObj;

        response.status(200).json({
            status: "success",
            data: {
                products: products// CHANGE BACK TO allProducts
            }
        })
    }
)



// let validateProduct = catchAsyncErrors(
//   async function (req, res, next) {
//     // Validate the product
//     let product = await Product.findById(req.body.product);
// )







// async function getAllProducts(request, response, next){

//     try {
//         let allProducts = await Product.find()
    
//         response.status(200).json({
//             status: "success",
//             data: {
//                 products: allProducts
//             }
//         })
//     }
//     catch(error) {
//         response.status(404).json({
//             status: "fail",
//             message: error
//         })
//     }


// }




// let getProduct = catchAsyncErrors(
    
//     async function (request, response, next){

//         let product = await Product.findById(request.params.id)

//         if (!product){
//             return next(new AppError("No product found with that ID", 404))
//         }

//         response.status(200).json({
//             status: "success",
//             data: {
//                 product: product
//             }
//         })
//     }
// )



let postProduct = catchAsyncErrors(

    async function (request, response, next){

        let newProduct = await Product.create(request.body);

        response.status(201).json({
            status: "success",
            data: {
                product: newProduct
            }
        }) 
    } 
)



// let patchProduct = catchAsyncErrors(

//     async function (request, response, next){

//         let updatedProduct = await Product.findByIdAndUpdate(request.params.id, request.body, {
//             new: true,
//             runValidators: true
//         });

//         if (!updatedProduct){
//             return next(new AppError("No product found with that ID", 404))
//         }

//         response.status(200).json({
//             status: "success",
//             data: {
//                 product: updatedProduct
//             }
//         })    
//     }
// )



// let deleteProduct = catchAsyncErrors(

//     async function (request, response, next){

//         let deletedProduct = await Product.findByIdAndDelete(request.params.id)

//         if (!deletedProduct){
//             return next(new AppError("No product found with that ID", 404))
//         }

//         response.status(204).json({
//             status: "success",
//             data: null
//         })
//     }
// )








exports.getAllProducts = getAllProducts
// exports.getProduct = getProduct
exports.postProduct = postProduct
// exports.patchProduct = patchProduct
// exports.deleteProduct = deleteProduct
