const express = require('express');

const app = express();

app.get('/hello',(req,res) =>{
    res.status(200).json({
        message:"hi guys!!!"
    })
})

app.get('/finish',(req,res) =>{
    res.status(200).json({
        message: "Finished"
    })
});

module.exports = app;