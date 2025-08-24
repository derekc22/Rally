const User = require("../models/userModel");
const catchAsyncErrors = require("../utils/catchAsyncErrors");
const AppError = require('../utils/appError');
require('../models/gameModel');





// let deleteUser = catchAsyncErrors(
//     async function (request, response, next) {

//         //# Find the user by ID and delete them
//         await User.findByIdAndUpdate(request.user.id, { active: false }) 
    
//         response.status(204).json({
//             status: "success",
//             data: null
//         })
    
//     }   
// )






// let updateUser = catchAsyncErrors(
    
//     async function (request, response, next) {

//         //# Determine if the user is trying to update their password using this route
//         if (request.body.password || request.body.passwordConfirm) {
//             return next(new AppError("This route is not for password updates. Please use /updateMyPassword", 400))
//         }

//         //# If not, update the user's name and email based on the data in the request body
//         let updatedUser = await User.findByIdAndUpdate(request.user.id, { name: request.body.name, email: request.body.email }, { new: true, runValidators: true }) 
    

//         response.status(200).json({
//             status: "success",
//             data: {
//                 user: updatedUser
//             }
//         })
//     }
// )





// let patchSavedTicket = catchAsyncErrors(

//     async function (request, response, next) {
//       let { newTicketID, action } = request.body;
//       let userID = request.params.userID
      
//       // 1) Find current user
//       let currentUser = await User.findById(userID);
  
//       // 2) Check if newTicketID already exists in currentUser.savedTickets. Make sure you compare strings if they are ObjectIds
//       let savedTicketIDs = currentUser.savedTickets.map((id) => id.toString());

//       let ticketExistsAlready = savedTicketIDs.includes(newTicketID.toString());

//       // If the ticket is already there, you can decide to throw an error or just respond with a message
//       // console.log("current user", currentUser);
//       if (ticketExistsAlready && action === "add" || !ticketExistsAlready && action === "remove") {
//         return response.status(404).json({
//             status: 'status',
//             message: 'Could not complete request'
//         });
//       }
  
//       // 3) Otherwise, create the updated array
//       let updatedTickets = action === "add" ? [...currentUser.savedTickets, newTicketID] : currentUser.savedTickets.filter((id) => id.toString() !== newTicketID.toString());
  
//       // 4) Update user with the new tickets array
//       let updatedUser = await User.findByIdAndUpdate(
//         userID,
//         { savedTickets: updatedTickets },
//         { new: true, runValidators: true }
//       );

//       console.log("action", action);
  
//       return response.status(200).json({
//         status: 'success',
//         data: {
//           user: updatedUser,
//         },
//       });
//     }
//   );








//   let getSavedTickets = catchAsyncErrors(
//     async function (request, response, next) {
//         let userID = request.params.userID
  
//       let tickets = await User.findById(userID).populate('savedTickets').select('savedTickets');  

//         if (!tickets) {
//             // return next(new AppError('No tickets found for this user', 404));
//             return response.status(404).json({
//                 status: 'status',
//                 message: 'No saved tickets found for this user'
//             });
//         }


//         return response.status(200).json({
//             status: 'success',
//             data: {
//                 tickets: tickets.savedTickets,
//             },
//         });
//     }
//     );



