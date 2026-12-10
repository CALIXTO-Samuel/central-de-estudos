# Backend da TutorIA — Cloudflare Worker

Este Worker mantém a chave da Groq no servidor e oferece a rota `POST /api/assistant`.

## Pré-requisitos
- Conta Cloudflare com acesso a Workers.
- Chave Groq guardada como secret, nunca no repositório.
- Domínio/origem pública do site definida em `APP_ORIGIN`.

## Publicação
1. Instale Wrangler: `npm install -g wrangler`.
2. Entre na conta: `wrangler login`.
3. A partir desta pasta, configure o segredo: `wrangler secret put GROQ_API_KEY`.
4. Revise `wrangler.toml`, especialmente `APP_ORIGIN`.
5. Publique: `wrangler deploy`.
6. Copie a URL HTTPS do Worker e defina `NEXT_PUBLIC_ASSISTANT_API_URL` no ambiente de build do site com essa URL (sem barra final).
7. Faça novo build e publicação do site.
8. Teste `GET /api/health` e uma conversa real antes de habilitar para uso cotidiano.

## Limitações desta primeira versão
- Chat com Groq no backend, validação de entrada, limite de tamanho, CORS e timeout.
- Ainda não há autenticação, banco de dados, sincronização, limitação persistente por usuário, ferramentas para editar o site, filas, tarefas agendadas ou notificações.
- Não envie dados acadêmicos sensíveis antes de autenticação e políticas de acesso.
- A TutorIA recebe apenas as últimas mensagens enviadas pelo navegador e não tem acesso automático aos demais módulos.
- O endpoint público precisa receber proteção adicional contra abuso antes de produção. CORS não substitui autenticação.

## Próxima etapa
Adicionar autenticação e armazenamento privado; depois, ferramentas de leitura/edição com permissões explícitas, histórico de ações e mecanismo de desfazer. A execução autônoma em segundo plano exige scheduler/queue e canal de notificação separados.
