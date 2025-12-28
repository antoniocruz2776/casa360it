/*
  # Sistema de Favoritos

  ## 1. Nova Tabela: favorites
  Tabela para gerenciar propriedades favoritadas pelos usuários
  
  ### Colunas:
  - `id` (uuid, primary key) - ID único do favorito
  - `user_id` (uuid, foreign key) - Referência ao usuário
  - `property_id` (uuid, foreign key) - Referência à propriedade
  - `created_at` (timestamptz) - Data de criação
  
  ### Índices:
  - Índice único em (user_id, property_id) para evitar duplicatas
  - Índice em user_id para queries rápidas
  
  ## 2. Segurança RLS
  - Usuários só podem ver seus próprios favoritos
  - Usuários podem adicionar e remover favoritos
*/

-- Criar tabela de favoritos
CREATE TABLE IF NOT EXISTS favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  property_id uuid REFERENCES properties(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL,
  UNIQUE(user_id, property_id)
);

-- Índices para favoritos
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_property_id ON favorites(property_id);

-- RLS para favoritos
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own favorites"
  ON favorites FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create own favorites"
  ON favorites FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own favorites"
  ON favorites FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
