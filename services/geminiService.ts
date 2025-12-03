import { GoogleGenAI, Type } from "@google/genai";
import { Product, SocialContent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const socialContentSchema = {
  type: Type.OBJECT,
  properties: {
    instagram: {
      type: Type.OBJECT,
      properties: {
        caption: { type: Type.STRING, description: "Engaging caption starting DIRECTLY with product name. Formatted with line breaks." },
        hashtags: { type: Type.ARRAY, items: { type: Type.STRING }, description: "10-15 relevant hashtags." }
      }
    },
    facebook: {
      type: Type.OBJECT,
      properties: {
        post: { type: Type.STRING, description: "Engaging post copy starting DIRECTLY with product name. Formatted with line breaks." }
      }
    },
    youtube: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING, description: "SEO optimized, click-worthy title for YouTube Shorts/Video." },
        description: { type: Type.STRING, description: "Intuitive description including Product Name, Price, direct Link, and key features." }
      }
    },
    tiktok: {
      type: Type.OBJECT,
      properties: {
        caption: { type: Type.STRING, description: "Short, punchy caption starting DIRECTLY with product name." },
        tags: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Trending tags." }
      }
    },
    videoOverlay: {
      type: Type.OBJECT,
      properties: {
        brand: { type: Type.STRING, description: "The Brand Name of the product (e.g. 'Robert La Roche', 'Gucci')." },
        headline: { type: Type.STRING, description: "A catchy descriptive phrase or sentence defining the product vibe. Allow 3-6 words (e.g. 'The Modern Classic Frame')." },
        subtext: { type: Type.STRING, description: "A specific key feature or secondary phrase (e.g. 'With Blue Light Filter')." }
      }
    },
    strategyNote: { type: Type.STRING, description: "A brief 1-sentence tip on how to market this specific product." }
  }
};

export const generateContent = async (product: Product): Promise<SocialContent | null> => {
  try {
    const formatPrice = (price: string) => {
      const num = parseFloat(price.toString().replace(/[^0-9.]/g, ''));
      return isNaN(num) ? price : num.toLocaleString('en-NG');
    };

    const formattedSalePrice = formatPrice(product.salePrice);
    const formattedRegPrice = formatPrice(product.regularPrice);

    const prompt = `
      You are an expert Social Media Content Manager and SEO Specialist for a Nigerian luxury e-commerce brand called 'Baawa'.
      
      Product Details:
      Name: ${product.name}
      Brand: ${product.brand}
      Price: ₦${formattedSalePrice} (Regular: ₦${formattedRegPrice})
      Link: ${product.link}
      Description: ${product.shortDescription}
      
      Task:
      Generate social media content for this product.
      
      CRITICAL GUIDELINES FOR CAPTIONS:
      1. **NO INTRO FLUFF**: Start sentences DIRECTLY with the Product Name or details.
      2. **FORMATTING**: Use DOUBLE LINE BREAKS between paragraphs.
      3. **EMOJIS**: Use A LOT of emojis 🚀💎✨🇳🇬.
      4. **TONE**: Luxurious, direct, and engaging for Nigeria.
      
      CRITICAL GUIDELINES FOR YOUTUBE:
      - Title: Catchy, SEO-friendly, includes brand name.
      - Description: MUST be intuitive and organized. 
        - **MANDATORY**: Include the specific PRICE (₦${formattedSalePrice}) and the PRODUCT LINK (${product.link}) clearly in the text.
        - Structure: Hook -> Features -> Price/Link -> Call to Action.
      
      CRITICAL GUIDELINES FOR VIDEO OVERLAYS (TEXT STICKERS):
      - **Overlay 1 (Brand)**: MUST be the specific Brand Name (e.g., "Gucci", "Cartier", "Emporio Armani").
      - **Overlay 2 (Headline)**: A short sentence or group of words describing the item. Not just 1 word. 
        - Example: "Premium Optical Frame", "The Modern Classic Frame", "Europe Edition - Premium".
      - **Overlay 3 (Subtext)**: A key feature or secondary attribute.
        - Example: "With Blue Light Filter", "Anti-Scratch Lens".
      
      Channel Specifics:
      1. Instagram: Visual focus, heavy emoji use.
      2. Facebook: Informative, shareable.
      3. TikTok: Extremely short, viral hooks.
      4. YouTube: Search optimized, informative description with links.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: socialContentSchema,
        thinkingConfig: { thinkingBudget: 1024 }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as SocialContent;
    }
    return null;

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};