# Backend da TutorIA — Cloudflare Worker

Este Worker mantém a chave da Groq no servidor e oferece a rota \`POST /api/assistant\`.

## Recursos implementados

- Chat de tutoria com contexto acadêmico.
- Análise estruturada de atividades, provas e simulados, questão por questão.
- Sugestões estruturadas de cartões e registros de erro, sem salvamento automático.
- Leitura de imagens JPG, PNG e WebP pelo modelo multimodal Qwen.
- Recebimento de texto extraído de PDFs pelo navegador com PDF.js.
- Validação de entrada, CORS, limite de tamanho e timeout.
- Cartões e erros sugeridos só entram nos registros locais depois da confirmação do estudante.

## Pré-requisitos

- Conta Cloudflare com acesso a Workers.
- Chave Groq guardada como secret.
- Domínio/origem pública do site definida em \`APP_ORIGIN\`.

## Publicação do Worker

1. Instale Wrangler: \`npm install -g wrangler\`.
2. Entre na conta: \`wrangler login\`.
3. Acesse a pasta \`worker/\`.
4. Configure o segredo: \`wrangler secret put GROQ_API_KEY\`.
5. Confira \`wrangler.toml\`: origem \`https://calixto-samuel.github.io\`, modelo de texto e modelo multimodal.
6. Publique: \`wrangler deploy\`.
7. Copie a URL HTTPS do Worker.
8. No GitHub, abra **Settings → Secrets and variables → Actions → Variables** e crie \`NEXT_PUBLIC_ASSISTANT_API_URL\` com a URL do Worker, sem barra final.
9. Envie um novo commit para \`main\` ou execute novamente o workflow **Deploy to GitHub Pages**.
10. Teste \`GET /api/health\`, uma conversa normal, uma análise de texto e uma análise com imagem.

O workflow de build lê a variável \`NEXT_PUBLIC_ASSISTANT_API_URL\`. Sem ela, o site continua funcionando localmente, mas informa que a IA não está conectada.

## Segurança antes de usar

O site é público e não possui login nesta fase. CORS não é autenticação e não impede chamadas automatizadas. Antes de liberar o Worker para uso cotidiano, configure no Cloudflare uma regra de rate limiting para \`/api/assistant\`, monitore consumo e configure limites de uso da chave Groq. Não compartilhe a URL do Worker publicamente. Não envie documentos pessoais, dados sensíveis ou informações de terceiros. O conteúdo e as imagens enviados são processados pelo provedor de IA.

Não coloque a chave Groq no frontend, no GitHub, em variáveis \`NEXT_PUBLIC_*\` ou neste arquivo. A chave deve existir apenas como secret do Worker.

## Limitações

- PDFs com texto selecionável têm o texto extraído no navegador. PDF escaneado sem camada de texto precisa ser enviado como fotos das páginas.
- A leitura de imagem depende da disponibilidade do modelo multimodal configurado.
- Não há autenticação individual, banco remoto, sincronização entre dispositivos ou armazenamento de anexos.
- Não há execução proativa em segundo plano nem notificações com o site fechado.
- O estudante deve conferir qualquer análise, correção ou cartão sugerido antes de registrar.
