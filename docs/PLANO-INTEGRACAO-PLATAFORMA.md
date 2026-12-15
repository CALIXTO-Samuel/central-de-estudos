# Plano de integração — Plataforma de Aprendizagem

**Branch:** integration/learning-platform  
**Status:** arquitetura inicial; nenhuma funcionalidade existente foi removida.

## Objetivo

Transformar a Central de Estudos e o NeuroPlayDockIA em uma única plataforma individual de aprendizagem para estudantes do 9º ano e Ensino Médio. A integração deve preservar o que já funciona, compartilhar dados entre módulos e permitir entregas graduais.

## Decisão de arquitetura

- **Frontend principal:** manter Next.js 15, React 19 e TypeScript da Central de Estudos.
- **Backend de referência:** aproveitar Node.js, Express, PostgreSQL, sessões seguras e integração Groq do NeuroPlayDockIA.
- **Banco central:** PostgreSQL como fonte persistente para contas, perfil acadêmico, materiais, atividades, tentativas, erros, revisões, domínio de habilidades e histórico do tutor.
- **Tutor:** unificar a lógica pedagógica do NeuroPlayDockIA com o contexto acadêmico da Central de Estudos.
- **Hospedagem:** a publicação estática atual no GitHub Pages não atende à necessidade de autenticação, banco e processamento privado. A versão integrada precisará de hospedagem com backend e variáveis secretas.
- **Compatibilidade:** não remover o armazenamento local de imediato. Criar migração assistida dos dados existentes e validar antes de desativar qualquer mecanismo antigo.

## Módulos integrados

1. **Painel e organização:** agenda, tarefas, quadro inteligente, metas e recomendações.
2. **Perfil e memória acadêmica:** série, disciplinas, objetivos, materiais, histórico e preferências relevantes.
3. **Entrada de materiais:** foto, PDF, texto, questão, lista e data de avaliação.
4. **Diagnóstico:** identificação de conceitos, habilidades e pré-requisitos; conclusões devem indicar evidências e incerteza.
5. **Percurso adaptativo:** sequência de aprender, praticar e revisar, ajustada a prazos e disponibilidade.
6. **TutorIA:** explicações diretas para dúvidas conceituais; pistas graduais durante tentativas de resolução; correção fundamentada.
7. **Experiências interativas:** reaproveitar os recursos de aprendizagem do NeuroPlayDock e evoluir as atividades interativas.
8. **Prática e domínio:** exercícios por habilidade, tentativas registradas, evidências múltiplas e domínio revisável.
9. **Revisão inteligente:** flashcards, caderno de erros e revisão espaçada conectados ao diagnóstico.
10. **Avaliações e acompanhamento:** resultados, relatórios e eventos de sessão. Mudança de aba ou perda de foco deve ser registrada como evento contextual, nunca classificada automaticamente como fraude ou resposta errada.

## Contratos de dados iniciais

Entidades centrais previstas:

- User, StudentProfile, Subject, CurriculumSkill, SkillPrerequisite
- StudyMaterial, ExtractedConcept, Assessment, Question
- Attempt, ErrorEvidence, Diagnosis, MasteryRecord
- LearningPath, LearningStep, ReviewSchedule, StudySession
- TutorConversation, TutorMessage, ActivityEvent

Cada registro acadêmico deve ter estudante proprietário, origem, data de criação e, quando aplicável, referência ao material ou avaliação que o originou. Dados de estudantes diferentes nunca podem ser misturados.

## Regras de integração

- Um único login e uma identidade de estudante.
- Um registro feito em qualquer módulo atualiza o contexto compartilhado após validação.
- O mesmo conteúdo não deve precisar ser cadastrado repetidamente.
- Toda recomendação deve explicar sua origem e motivo.
- Não inferir domínio a partir de uma única resposta.
- Gabaritos, conteúdos curriculares e diagnósticos precisam de validação e testes.
- A IA não pode inventar datas, notas, fontes ou critérios escolares.
- Mudanças importantes no planejamento devem respeitar as permissões e confirmações definidas pelo estudante.
- Dados pessoais e escolares não devem ser publicados no repositório.

## Sequência de implementação

### Fase 1 — Fundação
Auditar módulos e dependências; definir API e modelo de dados; preparar backend integrado; preservar a versão atual e seus dados.

### Fase 2 — Identidade e persistência
Unificar cadastro, autenticação, sessões e perfil; migrar gradualmente agenda, tarefas, notas, materiais e histórico para PostgreSQL.

### Fase 3 — Tutor contextual
Conectar TutorIA ao perfil e aos dados acadêmicos; consolidar histórico; testar os modos de explicação, orientação por pistas e correção.

### Fase 4 — Percurso de aprendizagem
Implementar interpretação de materiais, extração de conceitos, diagnóstico com evidências e geração de trilhas aprender/praticar/revisar.

### Fase 5 — Interatividade e domínio
Integrar atividades do NeuroPlayDock; registrar tentativas; acompanhar habilidades e revisão espaçada.

### Fase 6 — Avaliação e lançamento beta
Relatórios, eventos de avaliação, acessibilidade, testes de segurança, privacidade, recuperação de dados e implantação.

## Critérios mínimos de aceite

- Build e verificações automatizadas passam.
- Cadastro, login, logout e isolamento de dados por estudante são testados.
- Dados antigos são preservados durante a migração.
- Tutor recebe contexto correto e mantém o comportamento pedagógico esperado.
- Uma tentativa atualiza histórico, diagnóstico e recomendações sem duplicar registros.
- Materiais e resultados mantêm sua origem.
- Interface funciona em celular e computador.
- Privacidade, retenção e exclusão de dados são definidas antes de abrir cadastro público, com atenção especial a crianças e adolescentes.

## Limites desta etapa

Este documento registra a arquitetura e a ordem de trabalho. Não declara concluída a integração, não certifica segurança e não substitui testes reais. A branch de integração foi criada para desenvolver sem alterar diretamente a branch principal.
