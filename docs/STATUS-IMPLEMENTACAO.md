# Status de implementação — Central de Estudos

Última atualização: 10 de dezembro de 2026.\n\n## Atualização desta etapa\n\n- Revisão inteligente com cartões e caderno de erros em armazenamento local.\n- Backup v2 inclui dados principais, revisão, post-its, tema e quadro inteligente; importação mantém compatibilidade com backups antigos e pede confirmação antes de substituir registros.\n- Next.js atualizado para a linha 15.5.29 para corrigir alertas conhecidos da versão 15.3.8; build e auditoria precisam ser executados nesta revisão.\n- O sistema ainda não tem login, banco remoto, ferramentas da TutorIA nem execução em segundo plano.

## Arquitetura atual

- Site estático com Next.js, React, TypeScript e Tailwind CSS.
- Publicação preparada para GitHub Pages por GitHub Actions.
- Base path configurado para `/central-de-estudos`.
- Dados armazenados no navegador por localStorage.
- Backup JSON com exportação e importação.
- Dados locais em localStorage; sem Supabase, banco remoto ou autenticação.
- Worker Groq inicial criado, mas ainda precisa ser publicado e protegido antes do uso público. Nenhuma chave de API é exposta no site.

## Funcionalidades presentes

- Painel inicial com indicadores.
- Agenda de tarefas com data, horário, categoria, prioridade e conclusão.
- Cadastro de conteúdos do 9º ano com referência ao Bernoulli.
- Registro de sessões de estudo, duração e domínio percebido.
- Trilhas IFMG, CEFET-MG e COLTEC.
- Oportunidades e olimpíadas com elegibilidade, prioridade, fonte e status.
- Registro de avaliações e média simples percentual.
- Relatório textual.
- Rotina conhecida como referência.
- Backup e restauração de dados.

## Limitações

- O endereço do GitHub Pages é público; não existe login nesta versão.
- Os registros ficam no navegador e não são sincronizados entre dispositivos.
- Qualquer pessoa que utilize o mesmo perfil do navegador no mesmo Mac poderá ver os registros locais.
- Não inserir senhas, documentos ou dados sensíveis.
- A interface do tutor envia contexto acadêmico (notas, sessões e conteúdos) ao Worker quando configurado. O Worker ainda não está publicado nem protegido com autenticação; não habilitar em produção pública antes de adicionar controles de acesso e limites.
- Ainda não há upload e leitura de PDFs/fotos, notificações ou planejador automático de horários.
- Datas e regras de oportunidades devem ser confirmadas em fontes oficiais.

## Publicação

1. Em GitHub → Settings → Pages, selecionar **GitHub Actions** como fonte.
2. O workflow `.github/workflows/deploy.yml` instala dependências, executa `npm run build` com `GITHUB_PAGES=true`, gera `out/` e publica o artefato.
3. Conferir a execução na aba Actions.

Endereço esperado: https://calixto-samuel.github.io/central-de-estudos/

## Testes

O build estático foi validado pelo GitHub Actions na revisão anterior à atualização do patch do Next.js. A revisão mais recente ainda precisa concluir a execução de build e deploy antes de ser considerada validada.


## Registrar sessão de estudo — primeira implementação

- Registro manual e cronômetro com iniciar, pausar, retomar, finalizar e descartar: implementados na interface.
- Histórico e recomendações guardadas: armazenamento local do navegador.
- Orientações iniciais: regras locais baseadas nos registros; não confundir com IA generativa conectada.
- Edição, filtros avançados, relatórios dedicados, recuperação de cronômetro após recarga e integração de contexto com IA: pendentes.
- Especificação: [SESSOES-DE-ESTUDO.md](SESSOES-DE-ESTUDO.md).


## Aprendizagem ativa — 14 de dezembro de 2026

- Interface ampliada: cartões editáveis, filtro por disciplina, quatro avaliações de revisão e intervalos sugeridos.
- Caderno de erros com categorias, status e conversão de erro em cartão.
- Formulário para colar atividades/simulados e preparar análise completa no chat da TutorIA.
- O chat recebe o pedido preparado e inclui cartões/erros locais no contexto acadêmico enviado ao backend, caso esteja configurado.
- **Limites:** IA não está confirmada como conectada; sem endpoint configurado, a solicitação fica salva localmente e não é analisada. Leitura de PDF/foto e criação estruturada de cartões pela IA ainda não estão implementadas. Não há sincronização.
- Especificação: [APRENDIZAGEM-ATIVA.md](APRENDIZAGEM-ATIVA.md).


## Aprendizagem ativa — atualização de 15 de dezembro de 2026

- Cartões: criação manual, edição, exclusão, filtro, revisão por vencimento e quatro avaliações.
- Caderno de erros: categorias, estados, conversão para cartão e atualização automática da interface após sugestões confirmadas.
- Materiais: leitura local de PDF com texto selecionável via PDF.js, importação de TXT/Markdown e anexos de imagem JPG/PNG/WebP.
- TutorIA: o chat envia modo estruturado e anexos ao Worker; a interface apresenta sugestões de cartões e erros para conferência e confirmação antes de salvar.
- Worker: inclui contexto de cartões e erros, usa modelo multimodal Qwen para imagens e saída JSON estruturada para análise e geração de cartões.
- **Ainda não publicado/configurado:** Worker, secret GROQ_API_KEY e variável GitHub NEXT_PUBLIC_ASSISTANT_API_URL. Portanto, análise real por IA não deve ser considerada ativa até o teste de ponta a ponta.
- **Segurança:** site público sem login. Configurar rate limiting no Worker e não enviar dados pessoais/sensíveis. CORS não substitui autenticação.
- Especificação: [APRENDIZAGEM-ATIVA.md](APRENDIZAGEM-ATIVA.md).
