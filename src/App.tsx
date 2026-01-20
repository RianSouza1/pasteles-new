import { HeaderSection } from './components/HeaderSection';
import { BenefitsSection } from './components/BenefitsSection';
import { BonusSection } from './components/BonusSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { AuthorSection } from './components/AuthorSection';
import { FAQSection } from './components/FAQSection';

function App() {
  return (
    <div className="min-h-screen font-sans bg-stone-50">
      <HeaderSection />
      <BenefitsSection />
      <BonusSection />
      <TestimonialsSection />
      <PricingSection />
      <AuthorSection />
      <FAQSection />
      <GuaranteeSection />
    </div>
  )
}

export default App
