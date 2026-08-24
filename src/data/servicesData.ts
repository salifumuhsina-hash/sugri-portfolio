import { ServiceItem } from '../types';

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'graphic-design',
    title: 'Commercial Graphic Design & Brand Printables',
    tagline: 'High-impact flyers, product menus, official certificates, and social media visuals that drive sales.',
    iconName: 'Palette',
    badge: 'High Demand for Local Stores & Events',
    summary: 'Transform your business appearance with crisp, eye-catching visual branding. From marketing flyers for Tamale events and restaurant menus to official company certificates and product catalogs, I design print-ready and digital assets that capture attention.',
    targetClients: [
      'Restaurants, Cafes & Food Joints',
      'Event Planners, Weddings & Religious Programs',
      'Schools, Training Academies & NGOs',
      'Fashion Boutiques & Beauty Salons',
      'Local Retailers & Wholesalers'
    ],
    skillsApplied: [
      'Commercial Flyer & Poster Design',
      'Official Certificate of Completion Layouts',
      'Custom Shape & Vector Styling (e.g., Cultural/Ghana Motifs)',
      'Product Booklets, Price Lists & Catalogs',
      'High-Resolution Print & Social Media Formatting'
    ],
    tiers: [
      {
        name: 'Single Promo Flyer',
        priceGHS: 120,
        priceUSD: 10,
        turnaround: '24 Hours',
        description: 'Perfect for upcoming sales, product launches, event announcements, or daily social posts.',
        features: [
          '1 High-Resolution Digital & Print-Ready Flyer',
          'Formatted for WhatsApp Status, Facebook & Instagram',
          '3 Revision Rounds',
          'Source files included (PNG, JPG, PDF)'
        ]
      },
      {
        name: 'Complete Business Brand Kit',
        priceGHS: 350,
        priceUSD: 30,
        popular: true,
        turnaround: '48 Hours',
        description: 'Our most requested bundle for local stores, food businesses, and service providers.',
        features: [
          '3 Marketing Flyers (Promo, Menu/Price List, Event)',
          'Official Certificate or Formal Letterhead Design',
          'Social Media Header Banner & Profile Artwork',
          'Print-ready high-DPI PDFs & CMYK export',
          'Unlimited revisions until 100% satisfied'
        ]
      },
      {
        name: 'Multi-Page Booklet / Catalog',
        priceGHS: 650,
        priceUSD: 55,
        turnaround: '3 - 4 Days',
        description: 'Complete book, company profile, course manual, or comprehensive product catalog.',
        features: [
          'Up to 12 Pages of Custom Typeset Layout',
          'Custom Cover & Back Page Design',
          'Table of Contents & Infographic Shape Charts',
          'Interactive Digital PDF + Print Bleed Setup'
        ]
      }
    ]
  },
  {
    id: 'excel-data',
    title: 'Business Excel Automation, Bookkeeping & Formal Documents',
    tagline: 'Automated sales ledgers, inventory calculators, invoice generators, and executive pitch decks.',
    iconName: 'TableProperties',
    badge: 'Essential for Shop Owners & SMEs',
    summary: 'Eliminate manual math errors and disorganized records. I build custom automated Excel spreadsheets with auto-sum formulas, profit margin calculators, inventory re-order alerts, and professional PowerPoint business presentations tailored to your exact workflow.',
    targetClients: [
      'Retail Shop Owners & Supermarkets',
      'Pharmacy & Health Center Managers',
      'Farming & Agribusiness Ventures',
      'Contractors, Logistics & Distribution Companies',
      'Startups pitching for Grants or Loans'
    ],
    skillsApplied: [
      'Custom Formula Calculations (SUM, IF, VLOOKUP, Margin %)',
      'Autofill Sequences & Automated Numbering',
      'Visual Chartboards, Bar Graphs & KPI Trackers',
      'Formal Business Letters, Proposals & Invoices',
      'PowerPoint Presentation Slide Decks & Animations'
    ],
    tiers: [
      {
        name: 'Daily Sales & Invoice Tracker',
        priceGHS: 150,
        priceUSD: 12,
        turnaround: '24 Hours',
        description: 'Custom spreadsheet for recording daily customer sales, cash flow, and generating quick receipts.',
        features: [
          'Automated Daily & Monthly Revenue Totals',
          'Clean Auto-Sum & Expense Breakdown Formulas',
          'Printable Professional Invoice / Receipt Template',
          'Step-by-Step 5-Minute Video Tutorial'
        ]
      },
      {
        name: 'Automated Inventory & Margin Ledger',
        priceGHS: 420,
        priceUSD: 35,
        popular: true,
        turnaround: '48 Hours',
        description: 'Full business management spreadsheet tracking stock levels, cost prices, selling margins, and reorder warnings.',
        features: [
          'Automatic Stock Level Decrement & Low-Stock Alerts',
          'Profit Margin & Cost of Goods Auto-Calculations',
          'Interactive Visual Chartboard & Summary Dashboard',
          'Data Validation Dropdowns (prevents typing errors)',
          'Google Sheets Cloud Sync for multi-device access'
        ]
      },
      {
        name: 'Executive Pitch Deck & Business Pack',
        priceGHS: 750,
        priceUSD: 65,
        turnaround: '3 Days',
        description: 'Comprehensive business documentation suite for funding proposals, tenders, or corporate presentations.',
        features: [
          '15-Slide Professional PowerPoint Deck with Animations',
          'Complete Financial Projection Spreadsheets',
          'Formal Executive Proposal & Agreement Letters',
          'Secure Cloud Backup Setup on Google Drive'
        ]
      }
    ]
  },
  {
    id: 'ai-content',
    title: 'AI Content Creation, Video Promos & Digital Setup',
    tagline: 'AI-generated video ads, product mockups, audio tracks, and professional Google Workspace setup.',
    iconName: 'Sparkles',
    badge: 'Trending & High-Growth',
    summary: 'Leverage cutting-edge artificial intelligence to produce promotional videos, commercial voiceovers, custom background music, and viral social media reels at a fraction of traditional agency costs—paired with secure digital account setup.',
    targetClients: [
      'Fashion, Cosmetics & E-Commerce Brands',
      'Content Creators, YouTubers & Influencers',
      'Local Businesses Needing Social Video Ads',
      'Organizations needing secure Gmail & Drive systems',
      'Entrepreneurs launching online stores'
    ],
    skillsApplied: [
      'Generative AI Video & Reel Scripting / Creation',
      'AI Image Generation & Commercial Product Placement',
      'AI Music & Background Audio Scoring',
      'Account Optimization (Personal to Creator Profile)',
      'Cybersecurity: Password Hardening & Phishing Detection'
    ],
    tiers: [
      {
        name: 'AI Social Video Reel',
        priceGHS: 180,
        priceUSD: 15,
        turnaround: '24 Hours',
        description: 'Eye-catching 30-60 second vertical video ad with AI visuals, dynamic captions, and background music.',
        features: [
          '1 Custom AI Generated Promotional Video (9:16 or 16:9)',
          'AI Voiceover narration + background audio track',
          'Animated subtitles & product callouts',
          'Optimized for TikTok, Instagram Reels, WhatsApp Status'
        ]
      },
      {
        name: 'AI Content & Digital Launch Pack',
        priceGHS: 500,
        priceUSD: 42,
        popular: true,
        turnaround: '48 Hours',
        description: 'Everything a local brand needs to launch their digital presence and start selling online.',
        features: [
          '3 AI Promotional Video Ads (Different hooks/angles)',
          '10 AI Generated Commercial Product Mockup Images',
          'Switch & optimize account to Creator / Business profile',
          'Google Workspace / Gmail professional inbox configuration',
          'Password hardening & security checklist audit'
        ]
      },
      {
        name: 'Full AI Media & Branding Retainer',
        priceGHS: 1200,
        priceUSD: 100,
        turnaround: 'Monthly Retainer',
        description: 'Ongoing monthly content creation partnership to keep your business active and attracting customers.',
        features: [
          '8 AI Video Ads & Reels per month',
          '20 AI Branded Visuals & Story Posts',
          'Monthly Sales Analytics & Growth Strategy',
          'Priority 12-hour turnaround on urgent requests',
          'Direct WhatsApp VIP Support channel'
        ]
      }
    ]
  }
];
