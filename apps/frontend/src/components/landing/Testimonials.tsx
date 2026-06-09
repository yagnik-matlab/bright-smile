'use client';

import Image from 'next/image';
import { useTestimonials } from '@/hooks/useTestimonials';
import { Star } from 'lucide-react';
import { Skeleton } from '@/components';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-4 ${
            i < rating ? 'text-warning fill-warning' : 'text-muted-foreground/30'
          }`}
        />
      ))}
    </div>
  );
}

export function Testimonials() {
  const { data: testimonials, isLoading, error } = useTestimonials();

  return (
    <section id="testimonials" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            What Our <span className="gradient-text">Patients Say</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real stories from real patients. See why thousands trust us with their smiles.
          </p>
        </div>

        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass rounded-lg p-6 space-y-4">
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-20 w-full" />
                <div className="flex items-center gap-3">
                  <Skeleton className="size-10 rounded-full" />
                  <Skeleton className="h-4 w-1/4" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="text-center text-destructive py-8">
            <p>Failed to load testimonials. Please try again later.</p>
          </div>
        )}

        {testimonials && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="glass rounded-lg p-6 flex flex-col gap-4 transition-all duration-200 hover:border-primary/50"
              >
                <StarRating rating={testimonial.rating} />
                {testimonial.comment && (
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                    &ldquo;{testimonial.comment}&rdquo;
                  </p>
                )}
                <div className="flex items-center gap-3">
                  {testimonial.patient_photo_url ? (
                    <div className="relative size-10 rounded-full overflow-hidden shrink-0">
                      <Image
                        src={testimonial.patient_photo_url}
                        alt={testimonial.patient_name}
                        fill
                        className="object-cover"
                        sizes="40px"
                      />
                    </div>
                  ) : (
                    <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <span className="text-sm font-semibold text-primary">
                        {testimonial.patient_name[0]}
                      </span>
                    </div>
                  )}
                  <span className="text-sm font-semibold text-foreground">
                    {testimonial.patient_name}
                  </span>
                  {testimonial.is_featured && (
                    <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                      Featured
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}