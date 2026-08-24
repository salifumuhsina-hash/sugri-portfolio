export interface PromptKitItem {
  id: string;
  title: string;
  category: string;
  description: string;
  promptText: string;
  howToUse: string;
  estimatedEarnings: string;
}

export const AI_STUDIO_MASTER_PROMPT = `Create a world-class, high-converting one-page portfolio website for SALIFU UMAR MUHSINA SUGRI, a Digital Solutions Specialist and Graphic Designer based in Tamale, Ghana. 

The website must be visually stunning, fast-loading, mobile-friendly, and specifically structured to convert local business owners (retail shops, food restaurants, schools, NGOs, agribusinesses) and international clients into paying customers.

Core Specifications:
1. Header & Identity:
   - Name: Salifu Umar Muhsina Sugri
   - Role: Digital Solutions Specialist | Graphic & Brand Designer | Excel Automation Consultant
   - Location: Tamale, Northern Region, Ghana (Available for On-Site & Remote Projects)
   - Direct Contact Badge: Fast response via Email (salifumuhsina@gmail.com) and WhatsApp/Call (+233 53 635 6962 / 0536356962)

2. Three High-Demand Local Business Services:
   - Service 1: Commercial Graphic Design & Brand Printables (High-impact promotional flyers, restaurant menus, official certificates with Ghana emblem & shapes, product catalogs/books, and event posters).
   - Service 2: Business Excel Automation & Bookkeeping (Custom daily sales trackers, autofill inventory models, profit margin formulas, formal business letters/invoices, and executive PowerPoint decks).
   - Service 3: AI Content Creation & Digital Setup (AI-generated video ads/reels for TikTok & Instagram, AI commercial imagery, creator profile conversion, Google Workspace setup, and cybersecurity password audits).

3. Interactive Showcase Sections:
   - Filterable Portfolio Gallery (Flyers, Websites, AI Media & Video Promos, Excel Spreadsheets).
   - Interactive Live Excel Calculator Demo directly on the page showing auto-sum formulas and margin calculations.
   - Interactive Instant Quote Builder in Ghana Cedis (GHS) & USD ($).
   - Direct Email Contact Form sending inquiries to salifumuhsina@gmail.com with instant mailto, WhatsApp direct chat action, and copyable summary.
   - Internet Safety & Password Strength checker widget demonstrating cybersecurity literacy.

Design Aesthetic:
- Clean, modern layout with sophisticated warm charcoal/slate backdrop, Ghanaian golden amber accents, and crisp emerald highlights.
- Clear visual hierarchy, fluid animations using Motion, responsive touch targets, and zero fluff.`;

