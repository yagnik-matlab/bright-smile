'use client';

import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import type { Tables } from '@/lib/database.types';

type Doctor = Tables<'doctors'>;

const doctorsKeys = {
  all: ['doctors'] as const,
  active: ['doctors', 'active'] as const,
};

async function getActiveDoctors(): Promise<Doctor[]> {
  const { data, error } = await supabase
    .from('doctors')
    .select('*')
    .eq('is_active', true)
    .order('display_order', { ascending: true });

  if (error) throw error;
  return data;
}

export function useDoctors() {
  return useQuery({
    queryKey: doctorsKeys.active,
    queryFn: getActiveDoctors,
  });
}