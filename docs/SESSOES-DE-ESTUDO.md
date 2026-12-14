# Registrar sessão de estudo

## 1. Objetivo e limites

Esta área registra o estudo que realmente aconteceu e ajuda o estudante a decidir os próximos passos. Não substitui a Agenda, o registro do conteúdo ensinado em aula, o módulo de revisão ou o registro de notas.

- **Agenda:** o que está planejado.
- **Registrar conteúdo do Bernoulli:** o que foi ensinado em aula.
- **Registrar sessão de estudo:** o que foi estudado por iniciativa própria ou em atividade orientada.
- **Revisão inteligente:** atividades de revisão e recuperação de conteúdo.
- **Notas:** resultados de avaliações.

Concluir uma sessão não altera notas, não conclui automaticamente tarefas da Agenda e não declara um conteúdo dominado.

## 2. Formas de registro

### Cronômetro

Permite iniciar, pausar, retomar, finalizar e descartar uma sessão ainda não salva. O tempo é contado somente enquanto o cronômetro está em execução. A sessão salva contém disciplina, assunto, duração aproximada em minutos, instituição/contexto, método, local, objetivo, material e observações, além dos horários de início e término.

A primeira versão mantém o cronômetro em memória enquanto a página está aberta. Fechar ou recarregar a página interrompe a sessão não salva; isso deve ser informado claramente na interface em evolução.

### Registro manual

Permite registrar uma sessão já realizada. Disciplina, assunto e duração são obrigatórios. Domínio percebido, instituição/contexto, método, local, objetivo, material e observações são complementares. A ausência de campos opcionais não impede o salvamento.

O domínio percebido é uma autoavaliação de 1 a 5, não uma nota escolar nem uma medição objetiva de aprendizagem.

## 3. Dados de cada sessão

- Identificador e data;
- disciplina e assunto;
- duração em minutos;
- domínio percebido (1–5);
- instituição/contexto: estudo independente, escola, CCAA, ISMART ou outra;
- método: exercícios, leitura orientada, videoaula, Active Recall, repetição espaçada, método Feynman, resumo/mapa mental, simulado, atividade prática ou outro;
- local: casa, biblioteca, escola, ISMART ou outro;
- objetivo;
- material utilizado;
- observações, dúvidas e dificuldades;
- horários de início e término, quando registrados pelo cronômetro.

Os campos adicionais são opcionais e compatíveis com registros antigos que continham somente disciplina, assunto, minutos, domínio e data.

## 4. Orientação do TutorIA

A orientação deve responder, de forma contextualizada:

1. **O que estudar:** conteúdo pendente, dúvida registrada, assunto recente, objetivo acadêmico e distribuição do tempo por disciplina.
2. **Como estudar:** método adequado ao tipo de conteúdo e à dificuldade relatada.
3. **Onde estudar:** ambiente compatível com a atividade, acessibilidade, silêncio, recursos disponíveis e segurança.
4. **Quando e por quanto tempo:** duração realista, disponibilidade da Agenda, pausas e prevenção de sobrecarga.
5. **Com quais materiais:** livros, apostilas, caderno, exercícios, plataformas e recursos que o estudante já possui ou pode acessar.

Métodos possíveis incluem Active Recall, repetição espaçada, método Feynman, exercícios, leitura orientada, mapas mentais, simulados e blocos flexíveis de foco com pausas.

### Regras das recomendações

- Explicar por que cada sugestão foi feita e quais registros a sustentam.
- Diferenciar observação registrada de hipótese ou sugestão.
- Não inventar dificuldades, resultados, materiais, horários ou disponibilidade.
- Não recomendar estudar mais apenas para aumentar horas; priorizar aprendizagem e equilíbrio.
- Considerar compromissos fixos e descanso; não alterar a Agenda automaticamente.
- Não recomendar compra de material sem necessidade; verificar primeiro o que já existe.
- Para locais externos, confirmar endereço, horário, regras de acesso, custo e condições de segurança antes de recomendar uma visita.
- Permitir guardar, aceitar, adiar, recusar e marcar recomendações como concluídas.
- Manter histórico das recomendações guardadas e de sua situação.

## 5. Histórico e indicadores

A área deve apresentar sessões em ordem cronológica, tempo acumulado, distribuição por disciplina, frequência e filtros por período, matéria e assunto. Relatórios semanais e mensais podem ser evoluídos a partir desses registros.

Tempo estudado não deve ser tratado isoladamente como desempenho. Comparações devem considerar objetivos, dificuldade, consistência e percepção do próprio estudante, sem rankings ou pressão.

## 6. Integrações

- Permitir iniciar uma sessão a partir de uma atividade da Agenda em evolução futura.
- Relacionar uma sessão a conteúdo previamente registrado em evolução futura.
- Compartilhar contexto autorizado com TutorIA, Revisão inteligente, Materiais e recursos e Relatórios.
- Nenhuma recomendação deve criar ou mover compromissos automaticamente nesta fase.
- O registro de sessão não altera avaliações ou notas.

## 7. Privacidade e armazenamento

Na versão atual, os dados são mantidos no armazenamento local do navegador por meio da estrutura de dados existente da Central. O histórico não é sincronizado entre dispositivos. Os registros não devem ser gravados no repositório público. O backup JSON da Central deve preservar os campos adicionais sem quebrar registros antigos.

A implementação atual não envia sessões para um serviço de IA. As sugestões iniciais são regras locais transparentes. Uma futura conexão com modelo de IA depende de backend seguro, configuração de segredo no servidor, minimização de dados enviados e controles adequados à idade do estudante.

## 8. Critérios de aceitação

- [x] Registrar manualmente uma sessão com campos essenciais e complementares.
- [x] Iniciar, pausar, retomar e finalizar cronômetro.
- [x] Descartar sessão não salva mediante confirmação.
- [x] Preservar compatibilidade com registros antigos.
- [x] Mostrar histórico de sessões e recomendações guardadas.
- [x] Oferecer orientações locais iniciais sobre o que, como, onde e por quanto tempo estudar.
- [ ] Edição de sessões já salvas.
- [ ] Filtros e relatórios por período e disciplina.
- [ ] Persistência/recuperação segura de cronômetro em caso de recarga.
- [ ] Recomendações conversacionais com IA conectada e contexto compartilhado.
- [ ] Integração direta com Agenda e registros de conteúdo.
- [ ] Testes automatizados de interação e acessibilidade.

## 9. Estado de implementação

A primeira implementação cobre registro manual, cronômetro em memória, histórico local e sugestões iniciais baseadas nos registros. **As sugestões locais não são uma conexão de IA generativa.** A tutoria conversacional depende do backend e da configuração segura descritos na documentação de arquitetura.
