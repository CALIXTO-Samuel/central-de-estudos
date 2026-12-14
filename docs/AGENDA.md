# Especificação funcional — Agenda e TutorIA

Este documento consolida as decisões da primeira fase da Central de Estudos. Ele descreve o comportamento esperado; não significa que todos os recursos já estejam implementados.

## 1. Objetivo e autonomia

A Agenda não é apenas um calendário. Ela é o espaço em que a TutorIA organiza a rotina acadêmica, acompanha tarefas e cursos, recomenda recursos e ajusta o planejamento conforme o progresso.

- Autonomia alta para tarefas comuns e reorganização de blocos flexíveis.
- Recomendações integradas à Agenda e também em uma área própria.
- A TutorIA pode agir proativamente dentro do site, sem esperar uma solicitação para cada sugestão.
- Mudanças relevantes devem ser explicadas e registradas.
- O estudante mantém controle sobre compromissos pessoais, decisões externas e alterações que exigem autorização.

## 2. Compromissos fixos e flexíveis

Cada item deve ter classificação explícita:
- **Fixo/protegido:** não pode ser movido ou removido automaticamente pela TutorIA.
- **Flexível:** pode ser reorganizado pela TutorIA, respeitando duração, prazo, prioridade e disponibilidade.
- **Criado pela TutorIA:** pode ser ajustado ou removido automaticamente quando deixar de fazer sentido, com registro da justificativa.
- **Criado manualmente pelo estudante:** pode ter horário ajustado se estiver marcado como flexível; não pode ser removido sem autorização. Isso também vale para compromissos recorrentes criados manualmente.

O estudante pode alterar manualmente o horário de um compromisso fixo. Nesse caso, a Agenda atualiza aquele registro e reorganiza apenas atividades flexíveis ao redor dele; os outros compromissos protegidos permanecem intactos.

Os horários pessoais detalhados devem ser armazenados em dados privados da aplicação, nunca em documentação pública do repositório.

## 3. Visualizações e navegação

A Agenda oferece três visualizações integradas:

### Diária
- Cabeçalho com data e resumo.
- Próximo compromisso.
- Linha do tempo do dia.
- Atividades com horário, duração, categoria, prioridade e estado.
- Progresso e tarefas pendentes.
- Recomendações relevantes.
- Intervalos livres e indicação de equilíbrio da rotina.
- Resumo breve de atenção e desempenho, baseado em dados registrados.

### Semanal
- Grade com dias nas colunas e horários nas linhas.
- Blocos identificados por categoria.
- Distinção visual entre fixos e flexíveis.
- Estados concluído, pendente e atrasado.
- Espaços livres e painel lateral com recomendações, tarefas e alertas.
- Edição e reorganização de atividades flexíveis.

### Mensal
- Calendário convencional.
- Indicadores discretos para provas, entregas, cursos, aulas e datas importantes.
- Seleção de um dia abre a visualização diária correspondente.

A Agenda abre na visão diária da data atual. As três visões usam a mesma fonte de dados; não devem manter cópias divergentes.

## 4. Conflitos e prioridades

A TutorIA detecta sobreposições e identifica quais atividades podem ser movidas.

Ordem geral de proteção e prioridade:
1. Compromissos fixos e protegidos: nunca mover ou remover automaticamente.
2. Aulas ao vivo e compromissos externos com horário confirmado.
3. Prazos próximos e atividades escolares de alto impacto, como provas e entregas.
4. Atividades de cursos, projetos e estudos planejados, considerando dependências e progresso.
5. Recomendações opcionais e atividades de baixa prioridade.

Regras:
- Se dois compromissos fixos entrarem em conflito, avisar e pedir orientação; não escolher qual será alterado.
- Se um compromisso fixo conflitar com uma atividade flexível, reorganizar a flexível.
- Se duas atividades flexíveis conflitarem, considerar prazo, importância, dependências, duração, esforço, alternativas e descanso.
- Se houver empate, preferir a opção que preserve a continuidade do aprendizado e deixe mais alternativas de reorganização.
- Não preencher automaticamente todos os intervalos livres.
- Explicar o que mudou, por que mudou e quais itens foram preservados.

