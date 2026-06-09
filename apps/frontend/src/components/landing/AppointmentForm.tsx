'use client';

import { useState } from 'react';
import { useCreateAppointment } from '@/hooks/useAppointments';
import { useDoctors } from '@/hooks/useDoctors';
import { Button, Input, Textarea, Label } from '@/components';
import { sonnerToast } from '@/components';
import type { TablesInsert } from '@/lib/database.types';

type FormData = Omit<TablesInsert<'appointments'>, 'id' | 'created_at' | 'updated_at' | 'status'>;

const initialFormData: FormData = {
  patient_name: '',
  patient_email: '',
  patient_phone: '',
  preferred_doctor_id: null,
  appointment_date: '',
  appointment_time: '',
  reason_for_visit: '',
  notes: null,
};

const timeSlots = [
  '09:00 AM',
  '09:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '01:00 PM',
  '01:30 PM',
  '02:00 PM',
  '02:30 PM',
  '03:00 PM',
  '03:30 PM',
  '04:00 PM',
  '04:30 PM',
];

export function AppointmentForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const createAppointment = useCreateAppointment();
  const { data: doctors } = useDoctors();

  function validate(): boolean {
    const errors: Record<string, string> = {};
    if (!formData.patient_name.trim()) errors.patient_name = 'Name is required';
    if (!formData.patient_email.trim()) errors.patient_email = 'Email is required';
    else if (!/^[^@]+@[^@]+$/.test(formData.patient_email)) errors.patient_email = 'Invalid email';
    if (!formData.appointment_date) errors.appointment_date = 'Date is required';
    if (!formData.appointment_time) errors.appointment_time = 'Time is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    try {
      await createAppointment.mutateAsync({
        patient_name: formData.patient_name.trim(),
        patient_email: formData.patient_email.trim(),
        patient_phone: formData.patient_phone?.trim() || null,
        preferred_doctor_id: formData.preferred_doctor_id || null,
        appointment_date: formData.appointment_date,
        appointment_time: formData.appointment_time,
        reason_for_visit: formData.reason_for_visit?.trim() || null,
        notes: null,
        status: 'pending',
      });

      sonnerToast.success('Appointment Booked!', {
        description: 'We will confirm your appointment shortly.',
      });
      setFormData(initialFormData);
      setFormErrors({});
    } catch {
      sonnerToast.error('Booking Failed', {
        description: 'Please try again or call us directly.',
      });
    }
  }

  function handleChange(
    field: keyof FormData,
    value: string | null
  ) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (formErrors[field]) {
      setFormErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  // Minimum date is today
  const today = new Date().toISOString().split('T')[0];

  return (
    <section id="appointment" className="py-20 md:py-28 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold">
            Book Your <span className="gradient-text">Appointment</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Schedule your visit online. We will confirm your appointment within 24 hours.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="max-w-2xl mx-auto glass rounded-lg p-6 md:p-8 space-y-6"
          noValidate
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="patient_name">Full Name *</Label>
              <Input
                id="patient_name"
                placeholder="John Doe"
                value={formData.patient_name}
                onChange={(e) => handleChange('patient_name', e.target.value)}
                aria-invalid={!!formErrors.patient_name}
              />
              {formErrors.patient_name && (
                <p className="text-xs text-destructive">{formErrors.patient_name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="patient_email">Email *</Label>
              <Input
                id="patient_email"
                type="email"
                placeholder="john@example.com"
                value={formData.patient_email}
                onChange={(e) => handleChange('patient_email', e.target.value)}
                aria-invalid={!!formErrors.patient_email}
              />
              {formErrors.patient_email && (
                <p className="text-xs text-destructive">{formErrors.patient_email}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="patient_phone">Phone</Label>
              <Input
                id="patient_phone"
                type="tel"
                placeholder="+1 (555) 000-0000"
                value={formData.patient_phone ?? ''}
                onChange={(e) => handleChange('patient_phone', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="preferred_doctor_id">Preferred Doctor</Label>
              <select
                id="preferred_doctor_id"
                value={formData.preferred_doctor_id ?? ''}
                onChange={(e) =>
                  handleChange('preferred_doctor_id', e.target.value || null)
                }
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer"
              >
                <option value="">Any available doctor</option>
                {doctors?.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.name} — {doctor.specialty}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="appointment_date">Preferred Date *</Label>
              <Input
                id="appointment_date"
                type="date"
                min={today}
                value={formData.appointment_date}
                onChange={(e) => handleChange('appointment_date', e.target.value)}
                aria-invalid={!!formErrors.appointment_date}
              />
              {formErrors.appointment_date && (
                <p className="text-xs text-destructive">{formErrors.appointment_date}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="appointment_time">Preferred Time *</Label>
              <select
                id="appointment_time"
                value={formData.appointment_time}
                onChange={(e) => handleChange('appointment_time', e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer"
                aria-invalid={!!formErrors.appointment_time}
              >
                <option value="">Select a time</option>
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
              {formErrors.appointment_time && (
                <p className="text-xs text-destructive">{formErrors.appointment_time}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason_for_visit">Reason for Visit</Label>
            <Textarea
              id="reason_for_visit"
              placeholder="Briefly describe your dental concern..."
              value={formData.reason_for_visit ?? ''}
              onChange={(e) => handleChange('reason_for_visit', e.target.value)}
              rows={3}
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full cursor-pointer"
            disabled={createAppointment.isPending}
          >
            {createAppointment.isPending ? 'Booking...' : 'Book Appointment'}
          </Button>
        </form>
      </div>
    </section>
  );
}