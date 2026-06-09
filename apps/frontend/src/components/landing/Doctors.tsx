'use client';

import Image from 'next/image';
import { useDoctors } from '@/hooks/useDoctors';
import { Skeleton } from '@/components';

export function Doctors() {
  const { data: doctors, isLoading, error } = useDoctors();

  return (
    <section id="doctors" className="py-20 md:py-28 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            Meet Our <span className="gradient-text">Expert Team</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our board-certified dental professionals bring years of experience and a passion for
            patient care.
          </p>
        </div>

        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass rounded-lg overflow-hidden">
                <Skeleton className="h-64 w-full" />
                <div className="p-6 space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-16 w-full" />
                </div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="text-center text-destructive py-8">
            <p>Failed to load doctors. Please try again later.</p>
          </div>
        )}

        {doctors && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((doctor) => (
              <div
                key={doctor.id}
                className="glass rounded-lg overflow-hidden group transition-all duration-200 hover:border-primary/50 hover:shadow-glow"
              >
                <div className="relative h-64 w-full overflow-hidden">
                  {doctor.photo_url ? (
                    <Image
                      src={doctor.photo_url}
                      alt={doctor.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="h-full w-full bg-muted flex items-center justify-center">
                      <span className="text-4xl font-bold text-muted-foreground">
                        {doctor.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-lg font-semibold text-foreground">
                    {doctor.name}
                  </h3>
                  <p className="text-sm font-medium text-primary">
                    {doctor.specialty}
                  </p>
                  {doctor.bio && (
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {doctor.bio}
                    </p>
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