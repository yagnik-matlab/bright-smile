/*
  # Dental Clinic Landing Page Schema

  1. New Tables
    - `doctors` - doctor profiles displayed on the landing page (name, specialty, bio, photo_url, display_order, is_active)
    - `testimonials` - patient testimonials displayed on the landing page (patient_name, patient_photo_url, rating, comment, is_featured, display_order)
    - `appointments` - appointment booking requests from the landing page (patient_name, patient_email, patient_phone, preferred_doctor_id, appointment_date, appointment_time, reason_for_visit, status, notes)

  2. Security
    - RLS enabled on all tables
    - Doctors: public read (anon + authenticated), authenticated-only write (insert/update/delete)
    - Testimonials: public read (anon + authenticated), authenticated-only write (insert/update/delete)
    - Appointments: authenticated read, public insert (anon + authenticated), authenticated-only update/delete
*/

-- Doctors
CREATE TABLE IF NOT EXISTS doctors (
  id            uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  name          text         NOT NULL,
  specialty     text         NOT NULL,
  bio           text,
  photo_url     text,
  display_order integer      DEFAULT 0 NOT NULL,
  is_active     boolean      DEFAULT true NOT NULL,
  created_at    timestamptz  DEFAULT now() NOT NULL,
  updated_at    timestamptz  DEFAULT now() NOT NULL
);

ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;

CREATE POLICY "doctors_select_public"
  ON doctors FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "doctors_insert_authenticated"
  ON doctors FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "doctors_update_authenticated"
  ON doctors FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "doctors_delete_authenticated"
  ON doctors FOR DELETE
  TO authenticated
  USING (true);

