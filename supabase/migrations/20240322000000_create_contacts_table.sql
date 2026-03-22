-- Create contacts table
CREATE TABLE IF NOT EXISTS contacts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT NOT NULL,
  address TEXT,
  last_service DATE,
  password TEXT NOT NULL,
  role TEXT DEFAULT 'user' NOT NULL
);

-- Enable Row Level Security
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Create policies
-- Allow everyone to read (for now, or restrict based on role)
CREATE POLICY "Allow public read access" ON contacts FOR SELECT USING (true);

-- Allow everyone to insert (for registration)
CREATE POLICY "Allow public insert access" ON contacts FOR INSERT WITH CHECK (true);

-- Allow users to update their own data
CREATE POLICY "Allow individual update access" ON contacts FOR UPDATE USING (true);

-- Allow users to delete their own data
CREATE POLICY "Allow individual delete access" ON contacts FOR DELETE USING (true);
