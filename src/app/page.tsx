import React from 'react';
import Header from '@/components/Header/Header';
import Hero from '@/components/Hero/Hero';
import Marquee from '@/components/Marquee/Marquee';
import About from '@/components/About/About';
import Services from '@/components/Services/Services';
import WhyChooseUs from '@/components/WhyChooseUs/WhyChooseUs';
import HowItWorks from '@/components/HowItWorks/HowItWorks';
import OurWork from '@/components/OurWork/OurWork';
import Newsletter from '@/components/Newsletter/Newsletter';
import Reviews from '@/components/Reviews/Reviews';
import FAQ from '@/components/FAQ/FAQ';
import CallToAction from '@/components/CallToAction/CallToAction';
import Footer from '@/components/Footer/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <WhyChooseUs />
      <HowItWorks />
      <OurWork />
      <Newsletter />
      <Reviews />
      <FAQ />
      <CallToAction />
      <Footer />
    </main>
  );
}
