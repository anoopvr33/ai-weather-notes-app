import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Summarize Note
export const summarize = async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({
        message: "Content is required",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Summarize the following note in 5 lines:\n\n${content}`,
    });

    res.json({
      result: response.text,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Improve Note
export const improve = async (req, res) => {
  try {
    const { content } = req.body;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Rewrite this text in three styles:\n\n${content}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            options: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  text: { type: "string" },
                },
                required: ["title", "text"],
              },
            },
          },
          required: ["options"],
        },
      },
    });
    const text = response.text;

    const data = JSON.parse(text);

    res.json({
      result: data.options,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Generate Title
export const generateTitle = async (req, res) => {
  try {
    const { content } = req.body;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a short, meaningful title (maximum 6 words) for the following note:

${content}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            title: {
              type: "string",
              description: "A short title summarizing the note.",
            },
          },
          required: ["title"],
        },
      },
    });

    const data = JSON.parse(response.text);
    // console.log(data.title);

    res.json({
      result: data.title,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Weather Advice
export const weatherAdvice = async (req, res) => {
  try {
    const { temperature, humidity, condition } = req.body;

    const prompt = `
Temperature: ${temperature}°C
Humidity: ${humidity}%
Condition: ${condition}

Give:
1. Clothing suggestion
2. Outdoor activity suggestion
3. Health tip

Return only 3 bullet points.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.json({
      result: response.text,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
