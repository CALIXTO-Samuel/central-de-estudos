# Central de Estudos

Site pessoal de organização acadêmica para o 9º ano, com o material Bernoulli como referência principal e trilhas de preparação para IFMG, CEFET-MG e COLTEC.

## Publicação

O projeto foi preparado para o GitHub Pages por exportação estática do Next.js e GitHub Actions.

1. Abra **Settings → Pages** no repositório.
2. Em **Build and deployment → Source**, selecione **GitHub Actions**.
3. Envie as alterações para a branch `main`.
4. Acompanhe a execução em **Actions**. Quando terminar com sucesso, o endereço será:
   `https://calixto-samuel.github.io/central-de-estudos/`

O workflow está em `.github/workflows/deploy.yml`.

## Executar localmente

Requisitos: Node.js 20.9+ e npm.

```bash
npm ci
npm run dev
```

Abra http://localhost:3000. Para testar a exportação semelhante à publicação:

```bash
GITHUB_PAGES=true npm run build
```

O resultado estático será gerado na pasta `out`.

## Recursos atuais

- Painel inicial com indicadores derivados dos registros.
- Agenda de tarefas com data, horário, categoria, prioridade e conclusão.
- Registro de disciplinas, unidades, capítulos, páginas e observações Bernoulli.
- Caderno de sessões de estudo, duração e domínio percebido.
- Trilhas de preparação para IFMG, CEFET-MG e COLTEC.
- Curadoria de oportunidades com elegibilidade, status, prazo e fonte.
- Registro de avaliações e média simples percentual (não é a média oficial da escola).
- Relatório textual dos registros.
- Backup JSON: exportação e importação.
- Armazenamento local no navegador.
- Interface responsiva.

## Privacidade e limites

- O repositório e o site são públicos. Qualquer pessoa com o endereço pode abrir o site.
- Não há login ou autenticação nesta versão.
- Tarefas, notas e anotações ficam no armazenamento local do navegador do dispositivo; não são enviados ao GitHub.
- O armazenamento local não é uma conta privada: outras pessoas que usem o mesmo perfil do navegador no mesmo dispositivo podem acessar os dados.
- Apagar os dados do navegador pode apagar os registros. Exporte backups JSON regularmente e guarde-os em local privado.
- Não registre senhas, documentos pessoais ou informações sensíveis.
- O tutor IA aparece como integração pendente. Uma chave Groq nunca deve ser colocada no código do site, pois o site é público.
- Não há sincronização entre dispositivos, notificações ou processamento de PDFs/fotos nesta versão.

## Planejamento acadêmico

A rotina conhecida e as prioridades de oportunidades estão registradas na interface e na documentação. Horários flexíveis devem respeitar refeições, deslocamentos e descanso. O programa não inventa datas de editais, notas ou conteúdos do Bernoulli: confira as fontes oficiais e registre os dados reais.

## Desenvolvimento

A aplicação usa Next.js, React, TypeScript e Tailwind CSS, mas é publicada como site estático. Não utiliza Supabase nem banco de dados remoto.
