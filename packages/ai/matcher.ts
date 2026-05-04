import OpenAI from "openai";
import products from "@data/msrp/products.json";

const client = new OpenAI({ apiKey: process.env.OPENAI_KEY });

export async function matchProduct(title: string) {
  const res = await client.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [{
      role: "user",
      content: `
Match this listing to product ID.

PRODUCTS:
${JSON.stringify(products)}

LISTING:
${title}

Return JSON:
{ product_id, confidence }
`
    }]
  });

  return JSON.parse(res.choices[0].message.content || "{}");
}
