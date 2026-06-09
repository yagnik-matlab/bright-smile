'use client';

import {
  Stethoscope,
  AlignLeft,
  Baby,
  Cross,
  Leaf,
  ShieldCheck,
} from 'lucide-react';

const services = [
  {
    icon: Stethoscope,
    title: 'General Dentistry',
    description:
      'Comprehensive exams, cleanings, fillings, and preventive care to keep your smile healthy.',
  },
  {
    icon: AlignLeft,
    title: 'Orthodontics',
    description:
      'Invisalign and traditional braces to straighten your teeth and give you the perfect smile.',
  },
  {
    icon: Baby,
    title: 'Pediatric Dentistry',
    description:
      'Gentle, fun dental care for kids. We make every visit comfortable and educational.',
  },
  {
    icon: Cross,
    title: 'Oral Surgery',
    description:
      'Expert wisdom teeth extraction, dental implants, and corrective jaw surgery.',
  },
  {
    icon: Leaf,
    title: 'Periodontics',
    description:
      'Advanced gum disease treatment and dental implantology using the latest laser techniques.',
  },
  {
    icon: ShieldCheck,
    title: 'Endodontics',
    description:
      'Root canal therapy and dental pulp treatment with microsurgical precision to save your teeth.',
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            Comprehensive <span className="gradient-text">Dental Services</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From routine checkups to advanced procedures, we offer a full range of dental services
            to meet your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="group glass rounded-lg p-6 transition-all duration-200 hover:border-primary/50 hover:shadow-glow cursor-default"
            >
              <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="size-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}