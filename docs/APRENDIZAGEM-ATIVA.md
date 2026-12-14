# Aprendizagem ativa

## Objetivo
Reunir cartões de estudo, revisão espaçada, análise de atividades e simulados pela TutorIA e caderno de erros.

## Cartões e revisão
- Criar, editar e excluir cartões com disciplina/assunto, pergunta e resposta explicada.
- Revisar por vencimento e avaliar a lembrança em quatro níveis: Errei, Difícil, Bom e Fácil.
- Ajustar intervalos de forma simples e adaptativa. Os intervalos são sugestões, não medição de domínio.
- Converter registros do caderno de erros em cartões.
- A geração automática estruturada pela IA, com prévia e confirmação, depende de etapa posterior de integração com o backend.

## Análise de atividades e simulados
- Colar enunciados e respostas para preparar uma solicitação de análise completa no chat da TutorIA.
- A análise deve conferir questão por questão, separar acertos, erros e inconclusivos, explicar correções, identificar dificuldades com cautela e sugerir exercícios e cartões.
- Não inventar gabaritos, notas ou conteúdo ilegível; diferenciar evidências de hipóteses.
- Nada deve ser registrado sem conferência e confirmação do aluno.
- Upload e leitura automática de PDFs/fotos ainda não implementados.
- A análise real depende de backend de IA configurado e disponível. Sem conexão, o chat informa que a solicitação ficou apenas local.

## Caderno de erros
- Registra disciplina, questão, raciocínio incorreto, correção explicada e categoria.
- Status: precisa revisar, em prática, corrigido ou cartão criado.
- Erros e cartões são registros independentes, mas podem ser relacionados pela conversão.

## Privacidade
Os registros usam as chaves locais existentes `ce-flashcards-v1` e `ce-errorbook-v1`, preservando dados anteriores e o backup geral. Não há sincronização entre dispositivos. O conteúdo enviado ao chat será processado pelo backend caso esteja configurado; evite dados pessoais desnecessários.

## Estado
- [x] Cartões, revisão por vencimento, quatro avaliações.
- [x] Listagem, filtro, edição e exclusão de cartões.
- [x] Caderno de erros com categorias e status.
- [x] Conversão de erro em cartão.
- [x] Preparação de análise completa e encaminhamento ao chat.
- [ ] Backend de IA seguro e testado.
- [ ] Leitura de arquivos e imagens.
- [ ] Geração estruturada de cartões pela IA com prévia e confirmação.
- [ ] Testes automatizados e de acessibilidade.