let getUserTickets = (field) => {
  return catchAsyncErrors(
        async function (request, response, next) {
            let userID = request.params.userID 

            // let tickets = await User.findById(userID).populate(field).select(field).populate('game')

            let tickets = await User.findById(userID).populate({ path: field, populate: {path: 'game'} }).select(field)


            if (!tickets) {
                return response.status(404).json({
                    status: 'status',
                    message: 'No tickets found for this user'
                });
            }

            return response.status(200).json({
                status: 'success',
                data: {
                    tickets: tickets[field],
                },
            });
        }
    );
  }



    let patchUserTickets = catchAsyncErrors(

        async function (request, response, next) {
          let { ticketID, action, field } = request.body;
          let userID = request.params.userID
          
          // 1) Find current user
          let currentUser = await User.findById(userID);
          console.log("current user", currentUser);
      
          // 2) Check if ticketID already exists in currentUser[field]. Make sure you compare strings if they are ObjectIds
          let currentTicketIDs = currentUser[field].map((id) => id.toString());
          console.log("current ticket IDs", currentTicketIDs);

          let ticketExistsAlready = currentTicketIDs.includes(ticketID.toString());
          console.log("ticket exists already", ticketExistsAlready);

          // If the ticket is already there, you can decide to throw an error or just respond with a message
          // console.log("current user", currentUser);
          if (ticketExistsAlready && action === "add" || !ticketExistsAlready && action === "remove") {
            return response.status(404).json({
                status: 'status',
                message: 'Ticket is either already in the user\'s tickets or not found'
            });
          }
      
          // 3) Otherwise, create the updated array
          let updatedTickets = action === "add" ? [...currentUser[field], ticketID] : currentUser[field].filter((id) => id.toString() !== ticketID.toString());

          // 4) Update user with the new tickets array
          let updatedUser = await User.findByIdAndUpdate( userID,
            { [field]: updatedTickets },
            { new: true, runValidators: true }
          );
          
          return response.status(200).json({
            status: 'success',
            data: {
              user: updatedUser,
            },
          });
        }
      );


      






//     let addSellingTicket = catchAsyncErrors(
//         async function (request, response, next) {
//           let { newTicket } = request.body;
//           let userID = request.params.userID
          
//           // 1) Find current user
//           let currentUser = await User.findById(userID);
      
//           // 3) Otherwise, create the updated array
//           let updatedTickets = [...currentUser.sellingTickets, newTicket];
      
//           // 4) Update user with the new tickets array
//           let updatedUser = await User.findByIdAndUpdate(
//             userID,
//             { sellingTickets: updatedTickets },
//             { new: true, runValidators: true }
//           );
      
//           return response.status(200).json({
//             status: 'success',
//             data: {
//               user: updatedUser,
//             },
//           });
//         }
//       );



//    let deleteSellingTicket = catchAsyncErrors(
//     async function (request, response, next) {
//       let { ticketID, userID } = request.body;
  
//       // 1) Find current user
//       let currentUser = await User.findById(userID);

//         // 2) Check if ticketID exists in currentUser.sellingTickets. Make sure you compare strings if they are ObjectIds
//         let stringIds = currentUser.sellingTickets.map((id) => id.toString());

//         let ticketExists = stringIds.includes(ticketID.toString());

//         if (!ticketExists) {
//             return response.status(404).json({
//                 status: 'status',
//                 message: 'Ticket not found'
//             });
//         }

//         // 3) Otherwise, create the updated array
//         let updatedTickets = currentUser.sellingTickets.filter((id) => id.toString() !== ticketID.toString());

//         // 4) Update user with the new tickets array
//         let updatedUser = await User.findByIdAndUpdate(
//             userID,
//             { sellingTickets: updatedTickets },
//             { new: true, runValidators: true }
//         );
//     }
// )











// let getAllUsers = catchAsyncErrors(

//     async function (request, response, next){
        
//         let users = await User.find()

//         response.status(200).json({
//             status: "success",
//             data: {
//                 users: users
//             }
//         })
//     }
// )



let getTransferPending = catchAsyncErrors(
    
    async function (request, response, next){

        let user = await User.findById(request.params.userID)

        if (!user){
            return next(new AppError("No user found with that ID", 404))
        }

        response.status(200).json({
            status: "success",
            data: {
              user: user
            }
        })
    }
)


let patchTransferPending = catchAsyncErrors(
    
  async function (request, response, next){

    let userID = request.params.userID

      let updatedUser = await User.findByIdAndUpdate(userID,
        { transferPending: Boolean(request.body.transferPending) },
        { new: true, runValidators: true }
      );

      response.status(200).json({
          status: "success",
          data: {
              user: updatedUser
          }
      })
  }
)









// // exports.getAllUsers = getAllUsers
// // exports.getUser = getUser
// // exports.postUser = postUser
// // exports.patchUser = patchUser
// // exports.updateUser = updateUser
// // exports.deleteUser = deleteUser
// exports.patchSavedTicket = patchSavedTicket
// exports.getSavedTickets = getSavedTickets

exports.getUserTickets = getUserTickets
exports.patchUserTickets = patchUserTickets

exports.getTransferPending = getTransferPending
exports.patchTransferPending = patchTransferPending