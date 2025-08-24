const mongoose = require("mongoose");
const validatorJS = require("validator");

const productSchema = new mongoose.Schema(
  {

    title: {
      type: String,
      required: [true, 'A product must have a title'],
      trim: true,
      maxlength: [40, 'A product title must have less than 40 characters'],
      minlength: [10, 'A product title must have more than 10 characters']
    },

    description: {
      type: String,
      required: [true, 'A product must have a description'],
      trim: true,
      maxlength: [200, 'A product description must have less than 200 characters'],
      minlength: [10, 'A product description must have more than 10 characters']
    },

    category: {
      type: String,
      required: [true, 'A product must have a category'],
      enum: {
        values: ["Electronics", "Kitchen", "Clothing", "Shoes", "Accessories", "Furniture", "Beauty", "Books", "Other"],
        message: 'Category must be one of the allowed options'
      }
    },

    price: {
      type: Number,
      max: [500, 'Product price must be below $500'],
      min: [1, 'Product price must be above $1'],
      required: [true, 'A product must have a price']
    },

    allowBid: {
      type: Boolean,
      default: false,
      required: [true, 'A product must have a price'],
    },
    
    
    postDate: {              
      type: Date,
      default: Date.now()
    },


    purchased: {
      type: Boolean,
      default: false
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





// # QUERY MIDDLEWARE:
productSchema.pre(/^find/, function(next) {
  this.find({ purchased: false })
  next()
});




const Product = mongoose.model("Product", productSchema);

module.exports = Product;




