-- Supabase Schema for Leads

-- Create the ENUM type for Lead Status
CREATE TYPE lead_status AS ENUM ('New', 'Contacted', 'Site Visit Scheduled', 'Converted', 'Lost');

-- Create the leads table
CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  location TEXT NOT NULL,
  "propertyType" TEXT NOT NULL,
  budget TEXT NOT NULL,
  "tenantType" TEXT NOT NULL,
  furnishing TEXT NOT NULL,
  "moveInDate" TEXT NOT NULL,
  requirements TEXT,
  source TEXT DEFAULT 'meta_ad',
  status lead_status DEFAULT 'New',
  "createdAt" TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security (RLS)
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (useful for the chat interface collecting leads)
CREATE POLICY "Allow anonymous inserts" ON leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow authenticated users (admin) to read and update
CREATE POLICY "Allow authenticated full access" ON leads
  FOR ALL
  TO authenticated
  USING (true);
