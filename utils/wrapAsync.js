module.exports = (fn) => {
    return (req, res, next) => {
        fn(req, res, next).catch(next);
    };
};

//it is better way to write than try catch blocks
//it is used to send common errors from server to client
//but when we want to send specific errors like their statuscode and specific message so for this we use ExpressError file