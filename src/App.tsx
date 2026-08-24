import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { InteractiveExcelDemo } from './components/InteractiveExcelDemo';
import { PortfolioShowcase } from './components/PortfolioShowcase';
import { QuoteCalculator } from './components/QuoteCalculator';
import { SecuritySkillWidget } from './components/SecuritySkillWidget';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PromptKitModal } from './components/PromptKitModal';

export default function App() {
  const [isPromptKitOpen, setIsPromptKitOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('Commercial Graphic Design & Flyers');

  const handleSelectService = (serviceName: string, tierName: string, _priceGHS: number) => {
    setSelectedService(`${serviceName} (${tierName})`);
  };

  const handleQuoteSelected = (summary: string, _totalGHS: number) => {
    setSelectedService(summary);
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans selection:bg-amber-500 selection:text-stone-950">
      {/* Sticky Header */}
      <Header onOpenPromptKit={() => setIsPromptKitOpen(true)} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section */}
        <Hero onOpenPromptKit={() => setIsPromptKitOpen(true)} />

        {/* 2. Three In-Demand Services for Local Businesses */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* 3. Interactive Excel Spreadsheet & Formula Sandbox */}
        <InteractiveExcelDemo />

        {/* 4. Filterable Portfolio Case Studies (Flyers, Websites, AI Video, Excel) */}
        <PortfolioShowcase />

        {/* 5. Interactive Project Quote Builder */}
        <QuoteCalculator onQuoteSelected={handleQuoteSelected} />

        {/* 6. Cybersecurity & Password Protection Showcase */}
        <SecuritySkillWidget />

        {/* 7. Contact & Direct Email Inbox Sender (salifumuhsina@gmail.com) */}
        <ContactSection 
          selectedServicePreFill={selectedService}
        />
      </main>

      {/* Footer */}
      <Footer onOpenPromptKit={() => setIsPromptKitOpen(true)} />

      {/* Google AI Studio Master Prompt & Freelance Blueprint Modal */}
      <PromptKitModal
        isOpen={isPromptKitOpen}
        onClose={() => setIsPromptKitOpen(false)}
      />
    </div>
  );
}
