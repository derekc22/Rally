const mongoose = require('mongoose');
const validatorJS = require('validator');
const bcrypt = require('bcrypt');
const crypto = require('crypto');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide your name']
    },

    email: {
      type: String,
      required: [true, 'Please provide your email'],
      unique: true,
      lowercase: true,
      validate: [
        // {
        //   validator: function(email) {
        //     return validatorJS.isEmail(email);
        //   },
        //   message: 'Please provide a valid email'
        // },
        // {
        //   validator: function(email) {
        //     return email.endsWith('@usc.edu');
        //   },
        //   message: 'Email must be a USC email address (@usc.edu)'
        // }
      ]
    },


    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user'
    },


    transferPending:{
      type: Boolean,
      default: false
    },
    
    savedTickets: [
      {
        type: mongoose.Schema.ObjectId,
        ref: 'Ticket',
      }
    ],
    
    sellingTickets: [
      {
        type: mongoose.Schema.ObjectId,
        ref: 'Ticket',
      }
    ],
    



    buyHistory: [
      {
        type: mongoose.Schema.ObjectId,
        ref: 'Ticket'
      }
    ],

    sellHistory: [
      {
        type: mongoose.Schema.ObjectId,
        ref: 'Ticket'
      }
    ],


    receivedBids: [
      {
        ticket: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Ticket',
          required: true,
        },
        bidAmount: {
          type: Number,
          required: true,
        },
        status: {
          type: String,
          enum: ['pending', 'accepted', 'rejected', 'withdrawn'],
          default: 'pending',
        },
      }
    ],



    sentBids: [
      {
        ticket: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Ticket',
          required: true,
        },
        bidAmount: {
          type: Number,
          required: true,
        },
        status: {
          type: String,
          enum: ['pending', 'accepted', 'rejected', 'withdrawn'],
          default: 'pending',
        },
      }
    ],



    password: {
      type: String,
      required: [true, 'Please provide a password'],
      minlength: 1,
      select: false 
    },

    passwordConfirm: {
      type: String,
      required: [true, 'Please confirm your password'],
      validate: {
        validator: function(value) {
          return value === this.password;
        },
        message: 'Passwords are not the same!'
      }
    },

    passwordChangedOn: Date,

    hashedPasswordResetToken: String,
    
    passwordResetExpires: Date,

    active: {
      type: Boolean,
        default: true,
        select: false
    }
  }
);






userSchema.pre('save', async function(next){
  if (userSchema.sellingTickets && userSchema.sellingTickets.length > 5){
    return next(new Error('You can only have 5 tickets for sale at a time'));
  }
  next();
})


//# Encrypt User Password
userSchema.pre('save', async function(next){

  if (!this.isModified('password')) return next();

  if (this.isModified('password')){
    this.password = await bcrypt.hash(this.password, 12);
    this.passwordConfirm = undefined;
  }

  next();

})


//# Compare Input Password with Encrypted User Password at Login
userSchema.methods.correctPassword = async function(inputPassword, userPassword){
  return await bcrypt.compare(inputPassword, userPassword);
}


//# Check if User Changed Password After JWT Issuance
userSchema.methods.changedPasswordAfter = function(iatJWT){
  if (this.passwordChangedOn){
    let changedTimestamp = parseInt(this.passwordChangedOn.getTime() / 1000, 10);
    return iatJWT < changedTimestamp;
  }
  return false;
}



//# Generate a Password Reset Token, Hash it, Save it to the Database, and Return the Non-Hashed Version
userSchema.methods.createPasswordResetToken = async function(){
  let nonHashedPasswordResetToken = crypto.randomBytes(32).toString('hex');
  this.hashedPasswordResetToken = crypto.createHash('sha256').update(nonHashedPasswordResetToken).digest('hex');
  this.passwordResetExpires = Date.now() + 10 * 60 * 1000;

  await this.saveWithoutValidation();

  return nonHashedPasswordResetToken
}


//# Save User Document Without Running Validators
userSchema.methods.saveWithoutValidation = async function(){
  await this.save({validateBeforeSave: false});
}


//# Set 'passwordChangedOn' Field Only When an Existing User Updates Their Password
userSchema.pre('save', function(next){
  if (!this.isModified('password') || this.isNew) return next();
  this.passwordChangedOn = Date.now() - 5000;
  next();
})


//# Exclude Inactive Users from 'Find' Query Results
userSchema.pre(/^find/, function(next){
  this.find({active: true});
  next();
})











const User = mongoose.model('User', userSchema);


module.exports = User;
