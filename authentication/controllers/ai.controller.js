const get_gemini_client = require ("../config/gemini");

const ask_ai = async(req,res) =>{
    try{
        const  { question } = req.body;
        if(typeof question !== "string" || !question.trim()){
            return res.status(400).json({
                message: "Please enter a question"
            });
        }
        //console.log("User:question :",question);
        const ai =await get_gemini_client();
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: question.trim()
        });

        const answer = response.text;
        //console.log(answer);
        return res.status(200).json({
            message: "ai response generated properly",
            answer
        });
    } catch(error){
        console.log("Ai Controller Error: ",error.message);
        return res.status(500).json({
            message: "not able to generate ai response"
        });
    }
}

module.exports = { ask_ai };