## 5. Atividades não concluídas e remoção

Quando uma atividade não for concluída, a TutorIA avalia:
- prioridade e prazo;
- importância e impacto acadêmico;
- dificuldade e dependências;
- motivo informado, quando houver;
- disponibilidade real nos próximos dias.

Ela pode reagendar, dividir em etapas menores, reduzir o escopo, adiar ou remover do planejamento futuro quando a atividade se tornar desnecessária.

Se considerar uma atividade desnecessária:
- retirar a atividade da programação futura;
- registrar no histórico o que foi retirado e a justificativa;
- não apagar silenciosamente o histórico.

Permissões de remoção:
- itens criados pela TutorIA: remoção automática permitida, com registro;
- itens criados manualmente pelo estudante: pedir autorização antes de remover;
- compromissos fixos: nunca remover automaticamente.

A correção manual do estudante prevalece sobre uma classificação automática de atividade não concluída.

## 6. Planejamento de aprendizagem

O planejamento deve ser adaptativo e progressivo:
- dividir assuntos extensos em etapas;
- definir objetivo, duração estimada e método adequado;
- considerar provas, entregas e prazos;
- identificar pré-requisitos e dependências;
- avançar quando o estudante já demonstrar domínio do pré-requisito;
- reforçar ou reorganizar a sequência quando houver lacunas;
- combinar explicação, prática, correção e revisão espaçada.

A avaliação de domínio deve combinar diferentes evidências: exercícios, avaliações, simulados, autoavaliação, erros recorrentes, evolução e retenção em revisões. Uma única nota não comprova domínio.

Métodos como recuperação ativa, repetição espaçada, técnica Feynman e Pomodoro podem ser recomendados quando fizerem sentido para a tarefa, sem aplicação automática indiscriminada.

## 7. Recomendações

A TutorIA recomenda tanto dentro da Agenda quanto em uma área própria. Pode pesquisar:
- plataformas e ferramentas de aprendizagem;
- materiais, livros e recursos digitais;
- métodos de estudo;
- bibliotecas e espaços adequados para estudar;
- cursos, programas e oportunidades educacionais.

A pesquisa deve comparar, quando aplicável:
- qualidade e confiabilidade;
- adequação à idade, série, disciplina e objetivo;
- duração e esforço;
- custo e alternativas gratuitas;
- idioma, acessibilidade e necessidade de internet;
- localização, regras de acesso e segurança para lugares físicos.

Cada recomendação deve apresentar, conforme o caso: nome, motivo, objetivo, adequação, tempo estimado, custo, qualidade/fonte, link ou endereço confirmado e orientação de uso.

A apresentação começa concisa e oferece detalhes quando necessários. O estudante pode:
- aceitar;
- adiar;
- rejeitar;
- pedir alternativas;
- solicitar pesquisa mais aprofundada;
- marcar como concluída.

A rejeição deve orientar preferências futuras e evitar insistência ou repetição de sugestões equivalentes. Recomendações não devem virar obrigações automaticamente.

### Inserção na Agenda

- Sugestões pequenas, flexíveis e compatíveis com o tempo disponível podem ser inseridas automaticamente após aceitas.
- Cursos externos, compromissos recorrentes e atividades que alterem significativamente a rotina devem ser apresentados para decisão antes de serem tratados como compromissos.
- Se não houver espaço, a TutorIA avalia prioridades, atividades flexíveis que podem ser reduzidas ou adiadas, alternativas mais curtas/gratuitas e a possibilidade de guardar a sugestão para depois.
- Nunca deslocar compromissos fixos para abrir espaço.

## 8. Documentos, imagens e arquivos

A Agenda deve evoluir para receber documentos e imagens de estudo, como PDFs, fotografias e arquivos de texto ou planilhas, conforme os formatos efetivamente implementados.

Ao analisar um material, a TutorIA pode:
- identificar disciplina, assunto e conteúdo;
- extrair tarefas, exercícios, datas e prazos;
- reconhecer aulas, entregas e compromissos mencionados;
- relacionar tarefas ao documento de origem;
- detectar conflitos com a Agenda;
- propor organização de atividades flexíveis;
- apontar trechos ilegíveis, incompletos ou ambíguos.

