/*
  # Schema Completo da Plataforma GoCasa360
  
  ## Visão Geral
  Este schema cria uma plataforma completa de gestão imobiliária similar ao Quinto Andar,
  permitindo que proprietários e inquilinos gerenciem 100% das operações online.

  ## Novas Tabelas
  
  ### `user_profiles`
  Perfis de usuários complementares ao auth.users do Supabase
  - `id` (uuid, primary key, referencia auth.users)
  - `full_name` (text) - Nome completo
  - `cpf` (text, unique) - CPF do usuário
  - `phone` (text) - Telefone
  - `user_type` (text) - Tipo: 'owner', 'tenant', 'both'
  - `avatar_url` (text) - URL da foto de perfil
  - `address` (jsonb) - Endereço completo
  - `verified` (boolean) - Se usuário foi verificado
  - `created_at` (timestamptz)

  ### `contracts`
  Contratos de locação
  - `id` (uuid, primary key)
  - `property_id` (uuid, foreign key)
  - `owner_id` (uuid, foreign key to user_profiles)
  - `tenant_id` (uuid, foreign key to user_profiles)
  - `start_date` (date) - Data de início
  - `end_date` (date) - Data de término
  - `monthly_rent` (numeric) - Valor do aluguel mensal
  - `deposit_amount` (numeric) - Valor do depósito/caução
  - `status` (text) - Status: 'pending', 'active', 'expired', 'cancelled'
  - `contract_url` (text) - URL do documento do contrato
  - `terms` (jsonb) - Termos e condições
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### `payments`
  Pagamentos de aluguel
  - `id` (uuid, primary key)
  - `contract_id` (uuid, foreign key)
  - `amount` (numeric) - Valor
  - `due_date` (date) - Data de vencimento
  - `paid_date` (date, nullable) - Data de pagamento
  - `status` (text) - Status: 'pending', 'paid', 'overdue', 'cancelled'
  - `payment_method` (text) - Método: 'boleto', 'pix', 'card', 'transfer'
  - `reference_month` (text) - Mês de referência (YYYY-MM)
  - `boleto_url` (text, nullable) - URL do boleto
  - `receipt_url` (text, nullable) - URL do comprovante
  - `notes` (text) - Observações
  - `created_at` (timestamptz)

  ### `visits`
  Agendamento de visitas aos imóveis
  - `id` (uuid, primary key)
  - `property_id` (uuid, foreign key)
  - `visitor_id` (uuid, foreign key to user_profiles)
  - `scheduled_date` (timestamptz) - Data e hora agendada
  - `status` (text) - Status: 'pending', 'confirmed', 'completed', 'cancelled'
  - `visitor_name` (text) - Nome do visitante
  - `visitor_phone` (text) - Telefone do visitante
  - `visitor_email` (text) - Email do visitante
  - `notes` (text) - Observações
  - `created_at` (timestamptz)

  ### `maintenance_requests`
  Chamados de manutenção
  - `id` (uuid, primary key)
  - `property_id` (uuid, foreign key)
  - `contract_id` (uuid, foreign key)
  - `tenant_id` (uuid, foreign key to user_profiles)
  - `title` (text) - Título do chamado
  - `description` (text) - Descrição detalhada
  - `category` (text) - Categoria: 'plumbing', 'electrical', 'cleaning', 'other'
  - `priority` (text) - Prioridade: 'low', 'medium', 'high', 'urgent'
  - `status` (text) - Status: 'open', 'in_progress', 'resolved', 'closed'
  - `images` (jsonb) - URLs das fotos do problema
  - `assigned_to` (text, nullable) - Profissional designado
  - `resolution_notes` (text, nullable) - Notas da resolução
  - `created_at` (timestamptz)
  - `resolved_at` (timestamptz, nullable)

  ### `messages`
  Sistema de mensagens entre usuários
  - `id` (uuid, primary key)
  - `property_id` (uuid, foreign key, nullable)
  - `sender_id` (uuid, foreign key to user_profiles)
  - `recipient_id` (uuid, foreign key to user_profiles)
  - `subject` (text) - Assunto
  - `message` (text) - Conteúdo da mensagem
  - `read` (boolean) - Se foi lida
  - `read_at` (timestamptz, nullable) - Quando foi lida
  - `created_at` (timestamptz)

  ### `documents`
  Documentos relacionados a contratos e imóveis
  - `id` (uuid, primary key)
  - `contract_id` (uuid, foreign key, nullable)
  - `property_id` (uuid, foreign key, nullable)
  - `uploaded_by` (uuid, foreign key to user_profiles)
  - `document_type` (text) - Tipo: 'contract', 'receipt', 'identity', 'proof_residence', 'other'
  - `file_name` (text) - Nome do arquivo
  - `file_url` (text) - URL do arquivo
  - `file_size` (integer) - Tamanho em bytes
  - `verified` (boolean) - Se foi verificado
  - `created_at` (timestamptz)

  ## Modificações na Tabela Existente
  
  ### `properties`
  Adicionar campos para gestão completa
  - `owner_id` (uuid, foreign key to user_profiles)
  - `status` (text) - Status: 'available', 'rented', 'maintenance', 'unavailable'
  - `condominium_fee` (numeric) - Taxa de condomínio
  - `iptu_annual` (numeric) - IPTU anual
  - `accepts_pets` (boolean) - Aceita animais
  - `furnished` (boolean) - Mobiliado
  - `parking_spaces` (integer) - Vagas de garagem

  ## Segurança (RLS)
  - Habilitar RLS em todas as novas tabelas
  - Usuários podem ver apenas seus próprios dados
  - Proprietários veem dados de seus imóveis e contratos
  - Inquilinos veem dados de seus contratos ativos
  
  ## Índices
  Criar índices para otimizar consultas frequentes
*/

