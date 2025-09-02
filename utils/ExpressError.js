class ExpressError extends Error {
    constructor(statusCode , message) {
        super();
        this.statusCode = statusCode;
        this.message = message;
        
    }
}

module.exports = ExpressError;

//when we want to send specific errors like their statuscode and specific message so for this we use ExpressError file