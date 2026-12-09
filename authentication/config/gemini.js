async function get_gemini_client(){
    const { GoogleGenAI } = await import ("@google/genai");
    const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    });
    return ai;
}

module.exports = get_gemini_client;