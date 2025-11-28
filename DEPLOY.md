# Guia de Deploy - GoCasa360

## ✅ HTTPS Automático Configurado

O projeto já está configurado para ter **HTTPS automático** em produção. Os arquivos de configuração já foram criados:

- ✅ `public/_redirects` - Configuração Netlify
- ✅ `public/netlify.toml` - Configuração avançada Netlify
- ✅ `vercel.json` - Configuração Vercel

---

## 🚀 Opções de Deploy

### **Opção 1: Netlify (Recomendado)**

#### **Deploy via Interface Web:**

1. Acesse [netlify.com](https://netlify.com) e faça login
2. Clique em "Add new site" → "Import an existing project"
3. Conecte seu repositório Git (GitHub/GitLab/Bitbucket)
4. Configure:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Clique em "Deploy site"

**HTTPS:** Habilitado automaticamente ✅

#### **Deploy via CLI:**

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

---

### **Opção 2: Vercel**

#### **Deploy via Interface Web:**

1. Acesse [vercel.com](https://vercel.com) e faça login
2. Clique em "Add New" → "Project"
3. Importe seu repositório Git
4. Vercel detecta automaticamente as configurações
5. Clique em "Deploy"

**HTTPS:** Habilitado automaticamente ✅

#### **Deploy via CLI:**

```bash
# Instalar Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

---

### **Opção 3: GitHub Pages**

1. No repositório GitHub, vá em "Settings" → "Pages"
2. Em "Build and deployment":
   - Source: GitHub Actions
3. Crie `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

**HTTPS:** Habilitado automaticamente para `*.github.io` ✅

---

## 🔐 Configuração de Segurança HTTPS

O projeto já inclui os seguintes headers de segurança:

- ✅ **Strict-Transport-Security** - Força HTTPS
- ✅ **X-Frame-Options** - Previne clickjacking
- ✅ **X-Content-Type-Options** - Previne MIME sniffing
- ✅ **X-XSS-Protection** - Proteção contra XSS
- ✅ **Referrer-Policy** - Controle de referrer

---

## 🌍 Variáveis de Ambiente

Não esqueça de configurar as variáveis de ambiente na plataforma de deploy:

### **Netlify:**
Site settings → Environment variables → Add variables

### **Vercel:**
Project Settings → Environment Variables → Add

### **Variáveis necessárias:**
```
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anonima
```

⚠️ **Importante:** As variáveis de ambiente do arquivo `.env` local NÃO são enviadas ao deploy. Você precisa configurá-las manualmente na plataforma.

---

## 🔧 Domínio Customizado

### **Netlify:**
1. Site settings → Domain management → Add custom domain
2. Adicione seu domínio (ex: `gocasa360.com`)
3. Configure os DNS records conforme instruções
4. HTTPS é configurado automaticamente via Let's Encrypt ✅

### **Vercel:**
1. Project Settings → Domains
2. Adicione seu domínio
3. Configure DNS conforme instruções
4. HTTPS é configurado automaticamente ✅

---

## ✅ Checklist de Deploy

- [ ] Código commitado no Git
- [ ] Variáveis de ambiente configuradas (.env não vai para produção!)
- [ ] Build local testado (`npm run build`)
- [ ] Deploy realizado
- [ ] HTTPS verificado (🔒 no navegador)
- [ ] Teste todas as rotas do app
- [ ] Teste autenticação Supabase
- [ ] Verifique console do navegador (sem erros)

---

## 🆘 Troubleshooting

### **"Page not found" ao recarregar página:**
- ✅ Já resolvido com arquivos de configuração (`_redirects`, `netlify.toml`, `vercel.json`)

### **"Failed to load resource" (CORS):**
- Verifique se as variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` estão configuradas

### **HTTPS não funciona:**
- Aguarde 5-10 minutos após o deploy (provisionamento do certificado)
- Verifique se o domínio está apontando corretamente (DNS)

### **Imagens não carregam:**
- Verifique se as imagens estão na pasta `public/`
- Caminhos devem começar com `/` (ex: `/logo.png`)

---

## 📞 Suporte

Se tiver problemas:
1. Verifique os logs da plataforma de deploy
2. Verifique o console do navegador (F12)
3. Teste localmente com `npm run build && npm run preview`

---

**🎉 Seu site estará disponível com HTTPS automaticamente após o deploy!**
