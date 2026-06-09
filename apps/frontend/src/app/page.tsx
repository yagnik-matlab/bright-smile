'use client';

import { Navbar, Hero, Services, Doctors, Testimonials, AppointmentForm, Footer } from '@/components/landing';

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Doctors />
        <Testimonials />
        <AppointmentForm />
      </main>
      <Footer />
    </div>
  );
}