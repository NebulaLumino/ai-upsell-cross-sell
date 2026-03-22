import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "sk-48987c1a1dc246ecb1b52a01647e8b16",
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(req: NextRequest) {
  try {
    const { productsInCart, purchaseHistory, catalogCategories, marginPerProduct, seasonality } =
      await req.json();

    const prompt = `You are an expert e-commerce merchandising strategist. Generate upsell and cross-sell recommendations based on:

- Products in Cart: ${productsInCart}
- Customer Purchase History: ${purchaseHistory}
- Catalog Categories: ${catalogCategories}
- Margin Per Product: ${marginPerProduct}
- Seasonality: ${seasonality}

Create a comprehensive recommendations package including:
1. Bundle Pairing Recommendations (3-5 specific product pairings)
   - Primary product + recommended add-on
   - Pricing strategy (bundle discount recommendation)
   - Expected margin impact
2. Cross-sell Sequencing Strategy:
   - At checkout (in-cart recommendations)
   - Post-purchase (order confirmation page)
   - Email follow-up sequence
3. Copy for Upsell Prompts (title + description for each recommendation)
4. Projected AOV (Average Order Value) Increase Estimate
5. Implementation Notes (placement, timing, personalization rules)
6. Products to Avoid Pairing (negative recommendations)

Format as a well-structured markdown document with specific, actionable recommendations.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are an expert e-commerce merchandising strategist. Create data-driven upsell and cross-sell recommendations.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.6,
      max_tokens: 2500,
    });

    const generatedContent =
      completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ result: generatedContent });
  } catch (error: unknown) {
    console.error("Error generating upsell recommendations:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate recommendations" },
      { status: 500 }
    );
  }
}
