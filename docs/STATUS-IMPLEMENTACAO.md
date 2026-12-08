# Estado da implementação

Última revisão: 8 de dezembro de 2026.

## Já implementado no repositório

- Aplicação Next.js, TypeScript e Tailwind.
- Painel responsivo com navegação entre módulos.
- Tarefas: cadastro, data, horário, categoria, prioridade, conclusão e exclusão.
- Conteúdos Bernoulli: cadastro de disciplina, unidade, capítulo, páginas e observações.
- Centro de estudos: sessões, duração, assunto e domínio percebido.
- Trilhas informativas IFMG, CEFET-MG e COLTEC.
- Oportunidades: curadoria inicial, fonte, prazo, elegibilidade e status.
- Notas: registro de avaliações e cálculo de média simples percentual.
- Relatório textual montado com os dados registrados.
- Tutor IA: interface de conversa e rota de servidor para Groq.
- Backup local em JSON: exportar e importar.
- Esquema SQL Supabase com Row Level Security.
- Manifesto PWA e ícone vetorial.
- Documentação de configuração, segurança e execução local.

## Ainda depende de configuração ou desenvolvimento

1. Criar projeto Supabase, executar o SQL e implementar autenticação e sincronização real.
2. Configurar a chave Groq em ambiente local protegido e testar a integração.
3. Implementar calendário semanal/mensal, eventos recorrentes e planejador de horários flexíveis.
4. Implementar revisões espaçadas, flashcards, exercícios, simulados e caderno de erros.
5. Importar e processar fotos/PDFs com cuidado com direitos autorais e privacidade.
6. Construir relatórios automáticos diários e semanais.
7. Implementar notificações com consentimento.
8. Criar testes automatizados e executar build de produção em ambiente local/CI.
9. Revisar acessibilidade, segurança, limites de uso da IA e comportamento em iPhone.
10. Conferir oportunidades e editais em fontes oficiais a cada edição.

## Aviso de uso

A versão atual é um aplicativo local funcional em desenvolvimento, não um serviço de produção. Os dados ficam no navegador. Não há autenticação nem sincronização entre dispositivos. Não inserir dados sensíveis até que essas proteções estejam implementadas e testadas.
