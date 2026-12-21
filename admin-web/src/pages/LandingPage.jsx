import React from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Navbar from '../components/landing/Navbar';
import Footer from '../components/landing/Footer';
import Hero from '../sections/Hero';
import Features from '../sections/Features';
import PaymentMethods from '../sections/PaymentMethods';
import PlatformOverview from '../sections/PlatformOverview';
import Benefits from '../sections/Benefits';
import HowItWorks from '../sections/HowItWorks';
import TransactionDemo from '../sections/TransactionDemo';
import Testimonials from '../sections/Testimonials';
import FAQ from '../sections/FAQ';
import FinalCTA from '../sections/FinalCTA';

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="landing-root min-h-screen flex flex-col">
        {/* Top scroll progress indicator */}
        <motion.div
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#7656D6] via-[#A58BEF] to-[#FF2A85] z-[60]"
          aria-hidden="true"
        />

        <Navbar />

        <main className="flex-1">
          <Hero />
          <Features />
          <PaymentMethods />
          <PlatformOverview />
          <Benefits />
          <HowItWorks />
          <TransactionDemo />
          <Testimonials />
          <FAQ />
          <FinalCTA />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
