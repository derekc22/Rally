const mongoose = require("mongoose");
const validatorJS = require("validator");

const gameSchema = new mongoose.Schema(
  {

    sport: {
      type: String,
      required: [true, 'A game must have a sport'],
      enum: {
        values: ["Football", "Basketball", "Baseball"],
        message: 'Sport must be either Football, Basketball, or Baseball'
      }
    },

    gender: {
      type: String,
      // required: [true, 'A game must have a gender'],
      enum: {
        values: ["Men's", "Women's"],
        message: "Sport must have a gender of either Men's or Women's"
      },
    },
    

    school: {
      type: String,
      required: [true, 'A game must have a school'],
      // validate: [validatorJS.isAscii, 'Game name must only contain ASCII characters'],
      enum: {
        values: ["UCLA", "UC Berkeley", "Oregon", "Arizona", "Colorado", "Utah", "Stanford", "Notre Dame", "Purdue", "Ohio State", "Michigan", "Wisconsin", "Penn State", "Iowa", "Texas", "Florida", "Alabama", "Clemson", "LSU", "Michigan State", "Minnesota", "Illinois", "Washington"],
        message: 'School must be on the USC game schedule'
      }
    },
    
    
    date: {              
      type: Date,     
      required : [true, 'A game must have a date'],
      validate: {
        validator: function(value) {
          return value > Date.now();
        },
        message: 'Game date must be in the future'
      }
    },


    dateFormatted: {
        type: [String]
      },
    
    slug: {
        type: String,
        index: true // optional, if you want to query on it frequently
    },
    
    imageURL: {
      type: String,
    }


  },
  // {
  //   toJSON: { virtuals: true },
  //   toObject: { virtuals: true }
  // }
);










// //# DOCUMENT MIDDLEWARE: runs before or after save(), create(), validate(), or remove() methods are executed
// gameSchema.post('save', function(next) {
//   console.log("Document saved successfully!")
//   next()
// });


// //# QUERY MIDDLEWARE:
// gameSchema.post(/^find/, function(documents, next) {
//   console.log("Query executed successfully!")
//   next()
// });


// //# AGGREGATION MIDDLEWARE:
// gameSchema.post('aggregate', function(documents, next) {
//   console.log("Aggregation executed successfully!")
//   next()
// });






const Game = mongoose.model("Game", gameSchema);

module.exports = Game;




