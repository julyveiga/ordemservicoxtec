# Sistema de Ordem de Serviço (Mobile-First)

Sistema para assistência técnica de eletrodomésticos com foco em uso no celular pelo técnico e painel administrativo para gestão.

## Stack

- Frontend: React + TypeScript + Vite
- UI: Tailwind CSS
- Backend/Auth/Storage/DB: Supabase (PostgreSQL)
- Deploy sugerido: Vercel

## Como rodar localmente

1. Instale dependências:

```bash
npm install
```

2. Configure variáveis de ambiente:

```bash
cp .env.example .env
```

3. Execute em desenvolvimento:

```bash
npm run dev
```

4. Build de produção:

```bash
npm run build
```

## Estrutura proposta de pastas

```txt
src/
  components/
    layout/          # shell e navegação
    ui/              # componentes reutilizáveis (Button, Input)
  lib/               # utilitários e cliente Supabase
  mocks/             # dados de teste
  modules/
    auth/
    clients/
    dashboard/
    reports/
    service-orders/
    warranty/
```

## Telas implementadas na base

- Login
- Dashboard técnico
- Dashboard admin
- Nova ordem de serviço (formulário por blocos)
- Lista de ordens
- Detalhe da ordem
- Histórico por cliente
- Relatórios (estrutura inicial)
- Garantias (ativas/vencidas)

## Componentes reutilizáveis sugeridos

- `Button` (variantes primária/secundária)
- `Input` (campo padrão com estilo mobile)
- `AppShell` (layout comum com navegação)
- `SignatureCanvas` (captura de assinatura)
- `StatusBadge` (pode ser extraído em melhoria)
- `MoneyInput` e `MaskedInput` (próxima evolução)

## Estratégia de autenticação e permissões

- Auth com Supabase Auth (`auth.users`)
- Perfil em `public.users` com `role` (`admin`, `technician`, `attendant`)
- RLS habilitado
- Regras:
  - Admin: visualiza/edita tudo
  - Técnico: visualiza/edita ordens próprias (quando configurado)
  - Atendente: apoio de cadastro/listagem de clientes e ordens

As políticas de RLS e funções estão em `supabase/schema.sql`.

## Banco de dados e regras de negócio

Arquivos:

- `supabase/schema.sql`: tabelas, tipos, triggers, histórico e políticas
- `supabase/seed.sql`: dados iniciais

Regras implementadas via trigger:

- Geração automática do número da OS
- Data de abertura automática
- `concluded_at` quando status vira concluída
- Cálculo automático de total (`travel_fee + service_fee - discount`)
- Cálculo de garantia (`warranty_end`, `warranty_status`)
- Histórico de alterações em `service_order_history`

## Como gerar PDF da ordem

No detalhe da OS:

- Captura da área com `html2canvas`
- Geração de PDF com `jsPDF`
- Download no dispositivo com nome da OS

## Como registrar assinatura digital

- Componente `react-signature-canvas` na tela de OS
- Salva em Base64 (`image/png`) no frontend
- Em produção, enviar para Supabase Storage e persistir URL em `customer_signature_url`

## Como salvar fotos no Supabase Storage

Fluxo recomendado:

1. Criar bucket `service-orders`
2. Nomear arquivo com padrão: `orders/{order_id}/{timestamp}-{file_name}`
3. Upload com `supabase.storage.from('service-orders').upload(...)`
4. Persistir URL pública/assinada em `service_order_attachments`

## Dados mockados

Dados locais em `src/mocks/data.ts` para validar UX e fluxo sem bloquear no backend.

## Próximas melhorias / trade-offs

- Integração total com Supabase (substituir mocks por queries reais)
- Wizard de formulário por etapas com validação Zod por etapa
- Filtros avançados por período/técnico/status
- Geração de PDF server-side para padronização
- Modo offline-first com sincronização posterior
- Testes E2E mobile (Playwright) e testes de componentes