-- Testimonials
CREATE TABLE IF NOT EXISTS testimonials (
  id                uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name      text         NOT NULL,
  patient_photo_url text,
  rating            smallint     NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment           text,
  is_featured       boolean      DEFAULT false NOT NULL,
  display_order     integer      DEFAULT 0 NOT NULL,
  created_at        timestamptz  DEFAULT now() NOT NULL,
  updated_at        timestamptz  DEFAULT now() NOT NULL
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "testimonials_select_public"
  ON testimonials FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "testimonials_insert_authenticated"
  ON testimonials FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "testimonials_update_authenticated"
  ON testimonials FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "testimonials_delete_authenticated"
  ON testimonials FOR DELETE
  TO authenticated
  USING (true);

-- Appointments
CREATE TABLE IF NOT EXISTS appointments (
  id                  uuid         PRIMARY KEY DEFAULT gen_random_uuid(),
  preferred_doctor_id uuid         REFERENCES doctors(id) ON DELETE SET NULL,
  patient_name        text         NOT NULL,
  patient_email       text         NOT NULL CHECK (patient_email ~* '^[^@]+@[^@]+$'),
  patient_phone       text,
  appointment_date    date         NOT NULL,
  appointment_time    text         NOT NULL,
  reason_for_visit    text,
  status              text         NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  notes               text,
  created_at          timestamptz  DEFAULT now() NOT NULL,
  updated_at          timestamptz  DEFAULT now() NOT NULL
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "appointments_select_authenticated"
  ON appointments FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "appointments_insert_public"
  ON appointments FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "appointments_update_authenticated"
  ON appointments FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "appointments_delete_authenticated"
  ON appointments FOR DELETE
  TO authenticated
  USING (true);

-- Indexes (1 default per table: created_at DESC for public tables)
CREATE INDEX IF NOT EXISTS idx_doctors_created_at ON doctors (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_testimonials_created_at ON testimonials (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_appointments_created_at ON appointments (created_at DESC);

-- updated_at trigger function (shared across all tables)
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_updated_at ON doctors;
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON doctors
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();

DROP TRIGGER IF EXISTS set_updated_at ON testimonials;
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON testimonials
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();

DROP TRIGGER IF EXISTS set_updated_at ON appointments;
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON appointments
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();

-- Seed doctors — inferred from requirement (dental clinic)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM doctors LIMIT 1) THEN
    INSERT INTO doctors (name, specialty, bio, photo_url, display_order, is_active) VALUES
      ('Dr. Sarah Mitchell', 'General Dentistry', 'Dr. Mitchell brings over 15 years of experience in general and cosmetic dentistry. She is passionate about creating comfortable dental experiences for patients of all ages and specializes in minimally invasive procedures.', 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80', 1, true),
      ('Dr. James Chen', 'Orthodontics', 'Dr. Chen is a board-certified orthodontist with a focus on Invisalign and traditional braces. He has helped over 2,000 patients achieve their perfect smile with personalized treatment plans.', 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80', 2, true),
      ('Dr. Amara Okafor', 'Pediatric Dentistry', 'Dr. Okafor specializes in making dental visits fun and stress-free for children. With advanced training in pediatric sedation and behavior management, she ensures every child leaves with a smile.', 'https://images.unsplash.com/photo-1594824476967-48c8b964ac31?w=800&q=80', 3, true),
      ('Dr. Michael Torres', 'Oral Surgery', 'Dr. Torres is an experienced oral and maxillofacial surgeon skilled in wisdom teeth extraction, dental implants, and corrective jaw surgery. He is known for his gentle approach and excellent patient outcomes.', 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80', 4, true),
      ('Dr. Emily Larson', 'Periodontics', 'Dr. Larson focuses on gum health and dental implantology. She treats periodontal disease with the latest laser techniques and has a high success rate with implant placement and bone regeneration.', 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=800&q=80', 5, true),
      ('Dr. Raj Patel', 'Endodontics', 'Dr. Patel is an endodontist specializing in root canal therapy and dental pulp treatment. Using advanced microsurgical techniques, he saves teeth that would otherwise need extraction.', 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&q=80', 6, true);
  END IF;
END $$;

-- Seed testimonials — inferred from requirement (dental clinic patient reviews)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM testimonials LIMIT 1) THEN
    INSERT INTO testimonials (patient_name, patient_photo_url, rating, comment, is_featured, display_order) VALUES
      ('Maria Gonzalez', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80', 5, 'Absolutely wonderful experience! Dr. Mitchell made me feel at ease from the moment I walked in. My teeth have never looked better. The whole team is friendly and professional.', true, 1),
      ('David Park', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', 5, 'I was terrified of the dentist my whole life until I found this clinic. Dr. Chen explained every step of my Invisalign treatment and the results exceeded my expectations.', true, 2),
      ('Sophie Williams', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80', 4, 'My kids love Dr. Okafor! She makes every visit fun and educational. They actually look forward to their dental appointments now. Highly recommend for any family.', true, 3),
      ('Robert Kim', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80', 5, 'Dr. Torres handled my wisdom teeth extraction perfectly. Minimal pain and fast recovery. I was back to normal within a few days. Truly skilled surgeon.', false, 4),
      ('Hannah Edwards', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80', 4, 'After struggling with gum issues for years, Dr. Larson developed a treatment plan that finally worked. My gums are healthier than ever. So grateful for her expertise.', false, 5),
      ('Marcus Johnson', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=80', 5, 'I was told by another dentist that my tooth needed to be pulled, but Dr. Patel saved it with a root canal. Painless procedure and great follow-up care. Cannot recommend enough!', false, 6);
  END IF;
END $$;

-- Seed appointments — inferred from requirement (sample booking data)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM appointments LIMIT 1) THEN
    INSERT INTO appointments (patient_name, patient_email, patient_phone, preferred_doctor_id, appointment_date, appointment_time, reason_for_visit, status, notes) VALUES
      ('Jennifer Adams', 'jennifer.adams@email.com', '+1-555-0101', (SELECT id FROM doctors WHERE name = 'Dr. Sarah Mitchell' LIMIT 1), '2026-06-15', '09:00 AM', 'Routine cleaning and checkup', 'pending', NULL),
      ('Tom Bradley', 'tom.bradley@email.com', '+1-555-0102', (SELECT id FROM doctors WHERE name = 'Dr. James Chen' LIMIT 1), '2026-06-16', '10:30 AM', 'Invisalign consultation', 'confirmed', 'Patient is interested in Invisalign Lite'),
      ('Priya Sharma', 'priya.sharma@email.com', NULL, NULL, '2026-06-17', '02:00 PM', 'Tooth pain in lower right molar', 'pending', NULL),
      ('Carlos Mendez', 'carlos.m@email.com', '+1-555-0104', (SELECT id FROM doctors WHERE name = 'Dr. Michael Torres' LIMIT 1), '2026-06-18', '11:00 AM', 'Wisdom teeth evaluation', 'pending', 'Patient has x-rays from previous dentist'),
      ('Laura Chen', 'laura.chen@email.com', '+1-555-0105', (SELECT id FROM doctors WHERE name = 'Dr. Emily Larson' LIMIT 1), '2026-06-19', '03:30 PM', 'Gum bleeding and sensitivity', 'completed', 'Follow-up scheduled in 3 months'),
      ('Ahmed Youssef', 'ahmed.y@email.com', '+1-555-0106', (SELECT id FROM doctors WHERE name = 'Dr. Raj Patel' LIMIT 1), '2026-06-20', '09:30 AM', 'Possible root canal needed', 'cancelled', 'Patient rescheduled for next month');
  END IF;
END $$;