-- User Profiles
CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL,
  cpf text UNIQUE,
  phone text,
  user_type text NOT NULL CHECK (user_type IN ('owner', 'tenant', 'both')),
  avatar_url text,
  address jsonb DEFAULT '{}'::jsonb,
  verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON user_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON user_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Adicionar campos à tabela properties
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'properties' AND column_name = 'owner_id') THEN
    ALTER TABLE properties ADD COLUMN owner_id uuid REFERENCES user_profiles(id);
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'properties' AND column_name = 'status') THEN
    ALTER TABLE properties ADD COLUMN status text DEFAULT 'available' CHECK (status IN ('available', 'rented', 'maintenance', 'unavailable'));
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'properties' AND column_name = 'condominium_fee') THEN
    ALTER TABLE properties ADD COLUMN condominium_fee numeric DEFAULT 0;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'properties' AND column_name = 'iptu_annual') THEN
    ALTER TABLE properties ADD COLUMN iptu_annual numeric DEFAULT 0;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'properties' AND column_name = 'accepts_pets') THEN
    ALTER TABLE properties ADD COLUMN accepts_pets boolean DEFAULT false;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'properties' AND column_name = 'furnished') THEN
    ALTER TABLE properties ADD COLUMN furnished boolean DEFAULT false;
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'properties' AND column_name = 'parking_spaces') THEN
    ALTER TABLE properties ADD COLUMN parking_spaces integer DEFAULT 0;
  END IF;
END $$;

-- Contracts
CREATE TABLE IF NOT EXISTS contracts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE NOT NULL,
  owner_id uuid REFERENCES user_profiles(id) NOT NULL,
  tenant_id uuid REFERENCES user_profiles(id) NOT NULL,
  start_date date NOT NULL,
  end_date date NOT NULL,
  monthly_rent numeric NOT NULL,
  deposit_amount numeric DEFAULT 0,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'expired', 'cancelled')),
  contract_url text,
  terms jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owners can view their contracts"
  ON contracts FOR SELECT
  TO authenticated
  USING (auth.uid() = owner_id);

CREATE POLICY "Tenants can view their contracts"
  ON contracts FOR SELECT
  TO authenticated
  USING (auth.uid() = tenant_id);

-- Payments
CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_id uuid REFERENCES contracts(id) ON DELETE CASCADE NOT NULL,
  amount numeric NOT NULL,
  due_date date NOT NULL,
  paid_date date,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'overdue', 'cancelled')),
  payment_method text CHECK (payment_method IN ('boleto', 'pix', 'card', 'transfer')),
  reference_month text NOT NULL,
  boleto_url text,
  receipt_url text,
  notes text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Contract parties can view payments"
  ON payments FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM contracts
      WHERE contracts.id = payments.contract_id
      AND (contracts.owner_id = auth.uid() OR contracts.tenant_id = auth.uid())
    )
  );

-- Visits
CREATE TABLE IF NOT EXISTS visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE NOT NULL,
  visitor_id uuid REFERENCES user_profiles(id),
  scheduled_date timestamptz NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  visitor_name text NOT NULL,
  visitor_phone text NOT NULL,
  visitor_email text NOT NULL,
  notes text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE visits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Property owners can view visits"
  ON visits FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM properties
      WHERE properties.id = visits.property_id
      AND properties.owner_id = auth.uid()
    )
  );

