const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "YOUR_API_KEY_HERE");

const generateExplanation = async (productName, userHistory) => {
    if (!process.env.GEMINI_API_KEY) {
        console.warn("GEMINI_API_KEY not set. Using mock response.");
        return `This product (${productName}) is recommended because it matches your interest in similar items (Mock Explanation).`;
    }

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const prompt = `Explain why product ${productName} is recommended to this user based on their behavior: ${JSON.stringify(userHistory)}. Keep it short and engaging using 2 sentences max.`;

        const result = await model.generateContent(prompt);
        const response = result.response;
        return response.text();
    } catch (error) {
        console.error("LLM Error:", error);
        return "Explanation unavailable at this time.";
    }
};

module.exports = { generateExplanation };
