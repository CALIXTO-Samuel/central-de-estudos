# Desenvolvimento — Central de Estudos

## Requisitos
- Node.js 20.9 ou superior
- npm

## Executar localmente
1. Clone o repositório.
2. Instale as dependências: `npm install`.
3. Copie `.env.example` para `.env.local`.
4. Para habilitar o tutor, adicione sua chave em `GROQ_API_KEY` no arquivo local.
5. Inicie: `npm run dev`.
6. Acesse http://localhost:3000.

## Segurança
- Nunca envie `.env.local` ao GitHub.
- Nunca coloque chaves privadas em variáveis `NEXT_PUBLIC_*`.
- A rota `/api/assistant` executa chamadas à Groq exclusivamente no servidor.
- Não registre informações pessoais ou escolares reais em arquivos de demonstração.
- Antes de usar com dados reais, implementar autenticação, políticas de acesso e banco privado.

## Estado
A fundação visual e a rota inicial do tutor estão implementadas. Autenticação, banco de dados, persistência entre dispositivos e os módulos acadêmicos serão construídos nas próximas etapas.
