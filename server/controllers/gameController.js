let Game = require("../models/gameModel");
let GameAPIFeatures = require("../utils/GameAPIFeatures");
let catchAsyncErrors = require("../utils/catchAsyncErrors");
let AppError = require("../utils/appError");
require('../models/gameModel');



let getAllGames = catchAsyncErrors(

    async function (request, response, next) {

        let features = new GameAPIFeatures(Game.find(), request.query)
        .filter()
        // .sort()
        // .limitFields()
        // .paginate()

      // 2) Execute the query
      let games = await features.queryObj;

        response.status(200).json({
            status: "success",
            data: {
                games: games
            }
        })
    }
)






let getGame = catchAsyncErrors(
    
    async function (request, response, next){

        let game = await Game.findById(request.params.id)

        if (!game){
            return next(new AppError("No game found with that ID", 404))
        }

        response.status(200).json({
            status: "success",
            data: {
                game: game
            }
        })
    }
)



// let postGame = catchAsyncErrors(

//     async function (request, response, next){

//         let newGame = await Game.create(request.body);

//         response.status(201).json({
//             status: "success",
//             data: {
//                 game: newGame
//             }
//         }) 
//     } 
// )



// let patchGame = catchAsyncErrors(

//     async function (request, response, next){

//         let updatedGame = await Game.findByIdAndUpdate(request.params.id, request.body, {
//             new: true,
//             runValidators: true
//         });

//         if (!updatedGame){
//             return next(new AppError("No game found with that ID", 404))
//         }

//         response.status(200).json({
//             status: "success",
//             data: {
//                 game: updatedGame
//             }
//         })    
//     }
// )



// let deleteGame = catchAsyncErrors(

//     async function (request, response, next){

//         let deletedGame = await Game.findByIdAndDelete(request.params.id)

//         if (!deletedGame){
//             return next(new AppError("No game found with that ID", 404))
//         }

//         response.status(204).json({
//             status: "success",
//             data: null
//         })
//     }
// )








exports.getAllGames = getAllGames
// exports.getGame = getGame
// exports.postGame = postGame
// exports.patchGame = patchGame
// exports.deleteGame = deleteGame
