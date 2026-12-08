# Central de Estudos

Sistema pessoal de organização e acompanhamento acadêmico, com acesso por MacBook e iPhone.

## Objetivo

Reunir agenda, tarefas, estudos, resultados, revisões, oportunidades e acompanhamento por IA. O sistema deve acompanhar a rotina real, enviar notificações diárias, receber registros do usuário e produzir relatórios de progresso.

## Princípios

- Organização híbrida: autonomia para tarefas e ajustes cotidianos; aprovação para mudanças importantes, conflitos de agenda e alterações de prioridade.
- Não preencher automaticamente todos os horários livres.
- Respeitar compromissos fixos, pausas e tempo de deslocamento.
- Registrar resultados enviados pelo usuário (Duolingo, simulados, notas, leituras e atividades).
- Recomendações devem ser relevantes, verificáveis e adequadas à idade.
- Dados privados, autenticação e acesso seguro.

## Rotina fixa atualmente conhecida

| Dia | Horário | Compromisso |
|---|---:|---|
| Segunda a sexta | 07:00–12:35 | Escola |
| Segunda a sexta | 1 hora por dia | ISMART (horário a definir na agenda) |
| Segunda e quarta | 12:35–16:00 | CCAA / Inglês |
| Terça e quinta | 17:00–17:45 | Natação |
| Sexta | 15:30–16:50 | Vôlei |
| Sábado | 08:00–09:30 | Vôlei |
| Domingo | — | Sem compromisso fixo registrado |

Os horários de ISMART ainda não estão definidos. A agenda deve permitir editar compromissos sem alterar os dados históricos automaticamente.

## Relatórios

### Diário
- Compromissos do dia e preparação necessária.
- Tarefas planejadas, concluídas, adiadas e não iniciadas.
- Resultados enviados e progresso observado.
- Próxima ação recomendada.

### Semanal
- Resumo de atividades concluídas.
- Tempo de estudo registrado por matéria/área.
- Resultados de simulados e plataformas.
- Revisões pendentes e dificuldades recorrentes.
- Oportunidades e prazos próximos.
- Sugestões para a semana seguinte, respeitando a rotina.

## Implementação planejada

1. Fundação do projeto, identidade visual e dados.
2. Agenda, tarefas e rotina recorrente.
3. Registros de resultados e centro de aprendizagem.
4. Relatórios diário e semanal.
5. Notificações push e preferências de horário.
6. Assistente de IA, recomendações e replanejamento com aprovações.
7. Testes em MacBook e iPhone.

## Stack prevista

Next.js, TypeScript, Tailwind CSS, Supabase e PWA. Notificações push exigem serviço de envio no servidor e permissão explícita do usuário.