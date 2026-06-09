'use client';

import { Button } from '@/components';
import { ArrowRight, Shield, Clock, Star } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 gradient-glow pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto flex items-center justify-center px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Trust badges */}
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Shield className="size-4 text-success" />
              Board Certified
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="size-4 text-success" />
              Same-Day Appointments
            </span>
            <span className="flex items-center gap-1.5">
              <Star className="size-4 text-warning" />
              4.9 Rating
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Your Smile,{' '}
            <span className="gradient-text">Our Passion</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience world-class dental care in a warm, modern environment. From routine checkups
            to advanced procedures, our expert team is here for you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="cursor-pointer text-base px-8">
              <a href="#appointment">
                Book Appointment
                <ArrowRight className="ml-2 size-4" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="cursor-pointer text-base px-8">
              <a href="#services">Our Services</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}