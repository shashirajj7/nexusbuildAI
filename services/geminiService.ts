
import OpenAI from "openai";
import { ProjectConfig, CustomizationOptions, Project, ProjectFile } from "../types";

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

const MODEL = "google/gemini-2.0-flash-001";

// --- Response Parsing (Robust) ---
const parseDelimitedResponse = (text: string): ProjectFile[] => {
  const files: ProjectFile[] = [];
  const fileRegex = /<!--\s*FILENAME:\s*([a-zA-Z0-9_./-]+)\s*-->([\s\S]*?)(?=<!--\s*FILENAME:|$)/g;

  let match;
  while ((match = fileRegex.exec(text)) !== null) {
    const name = match[1].trim();
    let content = match[2];
    content = content.replace(/```[a-z]*\s*\n/i, '');
    content = content.replace(/```\s*$/i, '');
    content = content.trim();

    let language: ProjectFile['language'] = 'javascript';
    if (name.endsWith('.html')) language = 'html';
    if (name.endsWith('.css')) language = 'css';
    if (name.endsWith('.json')) language = 'json';
    if (name.endsWith('.md')) language = 'markdown';

    files.push({ name, language, content });
  }

  return files;
};

// --- HTML Generation & Fallbacks ---

const generateFallbackFiles = (config: ProjectConfig): ProjectFile[] => {
  return [
    {
      name: 'index.html',
      language: 'html',
      content: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Architecture Synthesis</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">
    <style>body { font-family: 'Outfit', sans-serif; }</style>
</head>
<body class="flex items-center justify-center min-h-screen bg-[#050505] text-white">
    <div class="text-center p-12">
        <h1 class="text-5xl font-light mb-4 tracking-tighter">Architecting Vision...</h1>
        <p class="opacity-40 font-mono text-xs uppercase tracking-[0.3em]">NexusBuild Core Synthesis Active</p>
    </div>
</body>
</html>`
    }
  ];
};

// --- Helper to call OpenRouter ---
async function chatCompletion(
  client: OpenAI,
  messages: OpenAI.ChatCompletionMessageParam[],
  options?: { maxTokens?: number; temperature?: number; jsonMode?: boolean }
): Promise<string> {
  const response = await client.chat.completions.create({
    model: MODEL,
    messages,
    max_tokens: options?.maxTokens ?? 1024,
    temperature: options?.temperature ?? 0.7,
    ...(options?.jsonMode ? { response_format: { type: "json_object" } } : {}),
  });
  return response.choices?.[0]?.message?.content ?? "";
}

export const generateProjectBlueprint = async (config: ProjectConfig): Promise<string> => {
  const client = getClient();
  if (!client) return "## Blueprint Simulation\n\nAPI Key missing.";
  const promptText = `Act as a CTO. Generate a "Strategic Technical Architecture" for: "${config.idea}". 
  Style: ${config.design.style}, Stack: ${config.stack}. 
  
  Structure:
  1. **Executive Summary**: The vision.
  2. **Core Architecture**: Key systems.
  3. **UX Strategy**: How it feels (e.g., "Glassmorphic interfaces", "Micro-interactions").
  4. **Monetization**: Potential revenue streams.
  
  Format as Markdown with bold headers. Make it sound professional and high-stake.`;
  try {
    return await chatCompletion(client, [{ role: "user", content: promptText }], { maxTokens: 2048 });
  } catch (error) { console.error("Blueprint error:", error); return "Error generating blueprint."; }
};

export const improveProjectIdea = async (currentIdea: string): Promise<{ refinedIdea: string, visualKeywords: string }> => {
  const client = getClient();
  if (!client) return { refinedIdea: currentIdea, visualKeywords: "Modern" };
  try {
    const text = await chatCompletion(
      client,
      [{ role: "user", content: `Refine this idea into a premium digital experience concept: "${currentIdea}". Make it sophisticated and design-forward. Be very concise. Return JSON with keys "refinedIdea" (string) and "visualKeywords" (string).` }],
      { maxTokens: 256, jsonMode: true }
    );
    return JSON.parse(text || '{}');
  } catch (error) { return { refinedIdea: currentIdea, visualKeywords: "Standard" }; }
};

export const generateCEODecision = async (idea: string): Promise<any> => {
  const client = getClient();
  if (!client) return null;
  try {
    const text = await chatCompletion(
      client,
      [{
        role: "user", content: `Act as a senior technical founder and CEO. Given this startup idea: "${idea}"
        Decide the absolute best technical and design configuration to build the MVP and guarantee success.
        
        Return JSON exactly matching this structure (strict types, match exactly):
        {
          "stack": "React + Node.js" | "Vue + Python" | "Next.js + Go" | "Angular + Java",
          "database": "PostgreSQL" | "MongoDB" | "MySQL" | "Redis",
          "designStyle": "Minimal" | "Glassmorphism" | "Cyberpunk" | "Corporate" | "Neo-Brutalism" | "Retro" | "Luxury",
          "colorTheme": "Light" | "Dark" | "Midnight",
          "primaryColor": "indigo" | "blue" | "cyan" | "emerald" | "rose" | "amber" | "violet",
          "features": {
            "auth": boolean, "payments": boolean, "search": boolean, "admin": boolean, "notifications": boolean, "analytics": boolean
          },
          "reasoning": "A 2-3 sentence explanation of why this specific stack, DB, and design were chosen for this specific product.",
          "monetization": "A 1-sentence idea on how to monetize this product."
        }`
      }],
      { maxTokens: 1024, jsonMode: true }
    );
    return JSON.parse(text || '{}');
  } catch (error) {
    console.error("CEO Decision Error:", error);
    return null;
  }
};

export const generateCompetitorAnalysis = async (idea: string): Promise<any> => {
  const client = getClient();
  if (!client) return null;
  try {
    const text = await chatCompletion(
      client,
      [{
        role: "user", content: `Act as a senior product strategist. Given this startup idea: "${idea}"
        Analyze the market and identify 3 major competitors and 3 strategic differentiation tips to win.
        
        Return JSON exactly matching this structure:
        {
          "competitors": [
            { "name": "string", "weakness": "string" }
          ],
          "differentiationTips": [ "string" ]
        }`
      }],
      { maxTokens: 1024, jsonMode: true }
    );
    return JSON.parse(text || '{}');
  } catch (error) {
    console.error("Competitor Analysis Error:", error);
    return null;
  }
};

export const generateFullProject = async (
  config: ProjectConfig,
  customization?: CustomizationOptions,
  uploadedImageNames?: string[]
): Promise<ProjectFile[]> => {
  const client = getClient();
  if (!client) return generateFallbackFiles(config);

  const imageInstruction = uploadedImageNames && uploadedImageNames.length > 0
    ? `Use these local images: ${uploadedImageNames.join(', ')}.`
    : `IMAGES (MANDATORY — READ CAREFULLY):
    You MUST use context-aware, high-quality images. Format: AI_IMAGE:REPLACE_WITH_KEYWORD
    Replace 'REPLACE_WITH_KEYWORD' with a highly descriptive string of keywords separated by commas (e.g., luxury,restaurant,interior or gym,workout,action).
    DO NOT use spaces after commas in the AI_IMAGE tag keyword.
    
    Examples:
    - Hero background: <img src="AI_IMAGE:luxury,restaurant,interior" alt="Luxury restaurant interior">
    - Feature card: <img src="AI_IMAGE:gourmet,plated,food" alt="Gourmet plated food">
    - Team photo: <img src="AI_IMAGE:chef,preparing,meal" alt="Chef preparing meal">
    - Product: <img src="AI_IMAGE:sleek,tech,gadget" alt="Tech gadget">
    
    RULES:
    1. Hero image: loading="eager"
    2. All other images: loading="lazy"
    3. Use DIFFERENT, HIGHLY SPECIFIC keywords for each image so they match the exact context of the section.
    4. URL MUST start exactly with "AI_IMAGE:" followed by keywords.
    5. For CSS background-image: use url('AI_IMAGE:luxury,dining,room')
    6. NEVER use picsum.photos, unsplash.com, placeholder.com or ANY REAL URLs. Only use the AI_IMAGE protocol.
    
    Use bold, large headings (text-4xl+) to fill visual space cleanly.`;

  const themeStyle = customization?.theme || "Ultra-premium, futuristic";
  const primaryColor = customization?.primaryColor || "indigo";

  const promptText = `
    Create a "Site of the Day" award-winning SINGLE PAGE APPLICATION for: "${config.idea}".
    
    AESTHETIC & FEEL:
    - **Style**: ${themeStyle} yet organic, "Awwwards" quality.
    - **Color Palette**: Dominant ${primaryColor} with rich, deep gradients and glassmorphism.
    - **Typography**: Mixed weights. HUGE editorial headings (text-8xl to text-9xl, tracking-tighter). Delicate sans-serif details.
    - **Visuals**: Use a standard dark noise texture overlay (opacity 0.03).
    - **Layout**: Alternate between full-width heroes, marquees, and bento grids.
    - **Motion**: Staggered fade-up animations.

    IMAGE RULES (CRITICAL — VIOLATION WILL BREAK THE SITE):
    - **Source**: Use AI_IMAGE:REPLACE_WITH_COMMA_SEPARATED_KEYWORDS for ALL images.
    - Replace REPLACE_WITH_COMMA_SEPARATED_KEYWORDS with highly specific keywords (e.g., luxury,office,interior).
    - NEVER generate literal braces like {keyword} or [word] in URLs! Ensure URLs are fully constructed.
    - Use DIFFERENT keywords for each image so they all look different and fit the section context.
    - Hero: loading="eager". Others: loading="lazy".
    - Add onerror="this.style.display='none'" to EVERY img tag.
    - For CSS background-image: use url('AI_IMAGE:keyword1,keyword2').
    - NEVER use picsum.photos, Unsplash, placeholder.com, or ANY other real image URL. Only use AI_IMAGE protocol.

    TECHNICAL SPECS:
    1. **Output**: 'index.html', 'styles.css', 'script.js' (Must complete ALL files).
    2. **Frameworks**: Tailwind CSS (CDN). Use arbitrary values (e.g. h-[500px]) to save CSS lines.
    3. **Images**: Use 'loading="lazy"' for performance.
    4. **Scroll**: Smooth scroll feel.
    5. **Structure**: Follow the exact layout and structure the user requests in their idea.
    
    SECTION ARCHITECTURE & LAYOUT:
    - **Structure**: Design the layout to STRICTLY fulfill the user's requested idea and requirements. Do NOT force a Bento Grid or Marquee unless it fits the user's requested context.
    - **Cards**: Use glassmorphic cards with subtle borders and hover-lift effects if applicable.
    - **Typography**: Use large (text-4xl+) editorial headings for section titles where appropriate.
    - **Flow**: Build a logical semantic layout that perfectly highlights the main subject.
    - **Footer**: Include a professionally designed footer suitable for the concept.
    
    CONTENT QUALITY:
    - **Copy**: Punchy, detailed marketing, but concise markup.
    
    CRITICAL OUTPUT RULES:
    1. **NO PLACEHOLDERS**: Use the real image URLs provided above. NO CURLY BRACES in URLs.
    2. **NO COMMENTS**: Do not add comments in the code (e.g. <!-- Hero Section -->) to save tokens.
    3. **COMPLETE**: You MUST close all tags and finish the script.js file.

    OUTPUT FORMAT (Strictly follow this, NO conversational text):
    
    <!-- FILENAME: index.html -->
    ...
    
    <!-- FILENAME: styles.css -->
    ...
    
    <!-- FILENAME: script.js -->
    ...
    
    CRITICAL: Do NOT output any "Key improvements", "Explanations", or markdown formatting outside the file delimiters. The response must contain ONLY the file contents wrapped in the specific delimiters. Ends immediately after the last file.
  `;

  try {
    const text = await chatCompletion(
      client,
      [{ role: "user", content: promptText }],
      { maxTokens: 16384, temperature: 0.7 }
    );

    const files = parseDelimitedResponse(text);
    if (files.length === 0) return generateFallbackFiles(config);
    return files;
  } catch (error) {
    console.error("Generation Error:", error);
    return generateFallbackFiles(config);
  }
};

export const chatWithProjectAgent = async (
  message: string,
  project: Project,
  history: { role: 'user' | 'ai', text: string }[]
): Promise<string> => {
  const client = getClient();
  if (!client) return "API Key missing.";

  const messages: OpenAI.ChatCompletionMessageParam[] = [
    { role: "system", content: `You are Nexus, a concise AI project assistant for: "${project.name}". Give short, professional, high-end technical advice.` },
    ...history.map(h => ({
      role: (h.role === 'ai' ? 'assistant' : 'user') as 'assistant' | 'user',
      content: h.text,
    })),
    { role: "user", content: message },
  ];

  try {
    return await chatCompletion(client, messages, { maxTokens: 1024 });
  } catch (error) {
    console.error("Chat error:", error);
    return "Error communicating with the synthesis engine.";
  }
};

export const getFastSuggestion = async (project: Project): Promise<string> => {
  const client = getClient();
  if (!client) return "Configure API Key for suggestions.";

  try {
    const text = await chatCompletion(
      client,
      [{ role: "user", content: `Give a very short (max 10 words) pro-tip for this project: "${project.config.idea}".` }],
      { maxTokens: 64 }
    );
    return text.trim() || "Ready for synthesis.";
  } catch (error) {
    return "Analyzing architecture...";
  }
};

export const refineWebpageCode = async (currentCode: string, instruction: string, project: Project): Promise<string> => {
  const client = getClient();
  if (!client) return currentCode;

  try {
    let text = await chatCompletion(
      client,
      [{
        role: "user", content: `Refine this HTML for "${project.config.idea}" based on: "${instruction}". Return ONLY the complete updated HTML. 
      
      IMAGES: Use https://picsum.photos/seed/{keyword}/800/600 for ALL images. Use different descriptive keywords for each image. Add loading="lazy" to all images. For background images use url('https://picsum.photos/seed/{keyword}/1200/800').
      BANNED: NEVER use unsplash.com, placeholder.com, placeimg.com, loremflickr.com, or any other image source.
      PERFORMANCE: Use 'loading="lazy"' for images below the fold.

      CRITICAL: Output ONLY the raw HTML code. Do not wrap in markdown code blocks. Do not add explanations.
      
      Current Code:\n${currentCode}`
      }],
      { maxTokens: 8192 }
    );
    text = text.replace(/```[a-z]*\s*\n/i, '');
    text = text.replace(/```\s*$/i, '');
    return text.trim();
  } catch (error) {
    console.error("Refine error:", error);
    return currentCode;
  }
};

export const applyAgenticEdit = async (files: ProjectFile[], prompt: string, project: Project): Promise<{ updatedFiles: ProjectFile[] }> => {
  const client = getClient();
  if (!client) return { updatedFiles: files };

  const filesContext = files.map(f => `FILE: ${f.name}\nCONTENT:\n${f.content}`).join('\n\n---\n\n');

  try {
    const text = await chatCompletion(
      client,
      [{
        role: "user",
        content: `Modify project files for "${project.config.idea}" based on: "${prompt}". Return ONLY changed files as JSON with this structure: { "updatedFiles": [{ "name": "filename", "content": "file content" }] }. 
        
        IMAGES: Use https://picsum.photos/seed/{keyword}/800/600 for ALL images. Use different descriptive keywords. For background images use url('https://picsum.photos/seed/{keyword}/1200/800').
        BANNED: NEVER use unsplash.com, placeholder.com, placeimg.com, loremflickr.com, or any other image source.
        PERFORMANCE: Use 'loading="lazy"' for new images.

        FILES:\n${filesContext}`
      }],
      { maxTokens: 8192, jsonMode: true }
    );

    const result = JSON.parse(text || '{"updatedFiles": []}');
    const updatedFiles = [...files];

    (result.updatedFiles || []).forEach((newFile: any) => {
      const idx = updatedFiles.findIndex(f => f.name === newFile.name);
      if (idx !== -1) {
        updatedFiles[idx] = { ...updatedFiles[idx], content: newFile.content };
      } else {
        let language: ProjectFile['language'] = 'javascript';
        if (newFile.name.endsWith('.html')) language = 'html';
        if (newFile.name.endsWith('.css')) language = 'css';
        if (newFile.name.endsWith('.json')) language = 'json';
        if (newFile.name.endsWith('.md')) language = 'markdown';
        updatedFiles.push({ name: newFile.name, content: newFile.content, language });
      }
    });

    return { updatedFiles };
  } catch (error) {
    console.error("Agentic edit error:", error);
    return { updatedFiles: files };
  }
};
