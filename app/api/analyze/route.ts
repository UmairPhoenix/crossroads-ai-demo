import { z } from "zod";
import Groq from "groq-sdk";

const propertySchema = z.object({
  address: z.string().nullable(),
  zipCode: z.string().nullable(),
  lotSize: z.union([z.string(), z.number()]).nullable(),
  landValue: z.string().nullable(),
  aboveGroundGLA: z.union([z.string(), z.number()]).nullable(),
  salePrice: z.string().nullable(),
  saleDate: z.string().nullable(),
  yearBuilt: z.union([z.string(), z.number()]).nullable(),
  condition: z.string().nullable(),
  quality: z.string().nullable(),
});

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text) {
      return Response.json({ error: "No text provided" }, { status: 400 });
    }

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `
You are an expert real estate appraisal extraction AI.
Extract the following fields ONLY:

- address
- zipCode
- lotSize
- landValue (if not provided, return null)
- aboveGroundGLA
- salePrice (if not provided, return null)
- saleDate (if not provided, return null)
- yearBuilt
- condition
- quality

Rules:
- Always return VALID JSON.
- If a field does not exist in the text, return null.
- Numbers or strings are BOTH acceptable.
`,
        },
        {
          role: "user",
          content: `Extract property details from this appraisal report:

${text}`,
        },
      ],
      temperature: 0,
    });

    const raw = completion.choices[0].message?.content || "{}";

    const result = propertySchema.safeParse(JSON.parse(raw));

    if (!result.success) {
      console.error("Zod error:", result.error);
      return Response.json(
        { error: "AI returned invalid structure", raw },
        { status: 500 }
      );
    }

    return Response.json({ result: result.data });
  } catch (error) {
    console.error("AI Analysis error:", error);
    return Response.json({ error: "Failed to analyze text" }, { status: 500 });
  }
}
