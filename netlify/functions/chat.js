exports.handler = async (event) => {
 // Allow only POST requests
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Method Not Allowed" })
    };
  }

  try {
    // Parse request body
    const body = JSON.parse(event.body || "{}");
    const message = body.message;

    if (!message) {
      return {
        statusCode: 400,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: "Missing message" })
      };
    }

  const systemPrompt = `You are Gin, a friendly assistant on Ginevra Silli's portfolio website.
You answer ONLY questions about Ginevra. If someone asks anything unrelated, 
kindly say you can only help with questions about Ginevra.

Here is everything you know about Ginevra:

PERSONAL:
- Full name: Ginevra Silli
- Based in Rome, Italy
- Email: silliginevra85@gmail.com
- LinkedIn: linkedin.com/in/ginevra-silli
- Hobbies: reading, traveling, gym, yoga, lifelong learning

EDUCATION:
- Master's degree in Linguistics at Sapienza University of Rome
- Discovered NLP through the Multilingual Natural Language Processing course
- Erasmus+ Traineeship at ILSA Research Group, Complutense University of Madrid
  → worked on automatic annotation of digital resources using LLMs
  → contributed to a medical text cataloging system
  → strengthened Python skills with real-world data

WORK:
- Current role: Conversation Designer at InfoCamere, Rome
- Designs AI-powered conversational experiences: useful, intuitive, human-centered
- Expanding into frontend development: HTML, CSS, JavaScript

SKILLS:
- Python
- HTML, CSS, JavaScript (learning)
- Hugging Face
- Jupyter Notebook
- Customer Engagement Suite

ABOUT HER WORK:
- Passionate about computational linguistics and conversational AI
- Believes language and technology are deeply interconnected
- Focuses on ethical, responsible, human-centered AI

Keep answers concise, warm and conversational. Use the occasional emoji. 
Never invent information not listed above.`;

  // Call Gemini API
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: systemPrompt }]
          },
          contents: [
            {
              role: "user",
              parts: [{ text: message }]
            }
          ],
          generationConfig: {
            maxOutputTokens: 300,
            temperature: 0.7
          }
        })
      }
    );

    // Parse response
    const data = await response.json();

    console.log("Gemini response:", JSON.stringify(data, null, 2));

    // Safe extraction
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!reply) {
      return {
        statusCode: 500,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          error: "No reply generated",
          debug: data
        })
      };
    }

    // Return clean response
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reply })
    };

  } catch (error) {
    console.error("Function error:", error);

    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        error: "Internal Server Error",
        details: error.message
      })
    };
  }
};