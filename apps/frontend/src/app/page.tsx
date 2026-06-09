import { Navbar, Hero, Services, Doctors, Testimonials, AppointmentForm, Footer, FAQ } from '@/components/landing';

export const metadata = {
  title: 'BrightSmile Dental — Your Smile, Our Passion',
  description:
    'Experience world-class dental care in a warm, modern environment. Board-certified dentists offering general dentistry, orthodontics, pediatric dentistry, oral surgery, and more. Book your appointment online today.',
  alternates: {
    canonical: '/',
  },
};

function JsonLd() {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: 'BrightSmile Dental',
    description:
      'Experience world-class dental care in a warm, modern environment. Board-certified dentists offering general dentistry, orthodontics, pediatric dentistry, oral surgery, periodontics, and endodontics.',
    url: 'https://brightsmile.dental',
    telephone: '+1-555-123-4567',
    email: 'hello@brightsmile.dental',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 Dental Way, Suite 200',
      addressLocality: 'San Francisco',
      addressRegion: 'CA',
      postalCode: '94102',
      addressCountry: 'US',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '250',
      bestRating: '5',
    },
    priceRange: '$$',
    openingHours: 'Mo-Fr 08:00-18:00, Sa 09:00-14:00',
    sameAs: [
      'https://www.facebook.com/brightsmile.dental',
      'https://www.instagram.com/brightsmile.dental',
      'https://twitter.com/brightsmile_dental',
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What dental services does BrightSmile Dental offer?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'BrightSmile Dental offers comprehensive dental services including general dentistry, orthodontics (Invisalign and traditional braces), pediatric dentistry, oral surgery, periodontics, and endodontics (root canal therapy).',
        },
      },
      {
        '@type': 'Question',
        name: 'How do I book an appointment at BrightSmile Dental?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You can book an appointment online through our website by filling out the appointment form, or call us directly at (555) 123-4567. Same-day appointments are available for urgent dental needs.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does BrightSmile Dental accept dental insurance?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, BrightSmile Dental accepts most major dental insurance plans. Contact our office to verify your specific plan coverage before your visit.',
        },
      },
      {
        '@type': 'Question',
        name: 'What are the operating hours for BrightSmile Dental?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'BrightSmile Dental is open Monday through Friday from 8:00 AM to 6:00 PM and Saturday from 9:00 AM to 2:00 PM. We are closed on Sundays.',
        },
      },
      {
        '@type': 'Question',
        name: 'Is BrightSmile Dental suitable for children?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Absolutely. We have a dedicated pediatric dentistry team led by Dr. Amara Okafor who specializes in making dental visits fun and stress-free for children of all ages.',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <JsonLd />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Services />
        <Doctors />
        <Testimonials />
        <FAQ />
        <AppointmentForm />
      </main>
      <Footer />
    </div>
  );
}