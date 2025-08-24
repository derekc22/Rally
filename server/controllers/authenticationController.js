const User = require('../models/userModel');
const AppError = require('../utils/appError');
const catchAsyncErrors = require('../utils/catchAsyncErrors');
const jwt = require('jsonwebtoken');
const {promisify} = require('util');
const sendEmail = require('../utils/emailHandler');
const crypto = require('crypto');
const Email = require('../utils/emailHandler');



// function generateCookie(){
//     let cookieOptions = {
//         expires: new Date(Date.now() + process.env.JWT_COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000),
//         //# secure: true, // TODO
//         httpOnly: true
//     }

//     if (process.env.NODE_ENV === "production"){cookieOptions.secure = true;}
    
//     return cookieOptions
// }



function sendJWTResponse({user, statusCode, response}){

    //# Sign JWT
    let JWT = signJWT(user._id);
    
    //# Attach JWT to a response object as a cookie
    // response.cookie("jwt", JWT, generateCookie());
    // Cookies aren't used in mobile apps

    let sanitizedUser = {
        id: user._id,
        name: user.name,
        email: user.email,
        sellingTickets: user.sellingTickets,
        savedTickets: user.savedTickets,
        buyHistory: user.buyHistory,
        sellHistory: user.sellHistory,
        receivedBids: user.receivedBids,
        sentBids: user.sentBids,
    }
    // let sanitizedUser = user;
    
    //# Send Response with JWT cookie and data (if any)
    response.status(statusCode).json({
        status: "success",
        token: JWT,
        sanitizedUser: sanitizedUser, // I added this in order to pass the user object to the client, I don't know if it's a good idea. TODO
    })

}





let updatePassword = catchAsyncErrors(
    async function (request, response, next){
        
        //# Get user from collection and include password field in user document
        let user = await User.findById(request.user.id).select("+password");

        //# Check if current password provided in the request body matches the current password stored in the database
        if (!(await user.correctPassword(request.body.currentPassword, user.password))){
            return next(new AppError("Current password entered incorrectly", 401));
        }

        //# If so, update password
        user.password = request.body.newPassword;
        user.passwordConfirm = request.body.newPasswordConfirm;
        await user.save();

        //# Log user in by signing and sending JWT
        sendJWTResponse({user:user, statusCode:200, response:response});

    }
)



let forgotPassword = catchAsyncErrors(
    async function (request, response, next){

        //# Check if user exists corresponding to the email provided in the request body
        let user = await User.findOne({email: request.body.email});
        if (!user){ return next(new AppError("There is no user with that email address", 404))}  


        //# If a user is found, generate a password reset token that will be sent to the user's email address
        let nonHashedPasswordResetToken = await user.createPasswordResetToken(); 

        let resetURL = `${request.protocol}://${request.get('host')}/api/v1/users/reset-password/${nonHashedPasswordResetToken}`   

        //# Attempt to send the email to the user's email address
        try {  await new Email(user, resetURL).sendForgotPassword() }
        catch (error){
            user.hashedPasswordResetToken = undefined;
            user.passwordResetExpires = undefined;
    
            await user.saveWithoutValidation();
    
            return next(new AppError("There was an error sending the email. Try again later", 500));
        }

        response.status(200).json({
            status: "success",
            message: "Password reset token sent to email"
        })   
    }
)





let resetPassword = catchAsyncErrors( 

    async function (request, response, next){

        //# Hash the password reset token provided in the request parameters and check if it corresponds to a user in the database
        let hashedInputToken = crypto.createHash('sha256').update(request.params.token).digest('hex');   
        const user = await User.findOne({hashedPasswordResetToken: hashedInputToken, passwordResetExpires: {$gt: Date.now()}});     
    
        
        if (!user){return next(new AppError("Password reset token is invalid or has expired", 400))}   

        //# If the token is valid, update the user's password and passwordConfirm fields. Also, delete the password reset token and expiry date
        user.password = request.body.password;
        user.passwordConfirm = request.body.passwordConfirm;  
        user.hashedPasswordResetToken = undefined;
        user.passwordResetExpires = undefined; 
        await user.save();      

        sendJWTResponse({user:user, statusCode:200, response:response});

    }
)







let restrict = function (...roles){
    return function (request, response, next){
        if (!roles.includes(request.user.role)){
            return next(new AppError("You do not have permission to perform this action", 403));
        }
        next();
    }
}






let protect = catchAsyncErrors(

    async function (request, response, next){

        //# Check if JWT is present in the 'authorization' request headers
        let JWT;
        if (request.headers.authorization && request.headers.authorization.startsWith("Bearer")){
            JWT = request.headers.authorization.replace("Bearer ", "");
        }
        if (!JWT){return next(new AppError("You are not logged in. Please log in to get access", 401));}
    

        //# Check if JWT is valid
        let decoded
        try { decoded = await promisify(jwt.verify)(JWT, process.env.JWT_SECRET) }
        catch (error){return next(new AppError("Invalid JWT. Please log in again", 401));}
    

        //# Check if user corresponding to the valid JWT still exists
        let validUser = await User.findById(decoded.id)
        if (!validUser){return next(new AppError("The user belonging to this JWT no longer exists", 401));}    


        //# Check if user has changed password after JWT was issued
        if (validUser.changedPasswordAfter(decoded.iat)){
            return next(new AppError("User recently changed password. Please log in again", 401));
        }
    
        //# Grant access to protected route if all checks pass
        request.user = validUser;
        next();    
    }
)








function signJWT(id){
    let JWT = jwt.sign({id: id}, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN});
    return JWT;
}





let signup = catchAsyncErrors(

    async function (request, response, next){

        let newUser = await User.create({
            name: request.body.name, 
            email: request.body.email,
            password: request.body.password,
            passwordConfirm: request.body.passwordConfirm,
        }) ;
    

        await new Email(newUser, `${request.protocol}://${request.get("host")}/me`).sendWelcome();

        sendJWTResponse({user:newUser, statusCode:201, response:response});
    } 
)




let login = catchAsyncErrors(

    async function (request, response, next){

        //# Check if email and password are present in the request body
        let {email, password} = request.body;
        if (!email || !password){return next(new AppError("Please provide an email and password", 400));}
    
        //# Check if user with email exists
        let user = await User.findOne({email: email}).select("+password")
    
        //# If user does not exist or if user exists but password is incorrect, return an error
        let correct = await user?.correctPassword(password, user.password)
        if (!user || !correct){return next(new AppError("Incorrect email or password", 401));}
    

        sendJWTResponse({user:user, statusCode:201, response:response});
    }
)


















exports.signup = signup;
exports.login = login;
exports.protect = protect;
exports.restrict = restrict;
exports.forgotPassword = forgotPassword
exports.resetPassword = resetPassword
exports.updatePassword = updatePassword