/*
  # Atualizar User Profiles para Suporte Internacional
  
  ## Mudanças
  
  ### Tabela `user_profiles`
  Renomear e adicionar campos para suportar diferentes países:
  - Renomear `cpf` para `tax_id` (suporta CPF/Codice Fiscale/Tax ID)
  - Adicionar `country` (país do usuário)
  - Adicionar `locale` (idioma preferido)
  
  ## Notas
  - `tax_id` pode conter CPF (Brasil), Codice Fiscale (Itália), ou qualquer Tax ID
  - Mantém compatibilidade com dados existentes
*/

-- Adicionar coluna country se não existir
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'country') THEN
    ALTER TABLE user_profiles ADD COLUMN country text DEFAULT 'IT';
  END IF;
END $$;

-- Adicionar coluna locale se não existir
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'locale') THEN
    ALTER TABLE user_profiles ADD COLUMN locale text DEFAULT 'it';
  END IF;
END $$;

-- Renomear cpf para tax_id se ainda não foi renomeado
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'cpf') THEN
    ALTER TABLE user_profiles RENAME COLUMN cpf TO tax_id;
  END IF;
END $$;

-- Adicionar comentários para documentação
COMMENT ON COLUMN user_profiles.tax_id IS 'Tax identification number (CPF for Brazil, Codice Fiscale for Italy, Tax ID for others)';
COMMENT ON COLUMN user_profiles.country IS 'User country code (IT, US, BR, etc)';
COMMENT ON COLUMN user_profiles.locale IS 'User preferred language (it, en, pt)';
