const rate_limit = rewuir("express-rate-limit");

const ai_rate_limiter = rate_limit({
    windows: 60*1000,
    limit: 1,
    keyGenerator: (req) =>{
        //console.log(req.ip);
        return req.ip;
    },
    handler: (req,res) => {
        //console.log("limit Expired");
        return res.status(429).json({
            message: "too many requests try after 1 minute."
        });
    }
});

module.exports = ai_rate_limiter;