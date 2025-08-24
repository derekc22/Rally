let Ticket = require("../models/ticketModel");
let TicketAPIFeatures = require("../utils/TicketAPIFeatures");
let catchAsyncErrors = require("../utils/catchAsyncErrors");
let AppError = require("../utils/appError");
require('../models/gameModel');






let getAllTickets = catchAsyncErrors(

    async function (request, response, next){

        console.log(request.query)
        console.log(request.params)

        // let initialQuery = Ticket.find().populate({path: 'game', match: { sport: 'Basketball' } })


        // let initialQuery = await Ticket.find()
        // .populate({
        //     path: 'game',
        //     match: { sport: request.params.sport }  // <-- filter on Game documents
        // })

        // let x = initialQuery.filter(t => t.game)



        // let initialQuery = Ticket.find();

        // if (request.params.sport || request.params.school) {
        //     initialQuery = await initialQuery.populate({
        //         path: 'game',
        //         // match: { sport: request.params.sport  }  // filter on Game documents
        //         match: { ...(request.params.school && { school: request.params.school }), ...(request.params.sport && { sport: request.params.sport }) }  // filter on Game documents

        //     })
            
        //     initialQuery = initialQuery.filter(t => t.game)
        // }
        // let x = initialQuery




        const { slug, sport } = request.params;

        // Build the match filter only if params are present
        const gameMatch = {};
        if (sport) gameMatch.sport = sport;
        if (slug) gameMatch.slug = slug;

        // Start with the base query
        let query = Ticket.find();

        // Conditionally populate if we have filters
        if (Object.keys(gameMatch).length > 0) {
        query = query.populate({
            path: 'game',
            match: gameMatch,
        });
        }

        // Await the results
        let tickets = await query;

        // If we populated, filter out tickets that did not match any 'game'
        if (Object.keys(gameMatch).length > 0) {
            tickets = tickets.filter(ticket => ticket.game);
        }




        let result = new TicketAPIFeatures(initialQuery, request.query)
            .filter()
            .sort()
            .limitFields()
            .paginate();





        // let allTickets = await result.query 

        response.status(200).json({
            status: "success",
            data: {
                tickets: tickets// CHANGE BACK TO allTickets
            }
        })
    }
)





// async function getAllTickets(request, response, next){

//     try {
//         let allTickets = await Ticket.find()
    
//         response.status(200).json({
//             status: "success",
//             data: {
//                 tickets: allTickets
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




// let getTicket = catchAsyncErrors(
    
//     async function (request, response, next){

//         let ticket = await Ticket.findById(request.params.id)

//         if (!ticket){
//             return next(new AppError("No ticket found with that ID", 404))
//         }

//         response.status(200).json({
//             status: "success",
//             data: {
//                 ticket: ticket
//             }
//         })
//     }
// )



// let postTicket = catchAsyncErrors(

//     async function (request, response, next){

//         let newTicket = await Ticket.create(request.body);

//         response.status(201).json({
//             status: "success",
//             data: {
//                 ticket: newTicket
//             }
//         }) 
//     } 
// )



// let patchTicket = catchAsyncErrors(

//     async function (request, response, next){

//         let updatedTicket = await Ticket.findByIdAndUpdate(request.params.id, request.body, {
//             new: true,
//             runValidators: true
//         });

//         if (!updatedTicket){
//             return next(new AppError("No ticket found with that ID", 404))
//         }

//         response.status(200).json({
//             status: "success",
//             data: {
//                 ticket: updatedTicket
//             }
//         })    
//     }
// )



// let deleteTicket = catchAsyncErrors(

//     async function (request, response, next){

//         let deletedTicket = await Ticket.findByIdAndDelete(request.params.id)

//         if (!deletedTicket){
//             return next(new AppError("No ticket found with that ID", 404))
//         }

//         response.status(204).json({
//             status: "success",
//             data: null
//         })
//     }
// )








exports.getAllTickets = getAllTickets
// exports.getTicket = getTicket
// exports.postTicket = postTicket
// exports.patchTicket = patchTicket
// exports.deleteTicket = deleteTicket
