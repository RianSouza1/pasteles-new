import { HeaderSection } from './components/HeaderSection';
import { BenefitsSection } from './components/BenefitsSection';
import { BonusSection } from './components/BonusSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { AuthorSection } from './components/AuthorSection';
import { FAQSection } from './components/FAQSection';
import { PurchaseNotifications } from './components/PurchaseNotifications';

function App() {
  return (
    <div className="min-h-screen font-sans bg-stone-50">
      <HeaderSection />
      <BenefitsSection />
      <BonusSection />
      <PricingSection />
      <TestimonialsSection />
      <AuthorSection />
      <FAQSection />
      <GuaranteeSection />
      <PurchaseNotifications />
    </div>
  )
}

export default App
