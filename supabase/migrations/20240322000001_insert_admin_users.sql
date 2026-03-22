-- Insert admin users
INSERT INTO contacts (name, email, phone, password, role)
VALUES 
  ('Fernanda', 'fernanda@atelier.com', '999999999', 'Fernanda@Atelie2026', 'admin'),
  ('Osório', 'osorio@atelier.com', '999999998', 'Osorio@Atelie2026', 'admin')
ON CONFLICT (email) DO NOTHING;
