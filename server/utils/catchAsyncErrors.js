function catchAsyncErrors(func){
    return function(request, response, next){
        func(request, response, next).catch(err => next(err))
    }
}



module.exports = catchAsyncErrors;