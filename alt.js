import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  try {
    const { imageUrl } = JSON.parse(req.body);

    // Ask GPT-4 Vision to describe the image
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",  // vision-capable model
      messages: [
        {
          role: "system",
          content: "You generate concise alt text for accessibility."
        },
        {
          role: "user",
          content: [
            { type: "text", text: "Describe this image for visually impaired users." },
            { type: "image_url", image_url: imageUrl }
          ]
        }
      ],
    });

    const altText = response.choices[0].message.content;
    res.status(200).json({ alt: altText });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
