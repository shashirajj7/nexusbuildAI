import OpenAI from "openai";
import { getIndustryImageThemes } from "./industryImageMap";

const getClient = (): OpenAI | null => {
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) return null;
    return new OpenAI({
        baseURL: "https://openrouter.ai/api/v1",
        apiKey,
        dangerouslyAllowBrowser: true,
        defaultHeaders: {
            "HTTP-Referer": window.location.origin,
            "X-Title": "NexusBuild AI",
        },
    });
};

export async function generateImageKeywords(projectIdea: string): Promise<string[]> {
    try {
        const ai = getClient();
        if (!ai) return getIndustryImageThemes(projectIdea);

        const response = await ai.chat.completions.create({
            model: "google/gemini-2.0-flash-001",
            messages: [
                {
                    role: "system",
                    content: "You are an expert art director. Given a project idea, generate 5 to 10 highly specific, descriptive Unsplash image search keywords (e.g., 'luxury restaurant interior', 'gourmet plated food'). Return ONLY a valid JSON array of strings, nothing else."
                },
                {
                    role: "user",
                    content: projectIdea
                }
            ]
        });

        const content = response.choices[0]?.message?.content || "";
        // Extract JSON array
        const match = content.match(/\[\s*".*?"\s*(?:,\s*".*?"\s*)*\]/s);
        if (match) {
            const keywords = JSON.parse(match[0]);
            if (Array.isArray(keywords) && keywords.length > 0) {
                return keywords;
            }
        }
    } catch (error) {
        console.warn("Failed to generate image keywords via AI, using fallback industry map.", error);
    }

    return getIndustryImageThemes(projectIdea);
}
