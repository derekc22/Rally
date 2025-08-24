const mongoose = require("mongoose");
const validatorJS = require("validator");

const ticketSchema = new mongoose.Schema(
  {
    price: {
      type: Number,
      max: [500, 'Ticket price must be below $500'],
      min: [1, 'Ticket price must be above $1'],
      required: [true, 'A ticket must have a price']
    },

    allowBid: {
      type: Boolean,
      default: false,
      required: [true, 'A ticket must have a price'],
    },
    

    pending: {
      type: Boolean,
      default: true
    },
    
    postDate: {              
      type: Date,  
      default: Date.now()  
    },


    purchased: {
      type: Boolean,
      default: false
    },


    game: {
      type: mongoose.Schema.ObjectId,
      ref: 'Game',
      required: [true, 'A ticket must be for a game']
    },


  },
  // {
  //   toJSON: { virtuals: true },
  //   toObject: { virtuals: true }
  // }
);





// # QUERY MIDDLEWARE:
ticketSchema.pre(/^find/, function(next) {
  this.find({ purchased: false })
  next()
});




const Ticket = mongoose.model("Ticket", ticketSchema);

module.exports = Ticket;




