
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AboutVeltrix } from "@/components/AboutVeltrix";
import { QualityJourney } from "@/components/QualityJourney";
import { WhyChooseVeltrix } from "@/components/WhyChooseVeltrix";
import { CustomerFeedback } from "@/components/CustomerFeedback";
import { ContactNewsletter } from "@/components/ContactNewsletter";
import { OnionExportPromo } from "@/components/OnionExportPromo";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <AboutVeltrix />
      <QualityJourney />
      <OnionExportPromo />
      <WhyChooseVeltrix />
      <CustomerFeedback />
      <ContactNewsletter />
      <Footer />
    </main>
  );
}
