'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import type { Tables } from '@/lib/database.types';

type Testimonial = Tables<'testimonials'>;

const testimonialsKeys = {
  all: ['testimonials'] as const,
  featured: ['testimonials', 'featured'] as const,
};

async function getFeaturedTestimonials(): Promise<Testimonial[]> {
  const { data, error } = await supabase
    .from('testimonials')
    .select('*')
    .order('display_order', { ascending: true });

  if (error) throw error;
  return data;
}

export function useTestimonials() {
  return useQuery({
    queryKey: testimonialsKeys.featured,
    queryFn: getFeaturedTestimonials,
  });
}