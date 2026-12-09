
ALTER TABLE public.reservations
  ADD CONSTRAINT reservations_full_name_len CHECK (char_length(full_name) BETWEEN 1 AND 120),
  ADD CONSTRAINT reservations_email_len CHECK (char_length(email) BETWEEN 3 AND 254),
  ADD CONSTRAINT reservations_email_format CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  ADD CONSTRAINT reservations_phone_len CHECK (char_length(phone) BETWEEN 4 AND 40),
  ADD CONSTRAINT reservations_message_len CHECK (message IS NULL OR char_length(message) <= 2000),
  ADD CONSTRAINT reservations_guests_range CHECK (guests BETWEEN 1 AND 10),
  ADD CONSTRAINT reservations_dates_order CHECK (departure > arrival),
  ADD CONSTRAINT reservations_nights_positive CHECK (nights > 0 AND nights <= 365),
  ADD CONSTRAINT reservations_totals_positive CHECK (nightly_rate >= 0 AND total_price >= 0);
