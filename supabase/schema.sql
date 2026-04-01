-- =============================================
-- GENERAL LOGISTICS - Supabase Schema
-- Run this in Supabase SQL Editor
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- USERS TABLE (extends Supabase auth.users)
-- =============================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  phone TEXT,
  company TEXT,
  role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('admin', 'customer', 'manager')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON public.profiles FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Admins can update all profiles"
  ON public.profiles FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- =============================================
-- ORDERS TABLE
-- =============================================
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  tracking_number TEXT UNIQUE NOT NULL,
  user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  
  -- Shipment details
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'picked_up', 'in_transit', 'customs', 'out_for_delivery', 'delivered', 'cancelled')),
  service_type TEXT NOT NULL CHECK (service_type IN ('air_freight', 'ocean_freight', 'inland_transport', 'warehousing', 'ecommerce')),
  
  -- Addresses
  origin_address TEXT NOT NULL,
  origin_city TEXT NOT NULL,
  origin_country TEXT NOT NULL,
  destination_address TEXT NOT NULL,
  destination_city TEXT NOT NULL,
  destination_country TEXT NOT NULL,
  
  -- Package details
  weight DECIMAL(10,2),
  dimensions TEXT,
  description TEXT,
  
  -- Pricing
  estimated_cost DECIMAL(12,2),
  currency TEXT DEFAULT 'USD',
  
  -- Dates
  pickup_date TIMESTAMPTZ,
  estimated_delivery TIMESTAMPTZ,
  actual_delivery TIMESTAMPTZ,
  
  -- Metadata
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own orders"
  ON public.orders FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Admins can manage all orders"
  ON public.orders FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );

CREATE POLICY "Anyone can track by tracking number"
  ON public.orders FOR SELECT
  USING (true);

-- =============================================
-- ORDER TRACKING HISTORY
-- =============================================
CREATE TABLE IF NOT EXISTS public.order_tracking (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES public.orders(id) ON DELETE CASCADE,
  status TEXT NOT NULL,
  location TEXT,
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.order_tracking ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view tracking for their orders"
  ON public.order_tracking FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.orders
      WHERE orders.id = order_tracking.order_id
    )
  );

CREATE POLICY "Admins can manage tracking"
  ON public.order_tracking FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );

-- =============================================
-- SITE CONTENT (CMS)
-- =============================================
CREATE TABLE IF NOT EXISTS public.site_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  section TEXT NOT NULL,
  key TEXT NOT NULL,
  value TEXT,
  content_type TEXT DEFAULT 'text' CHECK (content_type IN ('text', 'html', 'image', 'json')),
  updated_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(section, key)
);

ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read content"
  ON public.site_content FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage content"
  ON public.site_content FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- =============================================
-- SERVICES
-- =============================================
CREATE TABLE IF NOT EXISTS public.services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  long_description TEXT,
  icon TEXT,
  image_url TEXT,
  category TEXT CHECK (category IN ('logistics_services', 'logistics_solutions', 'industries')),
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read services"
  ON public.services FOR SELECT
  USING (true);

CREATE POLICY "Admins can manage services"
  ON public.services FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- =============================================
-- CONTACT / QUOTE REQUESTS
-- =============================================
CREATE TABLE IF NOT EXISTS public.contact_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  service_interest TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'resolved', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.contact_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create contact requests"
  ON public.contact_requests FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admins can manage contact requests"
  ON public.contact_requests FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles
      WHERE id = auth.uid() AND role IN ('admin', 'manager')
    )
  );

-- =============================================
-- FUNCTIONS & TRIGGERS
-- =============================================

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_site_content_updated_at
  BEFORE UPDATE ON public.site_content
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_services_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Generate tracking number
CREATE OR REPLACE FUNCTION generate_tracking_number()
RETURNS TEXT AS $$
DECLARE
  chars TEXT := 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  result TEXT := 'GL-';
  i INTEGER;
BEGIN
  FOR i IN 1..8 LOOP
    result := result || substr(chars, floor(random() * length(chars) + 1)::integer, 1);
  END LOOP;
  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- =============================================
-- SEED DATA: Default content
-- =============================================
INSERT INTO public.site_content (section, key, value, content_type) VALUES
  ('hero', 'title', 'Global Transport & Logistics Solutions', 'text'),
  ('hero', 'subtitle', 'Delivering excellence across air, ocean, and land. Your trusted partner for seamless global supply chain management.', 'text'),
  ('hero', 'cta_text', 'Get a Quote', 'text'),
  ('about', 'title', 'About General Logistics', 'text'),
  ('about', 'description', 'With decades of experience in global logistics, we connect businesses to markets worldwide through innovative transport and supply chain solutions.', 'text'),
  ('stats', 'countries', '120+', 'text'),
  ('stats', 'shipments', '500K+', 'text'),
  ('stats', 'employees', '5,000+', 'text'),
  ('stats', 'offices', '250+', 'text')
ON CONFLICT (section, key) DO NOTHING;

-- Seed services
INSERT INTO public.services (title, slug, description, icon, category, sort_order) VALUES
  ('Air Freight', 'air-freight', 'Fast and reliable air freight services connecting you to global markets with express and standard delivery options.', 'plane', 'logistics_services', 1),
  ('Ocean Freight', 'ocean-freight', 'Cost-effective ocean freight solutions for FCL and LCL shipments across all major trade lanes worldwide.', 'ship', 'logistics_services', 2),
  ('Inland Transport', 'inland-transport', 'Comprehensive road, rail, and intermodal transport services ensuring seamless door-to-door delivery.', 'truck', 'logistics_services', 3),
  ('Customs Brokerage', 'customs-brokerage', 'Expert customs clearance services ensuring smooth regulatory compliance across borders.', 'file-check', 'logistics_services', 4),
  ('Warehousing & Distribution', 'warehousing', 'State-of-the-art warehousing and distribution solutions tailored to your business needs.', 'warehouse', 'logistics_services', 5),
  ('Supply Chain Management', 'supply-chain-management', 'End-to-end supply chain management to optimize your logistics operations and reduce costs.', 'link', 'logistics_services', 6),
  ('Supply Chain Solutions', 'supply-chain-solutions', 'Integrated supply chain solutions designed to transform your operations with visibility and control.', 'settings', 'logistics_solutions', 1),
  ('Project Solutions', 'project-solutions', 'Specialized project logistics for heavy-lift, oversized, and complex engineering projects.', 'hard-hat', 'logistics_solutions', 2),
  ('eCommerce Solutions', 'ecommerce-solutions', 'End-to-end eCommerce fulfillment from warehousing to last-mile delivery worldwide.', 'shopping-cart', 'logistics_solutions', 3),
  ('Cold Chain Solutions', 'cold-chain-solutions', 'Temperature-controlled logistics for pharmaceutical, food, and sensitive cargo.', 'thermometer', 'logistics_solutions', 4)
ON CONFLICT (slug) DO NOTHING;
