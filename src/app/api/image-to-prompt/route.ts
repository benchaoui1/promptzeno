import { NextResponse } from "next/server";

const maxImageSize = 10 * 1024 * 1024;

type PromptPayload = {
  caption: string;
  concept: string;
  prompt: string;
  source: "text" | "vision";
};

type PromptMode = "design" | "general" | "json" | "structured";

const modeInstructions: Record<PromptMode, string> = {
  design:
    "Optimize for graphic design and campaign production. Include layout direction, typography mood, color palette, composition, asset hierarchy, background treatment, and export-ready creative notes.",
  general:
    "Optimize for a polished, copy-ready image generation prompt in one premium paragraph with strong visual detail and commercial polish.",
  json:
    "Optimize for automation. The prompt value should read like a compact JSON-style production object while still being a string: include fields for subject, composition, lighting, camera, palette, style, output_use, and negative_prompt.",
  structured:
    "Optimize for structured creative direction. Make the prompt easy to scan with explicit clauses for subject, composition, lighting, camera/framing, style, quality cues, and negative prompt."
};

function normalizeMode(value: string): PromptMode {
  if (value === "design" || value === "json" || value === "structured") return value;
  return "general";
}

function extractJson(text: string, source: PromptPayload["source"]): PromptPayload | null {
  const match = text.match(/\{[\s\S]*\}/);
  if (!match) return null;

  try {
    const parsed = JSON.parse(match[0]) as Partial<PromptPayload>;

    if (!parsed.prompt || !parsed.caption || !parsed.concept) return null;

    return {
      caption: parsed.caption,
      concept: parsed.concept,
      prompt: parsed.prompt,
      source
    };
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const image = formData.get("image");
    const style = String(formData.get("style") || "Cinematic");
    const mode = normalizeMode(String(formData.get("mode") || "general"));
    const notes = String(formData.get("notes") || "").trim();
    const text = String(formData.get("text") || "").trim();
    const hasImage = image instanceof File;

    if (!hasImage && !text) {
      return NextResponse.json({ error: "Image file or text brief is required." }, { status: 400 });
    }

    if (hasImage && !image.type.startsWith("image/")) {
      return NextResponse.json({ error: "Please upload a valid image file." }, { status: 400 });
    }

    if (hasImage && image.size > maxImageSize) {
      return NextResponse.json({ error: "Image must be under 10 MB." }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        {
          code: "VISION_API_KEY_MISSING",
          error:
            "AI generation is not connected yet. Add OPENAI_API_KEY to .env.local and restart the server to generate accurate prompts from customer inputs."
        },
        { status: 503 }
      );
    }

    let dataUrl = "";

    if (hasImage) {
      const arrayBuffer = await image.arrayBuffer();
      const base64 = Buffer.from(arrayBuffer).toString("base64");
      dataUrl = `data:${image.type};base64,${base64}`;
    }

    const model = process.env.OPENAI_VISION_MODEL || "gpt-4o-mini";
    const taskText = hasImage
      ? `Generate a premium ${style} creative prompt from this image. ${
          notes ? `User context to respect: ${notes}` : "No extra context was provided."
        } Output mode: ${modeInstructions[mode]} The JSON prompt value should be a polished prompt that a customer can copy directly into an image-generation model. Include a final phrase beginning with "Negative prompt:" inside the prompt value. Return JSON only.`
      : `Generate a premium ${style} creative prompt from this written source brief. Source brief: """${text}""" ${
          notes ? `User context to respect: ${notes}` : "No extra context was provided."
        } Output mode: ${modeInstructions[mode]} Do not claim an image was uploaded or analyzed. Build a copy-ready prompt, caption and concept from the written idea only. Include a final phrase beginning with "Negative prompt:" inside the prompt value. Return JSON only.`;
    const userContent = hasImage
      ? [
          {
            text: taskText,
            type: "text"
          },
          {
            image_url: {
              url: dataUrl
            },
            type: "image_url"
          }
        ]
      : taskText;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      body: JSON.stringify({
        messages: [
          {
            content:
              "You are Promptzeno, a premium AI SaaS prompt-generation engine for creators, designers, e-commerce brands, and marketing teams. Return only valid JSON with keys: prompt, caption, concept. When an image is provided, analyze the visible image carefully and make the prompt accurately describe the actual visible subject, pose/action, visible clothing/product/object details, readable text when visible, setting/environment, composition, camera angle, lens/framing, lighting direction, color palette, material/texture details, mood, styling, background treatment, quality cues, and a short negative-prompt clause. When only text is provided, transform the written idea into a production prompt without pretending visual analysis occurred. Do not invent fake brands, fake claims, prohibited claims, or unseen details. If the input contains a logo, artwork, or text, describe what is visible neutrally without claiming official affiliation.",
            role: "system"
          },
          {
            content: userContent,
            role: "user"
          }
        ],
        model,
        response_format: {
          json_schema: {
            name: "promptzeno_image_prompt",
            schema: {
              additionalProperties: false,
              properties: {
                caption: {
                  description: "A concise commercial caption inspired by the uploaded image.",
                  type: "string"
                },
                concept: {
                  description: "A practical creative concept or campaign direction based on the uploaded image.",
                  type: "string"
                },
                prompt: {
                  description:
                    "A copy-ready image-generation prompt. It must accurately describe the image and include a final phrase beginning with 'Negative prompt:'.",
                  type: "string"
                }
              },
              required: ["prompt", "caption", "concept"],
              type: "object"
            },
            strict: true
          },
          type: "json_schema"
        },
        temperature: mode === "json" ? 0.28 : 0.48
      }),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      method: "POST"
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          code: "VISION_API_UNAVAILABLE",
          error: "Vision AI could not analyze this image right now. Please check the API key, model access, and billing status."
        },
        { status: 502 }
      );
    }

    const data = (await response.json()) as {
      choices?: Array<{
        message?: {
          content?: string;
        };
      }>;
    };
    const content = data.choices?.[0]?.message?.content || "";
    const generated = extractJson(content, hasImage ? "vision" : "text");

    if (!generated) {
      return NextResponse.json(
        {
          code: "VISION_RESPONSE_INVALID",
          error: "Vision AI returned an invalid response. Please try again."
        },
        { status: 502 }
      );
    }

    return NextResponse.json(generated);
  } catch (error) {
    return NextResponse.json({ error: "Could not generate a prompt from this image." }, { status: 500 });
  }
}
