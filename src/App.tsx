/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from "./components/Hero";
import Quiz from "./components/Quiz";
import Pillars from "./components/Pillars";
import Contrast from "./components/Contrast";
import Offer from "./components/Offer";
import Testimonials from "./components/Testimonials";
import Guarantee from "./components/Guarantee";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import UrgencyTimer from "./components/UrgencyTimer";
import FloatingFooter from "./components/FloatingFooter";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans antialiased selection:bg-teal-500 selection:text-white" id="landing-page-root">
      
      {/* Urgency Announcement Bar at the absolute top */}
      <UrgencyTimer />

      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Interactive Habits Diagnostic Quiz */}
      <Quiz />

      {/* 3. Pillars: What you will receive */}
      <Pillars />

      {/* 4. Contrast Section: Why choose us */}
      <Contrast />

      {/* 5. Testimonials */}
      <Testimonials />

      {/* 7. Guarantee Seal */}
      <Guarantee />

      {/* 8. Offer Section */}
      <Offer />

      {/* 9. FAQ Section */}
      <FAQ />

      {/* 10. Footer with Legal Disclaimer */}
      <Footer />

      {/* Floating purchase footer */}
      <FloatingFooter />

    </div>
  );
}
