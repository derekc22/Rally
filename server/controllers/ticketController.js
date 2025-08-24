let Ticket = require("../models/ticketModel");
let TicketAPIFeatures = require("../utils/TicketAPIFeatures");
let catchAsyncErrors = require("../utils/catchAsyncErrors");
let AppError = require("../utils/appError");
require('../models/gameModel');



let getAllTickets = catchAsyncErrors(

    async function (request, response, next) {

        // console.log(request.query);

        let features = new TicketAPIFeatures(Ticket.find(), request.query)
        .filter()
        .sort()
        // .limitFields()
        // .paginate()
        .populateIfNeeded(); 
        // <-- This is new. Will apply .populate({ path: 'game', match: { slug: /.../i } })
        //     IF we had a slug in the query.
  
      // 2) Execute the query
      let tickets = await features.queryObj;
  
      // 3) If we populated, some tickets might have no matching 'game'
      //    (i.e. game = null). Filter them out if you only want those
      //    which matched the nested criteria:
      if (Object.keys(features.populateMatch).length > 0) {
        tickets = tickets.filter((ticket) => ticket.game);
      }

        response.status(200).json({
            status: "success",
            data: {
                tickets: tickets// CHANGE BACK TO allTickets
            }
        })
    }
)



// let validateTicket = catchAsyncErrors(
//   async function (req, res, next) {
//     // Validate the ticket
//     let ticket = await Ticket.findById(req.body.ticket);
// )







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



let postTicket = catchAsyncErrors(

    async function (request, response, next){

        let newTicket = await Ticket.create(request.body);

        response.status(201).json({
            status: "success",
            data: {
                ticket: newTicket
            }
        }) 
    } 
)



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
exports.postTicket = postTicket
// exports.patchTicket = patchTicket
// exports.deleteTicket = deleteTicket
