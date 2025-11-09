import axios from "axios";

export async function queryGemini(prompt, context) {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set in environment variables");
  }

  try {
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent",
      {
        contents: [
          {
            parts: [
              {
                text: `You are a supportive mental health assistant named CampusCare. Use this context to help answer: ${context}\n\nUser: ${prompt}\n\nRespond empathetically and helpfully.`
              }
            ]
          }
        ]
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey
        }
      }
    );

    return response.data.candidates?.[0]?.content?.parts?.[0]?.text || "I'm here to help. Could you tell me more?";
  } catch (error) {
    console.error("Gemini API Error:", error.response?.data || error.message);
    throw new Error(`Gemini API request failed: ${error.response?.data?.error?.message || error.message}`);
  }
}