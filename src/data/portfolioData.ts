import { PortfolioItem } from '../types';

export const PORTFOLIO_PROJECTS: PortfolioItem[] = [
  {
    id: 'savanna-grill-flyer',
    title: 'Savanna Feast & Grill - Grand Opening Flyer',
    category: 'flyers',
    categoryLabel: 'Graphic Design & Flyers',
    clientType: 'Restaurant & Hospitality (Tamale)',
    description: 'Vibrant promotional flyer designed for a fast-growing restaurant in Tamale, highlighting signature dishes, contact details, delivery hotlines, and social media links.',
    tags: ['Flyer Design', 'Print CMYK', 'Social Media Promo', 'Visual Hierarchy'],
    imagePlaceholderColor: 'from-amber-600 to-orange-950',
    accentColor: 'amber',
    mediaType: 'image',
    details: {
      problemSolved: 'The client needed an attention-grabbing flyer for WhatsApp statuses and printed handbills to drive foot traffic for their weekend launch.',
      skillsUsed: ['Flyer Layout Design', 'Color Contrast Balancing', 'Typography & Call-to-Action Placements', 'Print Bleed Formatting'],
      turnaround: '18 Hours',
      testimonial: {
        quote: 'Muhsina delivered a brilliant flyer that attracted over 200 customers to our opening weekend. Fast, professional and attentive!',
        author: 'Chef Abdul-Rahman',
        role: 'Founder, Savanna Feast'
      }
    },
    metrics: [
      { label: 'Foot Traffic Increase', value: '+65%' },
      { label: 'Turnaround Time', value: '18 Hours' },
      { label: 'Asset Variations', value: '4 Formats' }
    ]
  },
  {
    id: 'digital-certificate-ghana',
    title: 'Executive Certificate of Merit with Ghana National Emblem',
    category: 'flyers',
    categoryLabel: 'Official Certificates & Print',
    clientType: 'Education & Vocational Training NGO',
    description: 'Elegant formal certificate of completion featuring custom geometric shapes, golden foil ornamental borders, security watermarks, and Ghanaian flag ribbon accents.',
    tags: ['Certificate Design', 'Shape Modeling', 'Ghana Flag Accents', 'Official Document'],
    imagePlaceholderColor: 'from-emerald-800 to-stone-950',
    accentColor: 'emerald',
    mediaType: 'image',
    details: {
      problemSolved: 'An NGO in Northern Ghana required 150 tamper-resistant, prestigious certificates for their digital literacy and vocational graduates.',
      skillsUsed: ['Vector Shape Styling', 'Ghana Flag Ribbon Geometry', 'Typography Scaling', 'Batch Export with Serial Codes'],
      turnaround: '24 Hours',
      testimonial: {
        quote: 'The certificates look so prestigious and authentic. All our dignitaries and graduates loved the design quality.',
        author: 'Hajia Fatima',
        role: 'Director of Programs, Northern Skills Foundation'
      }
    },
    metrics: [
      { label: 'Certificates Issued', value: '150+' },
      { label: 'Security Watermark', value: 'Included' },
      { label: 'Print Resolution', value: '300 DPI' }
    ]
  },
  {
    id: 'shea-butter-booklet',
    title: 'Savanna Golden Shea - 12-Page Product Catalog & Book',
    category: 'flyers',
    categoryLabel: 'Book & Catalog Design',
    clientType: 'Export & Cosmetic Brand (Northern Ghana)',
    description: 'Complete multi-page product book showcasing raw organic shea butter, essential oils, customer testimonials, price breakdowns, and distributor guidelines.',
    tags: ['Book Design', 'Catalog Typesetting', 'Formatting', 'Commercial Layout'],
    imagePlaceholderColor: 'from-yellow-700 to-stone-950',
    accentColor: 'yellow',
    mediaType: 'image',
    details: {
      problemSolved: 'The export brand needed a clean, elegant catalog to pitch international buyers at trade fairs and via PDF email pitches.',
      skillsUsed: ['Booklet Layout & Grid Systems', 'Multi-Page Master Templates', 'Table of Contents & Formatting', 'PDF Optimization'],
      turnaround: '3 Days',
      testimonial: {
        quote: 'Our buyers in Accra and the UK complimented our catalog presentation. It helped us close major wholesale contracts.',
        author: 'Mariam Alhassan',
        role: 'Managing Director, Savanna Golden Shea'
      }
    },
    metrics: [
      { label: 'Total Pages', value: '12 Pages' },
      { label: 'Format', value: 'Print + Interactive PDF' },
      { label: 'Wholesale Deals Signed', value: '5 Partners' }
    ]
  },
  {
    id: 'savanna-organics-website',
    title: 'Savanna Harvest Organics - E-Commerce Landing Page',
    category: 'websites',
    categoryLabel: 'Websites & Digital Portals',
    clientType: 'Agribusiness & Organic Produce',
    description: 'Modern, high-converting responsive business website featuring product showcases, customer reviews, direct WhatsApp order routing, and Google Maps location integration.',
    tags: ['Website Design', 'Mobile-Responsive', 'WhatsApp Ordering', 'SEO & Speed'],
    imagePlaceholderColor: 'from-teal-700 to-stone-900',
    accentColor: 'teal',
    mediaType: 'interactive-web',
    details: {
      problemSolved: 'The agribusiness wanted a fast-loading website where customers across Ghana could view fresh organic harvests and place instant orders.',
      skillsUsed: ['UI/UX Wireframing', 'Responsive Mobile Layouts', 'WhatsApp API Integration', 'Fast CDN Asset Optimization'],
      turnaround: '4 Days',
      testimonial: {
        quote: 'Our customers now browse our weekly harvests directly on their phones. Orders increased dramatically within the first month.',
        author: 'Kwame Mensah',
        role: 'Operations Lead, Savanna Harvest'
      }
    },
    metrics: [
      { label: 'Page Load Speed', value: '0.8s' },
      { label: 'Mobile Traffic Ready', value: '100%' },
      { label: 'Order Inquiries', value: '3x Increase' }
    ]
  },
  {
    id: 'tamale-tech-academy-site',
    title: 'Tamale Future Tech Academy - Course Enrollment Portal',
    category: 'websites',
    categoryLabel: 'Websites & Digital Portals',
    clientType: 'Education & ICT Training',
    description: 'Clean, accessible training academy website highlighting digital skills courses (Excel, Graphic Design, AI Prompting), instructor profiles, student testimonials, and inquiry forms.',
    tags: ['Web Portal', 'Lead Generation', 'Course Catalog', 'Google Collaboration'],
    imagePlaceholderColor: 'from-blue-700 to-indigo-950',
    accentColor: 'blue',
    mediaType: 'interactive-web',
    details: {
      problemSolved: 'A digital training institute needed a central online hub to accept new student registrations and publish course schedules.',
      skillsUsed: ['Component Hierarchy', 'Lead Capture Forms', 'Accessible Color Palette', 'Google Calendar/Drive Links'],
      turnaround: '3 Days',
      testimonial: {
        quote: 'Muhsina designed a website that speaks directly to our students. Registration became effortless!',
        author: 'Eng. Iddrisu',
        role: 'Head of ICT Academy'
      }
    },
    metrics: [
      { label: 'Student Inquiries', value: '450+' },
      { label: 'Form Completion Rate', value: '88%' },
      { label: 'Status', value: 'Active Portal' }
    ]
  },
  {
    id: 'ai-shea-commercial-video',
    title: 'Savanna Gold AI Commercial Video & Voiceover Ad',
    category: 'ai-video',
    categoryLabel: 'AI Video & Multimedia',
    clientType: 'E-Commerce Skincare Brand',
    description: 'High-converting 45-second vertical video reel generated using generative AI models, featuring cinematic African savanna b-roll, 3D product renders, fluent voiceover, and custom background music.',
    tags: ['AI Video Generation', 'AI Voiceover', 'AI Music Soundtrack', 'TikTok/Reels'],
    imagePlaceholderColor: 'from-purple-800 to-stone-950',
    accentColor: 'purple',
    mediaType: 'video-demo',
    details: {
      problemSolved: 'The client had a tight budget and could not afford an expensive film crew or studio rental, but needed a luxury video ad for Instagram & TikTok.',
      skillsUsed: ['AI Video Prompting & Sequencing', 'AI Audio & Music Generation', 'Voiceover Scripting & Pacing', 'Vertical Reel Optimization'],
      turnaround: '24 Hours',
      testimonial: {
        quote: 'The AI video looks like a multi-thousand dollar TV commercial! It got over 50,000 views on our TikTok campaign.',
        author: 'Rashida Yakubu',
        role: 'Brand Manager'
      }
    },
    metrics: [
      { label: 'Video Views', value: '52,000+' },
      { label: 'Ad Budget Saved', value: '80%' },
      { label: 'Production Time', value: '1 Day' }
    ]
  },
  {
    id: 'excel-retail-automated-ledger',
    title: 'Automated Retail Sales, Margin & Inventory Ledger',
    category: 'excel',
    categoryLabel: 'Excel Solutions & Bookkeeping',
    clientType: 'Wholesale & Retail Superstore',
    description: 'Comprehensive financial tracking workbook featuring automatic autofill serial IDs, nested SUM & IF formulas for tax and profit margins, low stock visual alerts, and executive chartboards.',
    tags: ['Excel Formulas', 'Autofill Automation', 'Chartboards', 'Inventory Model'],
    imagePlaceholderColor: 'from-emerald-700 to-teal-950',
    accentColor: 'emerald',
    mediaType: 'excel-sheet',
    details: {
      problemSolved: 'The store manager was spending 3 hours every evening manually calculating daily sales on paper with frequent calculation mistakes.',
      skillsUsed: ['Advanced Formulas (SUM, SUMIF, IF, MARGIN%)', 'Autofill Sequences', 'Conditional Formatting Alert Rules', 'Visual KPI Chartboard'],
      turnaround: '24 Hours',
      testimonial: {
        quote: 'Muhsina’s Excel template saves me 2 hours every single day. One click and all my daily profits and stock deficits are calculated perfectly.',
        author: 'Alhassan Salifu',
        role: 'Store Manager, Tamale Central Mart'
      }
    },
    metrics: [
      { label: 'Hours Saved Daily', value: '2+ Hours' },
      { label: 'Calculation Error Rate', value: '0%' },
      { label: 'Automated Columns', value: '15 Formulas' }
    ]
  }
];