Regras:
- Datas e compromissos externos extraídos de documentos precisam de confirmação antes de serem considerados definitivos.
- Tarefas flexíveis podem ser incorporadas ao planejamento conforme as regras de autonomia.
- A origem do item deve ficar vinculada ao documento, quando possível.
- Validar tipo, tamanho e segurança dos arquivos.
- Nunca afirmar que um arquivo foi lido por completo quando a extração falhar.
- Não anunciar suporte a formatos que ainda não tenham sido testados.

## 9. Cursos e aulas

Cada curso deve ser acompanhado como uma trilha de aprendizagem, incluindo:
- aulas ao vivo e gravadas;
- presença e aulas perdidas;
- exercícios e tarefas;
- projetos e entregas;
- prazos;
- conteúdos estudados;
- progresso, dificuldades e revisões necessárias.

A TutorIA relaciona conteúdos do curso às disciplinas escolares quando isso for útil, evitando duplicar tarefas.

O progresso pode ser atualizado por marcações manuais, documentos enviados e integrações autorizadas que venham a existir. Quando houver informação ausente ou conflitante, perguntar de forma objetiva. Nunca marcar uma aula ou tarefa como concluída sem evidência ou confirmação.

Se uma aula ou atividade for perdida, a TutorIA deve revisar o plano: procurar gravação ou material alternativo disponível, identificar tarefas dependentes, reorganizar pendências e dias futuros, proteger compromissos fixos e descanso e registrar as alterações.

## 10. Lembretes e alertas — primeira fase

Os lembretes são adaptativos e consideram importância, prazo, tempo de preparação, tipo de atividade, adiamentos anteriores e disponibilidade.

A Agenda pode apresentar:
- próximos compromissos;
- prazos e entregas;
- aulas e cursos;
- conflitos;
- mudanças relevantes feitas pela TutorIA;
- tarefas acumuladas;
- resumo diário.

Evitar alertas repetitivos ou excessivos. A primeira fase funciona somente dentro do site: os avisos aparecem enquanto a aplicação está aberta e em uso. Não incluir notificações push, mensagens externas, processamento com o site fechado ou serviço independente em segundo plano nesta fase.

## 11. Ações rápidas e painéis auxiliares

A interface pode oferecer acesso rápido a:
- adicionar atividade;
- adicionar compromisso fixo;
- enviar documento;
- pedir um planejamento;
- consultar recomendações;
- informar que uma atividade não foi concluída;
- solicitar reorganização semanal.

Painéis complementares:
1. tarefas pendentes;
2. recomendações;
3. cursos e progresso;
4. alertas e histórico de mudanças.

## 12. Dados, privacidade e limites técnicos da primeira fase

- A primeira fase é somente o site.
- Os dados podem permanecer no armazenamento local do navegador, conforme a implementação atual.
- Não há sincronização entre dispositivos nesta fase.
- Não há execução independente quando o site está fechado.
- Não há notificações externas ou push nesta fase.
- Não publicar horários pessoais, documentos, notas identificáveis, credenciais ou outros dados privados no repositório.
- A interface deve deixar claro quando uma informação é local e pode não estar sincronizada.
- Recursos planejados não podem ser apresentados como implementados antes de desenvolvimento e testes.

## 13. Critérios de qualidade

A Agenda só deve ser considerada pronta na implementação quando:
- compromissos fixos forem preservados em todos os fluxos de reorganização;
- alterações manuais de horário atualizarem somente o compromisso escolhido;
- conflitos entre compromissos fixos forem sinalizados sem mudanças automáticas;
- alterações da TutorIA tiverem justificativa e histórico;
- itens manuais não forem removidos sem autorização;
- visualizações diária, semanal e mensal refletirem os mesmos dados;
- recomendações respeitarem disponibilidade e recusas;
- tarefas não concluídas forem tratadas sem apagar o histórico;
- lembretes funcionarem apenas dentro do escopo real do site;
- não houver dados fictícios apresentados como registros reais.

---
