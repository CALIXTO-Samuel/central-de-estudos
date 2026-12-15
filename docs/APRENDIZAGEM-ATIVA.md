# Aprendizagem ativa

## Objetivo

Transformar conteúdos, atividades e erros em conhecimento que possa ser lembrado e aplicado. A área reúne cartões, revisão espaçada, análise pela TutorIA e caderno de erros.

## Cartões e revisão

- Criar, editar, excluir e filtrar cartões com disciplina/assunto, pergunta e resposta explicada.
- Revisar por vencimento e avaliar a lembrança em quatro níveis: Errei, Difícil, Bom e Fácil.
- Ajustar intervalos de forma simples e adaptativa. Os intervalos são sugestões, não medição de domínio.
- Converter registros do caderno de erros em cartões.
- Solicitar à TutorIA de 5 a 12 cartões com base em conteúdo colado, texto ou imagens.
- Conferir cada sugestão no chat e confirmar antes de adicionar os cartões ao registro local.

## Análise de atividades, provas e simulados

- Colar enunciados e respostas ou anexar arquivos compatíveis.
- PDF com texto selecionável: extração no navegador por PDF.js, limitada às primeiras 25 páginas e ao tamanho máximo de texto definido na interface.
- Imagens JPG, PNG e WebP: enviadas ao Worker para análise multimodal.
- TXT e Markdown: texto importado localmente e incluído no pedido de análise.
- PDF escaneado sem camada de texto: requer fotos das páginas; OCR de PDF escaneado não é executado pelo extrator.
- A análise deve percorrer cada questão, separar acertos, erros e inconclusivos, explicar correções, identificar dificuldades com cautela e sugerir exercícios, cartões e registros de erro.
- Não inventar gabaritos, notas, enunciados ou conteúdo ilegível; diferenciar evidências de hipóteses.
- O aluno confere sugestões de cartões e erros antes de confirmar o salvamento.

## Caderno de erros

- Registra disciplina, questão/assunto, raciocínio incorreto, correção explicada e categoria.
- Status: precisa revisar, em prática, corrigido ou cartão criado.
- Erros e cartões são registros independentes, mas podem ser relacionados pela conversão.
- A TutorIA pode sugerir erros observados na análise; o aluno decide se os registra.

## Integração da TutorIA

O chat envia ao Worker o modo de resposta, anexos de imagem e contexto acadêmico local autorizado. Para análise e geração de cartões, o Worker usa resposta JSON estruturada e devolve sugestões separadas do texto explicativo. O frontend valida os campos e apresenta uma prévia com ações explícitas de confirmação.

O Worker usa Groq. O modelo multimodal configurado é qwen/qwen3.8-27b; o modelo de conversa permanece configurável em GROQ_MODEL. A chave Groq fica apenas como secret no Cloudflare Worker.

## Privacidade e armazenamento

Cartões e erros usam as chaves locais ce-flashcards-v1 e ce-errorbook-v1 e entram no backup geral. Não há sincronização entre dispositivos. PDF e arquivos de texto são processados no navegador para extrair conteúdo; imagens e o texto enviado são transmitidos ao Worker e ao provedor de IA somente quando o aluno solicita a análise. Não envie documentos pessoais, dados sensíveis ou informações de terceiros.

O site não tem login nesta fase. O Worker precisa ser publicado, receber a chave como secret e ter rate limiting configurado antes de uso cotidiano. O Worker aplica limite de 15 solicitações por minuto por IP; isso reduz abuso, mas não substitui autenticação. CORS não é autenticação.

## Estado da implementação

- [x] Cartões, revisão por vencimento e quatro avaliações.
- [x] Listagem, filtro, edição e exclusão de cartões.
- [x] Caderno de erros com categorias e status.
- [x] Conversão de erro em cartão.
- [x] Anexar PDF com texto, TXT, Markdown e imagens JPG/PNG/WebP.
- [x] Extração local de texto de PDF com PDF.js.
- [x] Protocolo do Worker para análise multimodal e resposta estruturada.
- [x] Prévia e confirmação para salvar cartões e erros sugeridos pela IA.
- [ ] Publicar Worker, configurar GROQ_API_KEY como secret e definir a variável de URL no GitHub.
- [ ] Testar análise real de texto, PDF e imagem no ambiente publicado.
- [ ] Adicionar autenticação individual e armazenamento remoto privado antes de guardar dados acadêmicos em servidor.
- [ ] Testes automatizados e de acessibilidade.
