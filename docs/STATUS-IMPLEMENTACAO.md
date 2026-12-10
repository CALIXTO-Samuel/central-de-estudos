# Status de implementação — Central de Estudos

Última atualização: 10 de dezembro de 2026.

## Arquitetura atual

- Site estático com Next.js, React, TypeScript e Tailwind CSS.
- Publicação preparada para GitHub Pages por GitHub Actions.
- Base path configurado para `/central-de-estudos`.
- Dados armazenados no navegador por localStorage.
- Backup JSON com exportação e importação.
- Sem Supabase, banco remoto, autenticação ou servidor.
- Tutor IA sinalizado como integração futura; nenhuma chave de API é exposta no site.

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
- O tutor IA ainda não está conectado.
- Não há upload e leitura de PDFs/fotos, flashcards, revisão espaçada automática, notificações ou planejador automático de horários.
- Datas e regras de oportunidades devem ser confirmadas em fontes oficiais.

## Publicação

1. Em GitHub → Settings → Pages, selecionar **GitHub Actions** como fonte.
2. O workflow `.github/workflows/deploy.yml` instala dependências, executa `npm run build` com `GITHUB_PAGES=true`, gera `out/` e publica o artefato.
3. Conferir a execução na aba Actions.

Endereço esperado: https://calixto-samuel.github.io/central-de-estudos/

## Testes

O build estático foi validado pelo GitHub Actions na revisão anterior à atualização do patch do Next.js. A revisão mais recente ainda precisa concluir a execução de build e deploy antes de ser considerada validada.