export const FREELANCE_PROMPTS: PromptKitItem[] = [
  {
    id: 'ai-studio-portfolio-prompt',
    title: 'Google AI Studio Portfolio Master Prompt',
    category: 'Website Building',
    description: 'The complete prompt you can paste into Google AI Studio to build or rebuild your entire portfolio application from scratch anytime.',
    promptText: AI_STUDIO_MASTER_PROMPT,
    howToUse: 'Paste directly into Google AI Studio Build prompt box when starting a new applet.',
    estimatedEarnings: 'GHS 800 - 2,500 per client website built'
  },
  {
    id: 'flyer-design-prompt',
    title: 'AI Commercial Flyer & Ad Copy Generator',
    category: 'Graphic Design',
    description: 'Generates compelling marketing copy, layout structure, color palettes, and headline hooks for local businesses in Ghana.',
    promptText: `Act as a top-tier commercial marketing and graphic design consultant for small businesses in Ghana. 

I am designing a marketing flyer for [INSERT BUSINESS TYPE, e.g., a fast food restaurant in Tamale / beauty salon in Northern Ghana]. 
Business Name: [INSERT NAME]
Key Offer: [INSERT OFFER, e.g., 20% discount on opening day / New wedding makeup packages]
Target Audience: [INSERT AUDIENCE, e.g., Youth and families in Tamale]

Please provide:
1. 3 Catchy, High-Energy Headlines (under 8 words each)
2. Body Copy with bullet points highlighting key benefits
3. Urgent Call to Action (CTA) optimized for WhatsApp orders
4. Recommended Color Palette (with Hex codes) suited for this industry
5. Recommended Visual Layout Structure (Top banner, focal image, price badge, footer contact layout)
6. Suggested image prompt for an AI Image Generator to create the central product visual.`,
    howToUse: 'Fill in the bracketed business details, paste into ChatGPT or Gemini, and use the output to design a flyer in 15 minutes.',
    estimatedEarnings: 'GHS 120 - 350 per flyer designed'
  },
  {
    id: 'excel-formula-prompt',
    title: 'Excel Business Automation & Formula Architect',
    category: 'Excel & Data',
    description: 'Generates complex Excel formulas, conditional formatting rules, and inventory structure for any local business client.',
    promptText: `Act as a senior Excel and financial modeling specialist.

A client runs a [INSERT BUSINESS, e.g., wholesale grocery store in Tamale] and needs an automated Excel spreadsheet to track daily sales, expenses, and inventory reordering.

Please provide:
1. Exact Column Structure (Columns A through M) with clean header titles
2. Specific Excel Formulas for:
   - Automatic Row Numbering / Serial ID (using COUNTA/ROW)
   - Total Sale Price = (Quantity * Unit Price) - Discount
   - Profit Margin % = (Selling Price - Cost Price) / Selling Price
   - Daily & Monthly Auto-Sum subtotals (using SUM and SUMIF)
   - Stock Alert formula (using IF: display "REORDER NOW" in red if Stock < Minimum Threshold)
3. Step-by-step instructions on setting up Data Validation dropdowns to prevent staff typing mistakes
4. Recommended Chartboard type (Bar vs. Line) for weekly revenue monitoring.`,
    howToUse: 'Use this prompt to build customized Excel spreadsheets for local shopkeepers, pharmacies, and agribusinesses in 30 minutes.',
    estimatedEarnings: 'GHS 250 - 650 per custom workbook'
  },
  {
    id: 'ai-video-script-prompt',
    title: '30-Second Viral AI Video Ad Script & Visual Prompts',
    category: 'AI Content',
    description: 'Generates a scene-by-scene storyboard, voiceover script, and AI image prompts to produce commercial video reels.',
    promptText: `Act as a viral video producer and AI director for social media advertisements on TikTok, Instagram Reels, and WhatsApp Status.

Product / Service: [INSERT PRODUCT, e.g., 100% Pure Savanna Shea Butter Cream]
Location: Ghana / West Africa
Goal: Get viewers to send a WhatsApp message to order today.

Generate a 30-Second Commercial Video Script:
- Scene 1 (0-5s) - The Hook: Visual prompt for AI video + punchy audio voiceover hook to stop scrolling.
- Scene 2 (5-15s) - The Problem & Solution: Visual prompt + voiceover showing product benefits.
- Scene 3 (15-23s) - Social Proof & Features: Visual prompt + voiceover highlighting natural ingredients and fast delivery across Ghana.
- Scene 4 (23-30s) - Direct Call to Action: Visual prompt of product with WhatsApp contact button & limited-time discount badge.
- Include background music tempo & vibe recommendation (e.g., upbeat Afrobeat acoustic).`,
    howToUse: 'Generate the script, use AI tools to generate the clips and voiceover, assemble the video, and deliver to the client.',
    estimatedEarnings: 'GHS 180 - 500 per video reel'
  },
  {
    id: 'local-client-whatsapp-pitch',
    title: 'Tamale Local Business Cold Pitch Script (WhatsApp & In-Person)',
    category: 'Client Acquisition',
    description: 'Polite, high-converting outreach message you can send to business owners on WhatsApp or say in person.',
    promptText: `Hi [BUSINESS OWNER NAME / MANAGER], 

Good day! My name is Salifu Umar Muhsina Sugri, a digital solutions specialist based here in Tamale.

I noticed your business [BUSINESS NAME] has wonderful products/services, and I wanted to reach out because I help businesses in Tamale increase customer orders and save time through:
1. Eye-catching marketing flyers & event posters (ready within 24 hours)
2. Automated Excel sales & inventory spreadsheets (no more manual calculation mistakes)
3. AI promotional video ads for TikTok, Instagram & WhatsApp status

I would love to design a sample promotional flyer / show you a 2-minute demo of our automated sales spreadsheet for [BUSINESS NAME] so you can see the quality firsthand.

You can view my portfolio and live sample projects here: [INSERT YOUR WEBSITE LINK]

Would you be open to a quick 5-minute chat today or tomorrow?

Warm regards,
Salifu Umar Muhsina Sugri
Tamale, Northern Region | Phone/WhatsApp: 0536356962 (+233 53 635 6962) | salifumuhsina@gmail.com`,
    howToUse: 'Send this to 5 local business numbers every morning on WhatsApp. 1 or 2 will reply for a paid job!',
    estimatedEarnings: 'Consistent GHS 1,500 - 4,000+ monthly revenue'
  }
];