CREATE POLICY "Visitors can view their visits"
  ON visits FOR SELECT
  TO authenticated
  USING (auth.uid() = visitor_id);

CREATE POLICY "Anyone can create visits"
  ON visits FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Maintenance Requests
CREATE TABLE IF NOT EXISTS maintenance_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE NOT NULL,
  contract_id uuid REFERENCES contracts(id) ON DELETE CASCADE NOT NULL,
  tenant_id uuid REFERENCES user_profiles(id) NOT NULL,
  title text NOT NULL,
  description text NOT NULL,
  category text CHECK (category IN ('plumbing', 'electrical', 'cleaning', 'other')),
  priority text DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  status text DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved', 'closed')),
  images jsonb DEFAULT '[]'::jsonb,
  assigned_to text,
  resolution_notes text,
  created_at timestamptz DEFAULT now(),
  resolved_at timestamptz
);

ALTER TABLE maintenance_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Tenants can view their requests"
  ON maintenance_requests FOR SELECT
  TO authenticated
  USING (auth.uid() = tenant_id);

CREATE POLICY "Owners can view property requests"
  ON maintenance_requests FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM properties
      WHERE properties.id = maintenance_requests.property_id
      AND properties.owner_id = auth.uid()
    )
  );

CREATE POLICY "Tenants can create requests"
  ON maintenance_requests FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = tenant_id);

-- Messages
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid REFERENCES properties(id) ON DELETE SET NULL,
  sender_id uuid REFERENCES user_profiles(id) NOT NULL,
  recipient_id uuid REFERENCES user_profiles(id) NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  read boolean DEFAULT false,
  read_at timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their messages"
  ON messages FOR SELECT
  TO authenticated
  USING (auth.uid() = sender_id OR auth.uid() = recipient_id);

CREATE POLICY "Users can send messages"
  ON messages FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "Recipients can update read status"
  ON messages FOR UPDATE
  TO authenticated
  USING (auth.uid() = recipient_id)
  WITH CHECK (auth.uid() = recipient_id);

-- Documents
CREATE TABLE IF NOT EXISTS documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_id uuid REFERENCES contracts(id) ON DELETE CASCADE,
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE,
  uploaded_by uuid REFERENCES user_profiles(id) NOT NULL,
  document_type text CHECK (document_type IN ('contract', 'receipt', 'identity', 'proof_residence', 'other')),
  file_name text NOT NULL,
  file_url text NOT NULL,
  file_size integer,
  verified boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their documents"
  ON documents FOR SELECT
  TO authenticated
  USING (
    auth.uid() = uploaded_by OR
    EXISTS (
      SELECT 1 FROM contracts
      WHERE contracts.id = documents.contract_id
      AND (contracts.owner_id = auth.uid() OR contracts.tenant_id = auth.uid())
    )
  );

CREATE POLICY "Users can upload documents"
  ON documents FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = uploaded_by);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_contracts_property ON contracts(property_id);
CREATE INDEX IF NOT EXISTS idx_contracts_owner ON contracts(owner_id);
CREATE INDEX IF NOT EXISTS idx_contracts_tenant ON contracts(tenant_id);
CREATE INDEX IF NOT EXISTS idx_contracts_status ON contracts(status);

CREATE INDEX IF NOT EXISTS idx_payments_contract ON payments(contract_id);
CREATE INDEX IF NOT EXISTS idx_payments_status ON payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_due_date ON payments(due_date);

CREATE INDEX IF NOT EXISTS idx_visits_property ON visits(property_id);
CREATE INDEX IF NOT EXISTS idx_visits_scheduled_date ON visits(scheduled_date);

CREATE INDEX IF NOT EXISTS idx_maintenance_property ON maintenance_requests(property_id);
CREATE INDEX IF NOT EXISTS idx_maintenance_tenant ON maintenance_requests(tenant_id);
CREATE INDEX IF NOT EXISTS idx_maintenance_status ON maintenance_requests(status);

CREATE INDEX IF NOT EXISTS idx_messages_sender ON messages(sender_id);
CREATE INDEX IF NOT EXISTS idx_messages_recipient ON messages(recipient_id);
CREATE INDEX IF NOT EXISTS idx_messages_read ON messages(read);

CREATE INDEX IF NOT EXISTS idx_properties_owner ON properties(owner_id);
CREATE INDEX IF NOT EXISTS idx_properties_status ON properties(status);
