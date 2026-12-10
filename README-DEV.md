# Desenvolvimento — Central de Estudos

## Requisitos
- Node.js 20.9 ou superior
- npm

## Interface
1. Clone o repositório.
2. Instale as dependências: `npm install`.
3. Copie `.env.example` para `.env.local`.
4. Inicie: `npm run dev`.
5. Acesse http://localhost:3000.

## TutorIA
A interface estática chama um backend separado quando `NEXT_PUBLIC_ASSISTANT_API_URL` está configurada. O backend de referência fica em `worker/` e usa Groq no servidor. Configure `GROQ_API_KEY` como secret do provedor de hospedagem do Worker; nunca use prefixo `NEXT_PUBLIC_` para segredos.

Sem URL de backend, o chat mantém o histórico local e informa que a IA não está conectada. Não simula respostas.

## Publicação
O site continua sendo exportado estaticamente para GitHub Pages. A execução da IA, tarefas agendadas e notificações exigem serviços externos persistentes; GitHub Pages não executa rotas de servidor nem workers depois que o navegador fecha.

## Segurança e estado
- Nunca envie `.env.local` ao GitHub.
- Nunca coloque chaves privadas no frontend.
- Antes de usar com dados reais, implementar autenticação, políticas de acesso, armazenamento remoto privado e limites de uso.
- O modo férias não preenche compromissos antigos automaticamente.
- Recursos só devem ser marcados como disponíveis após teste no ambiente de destino.
