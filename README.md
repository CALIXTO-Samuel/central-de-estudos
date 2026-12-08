# Central de Estudos

Aplicação pessoal de organização acadêmica para o 9º ano, com o material Bernoulli como referência principal e trilhas de preparação para IFMG, CEFET-MG e COLTEC.

## Funcionalidades desta versão

- Painel inicial com indicadores derivados dos registros.
- Agenda de tarefas com data, horário, categoria, prioridade e conclusão.
- Cadastro de disciplinas, unidades, capítulos, páginas e observações Bernoulli.
- Registro de sessões de estudo, duração e domínio percebido.
- Trilhas informativas de IFMG, CEFET-MG e COLTEC.
- Cadastro e acompanhamento de oportunidades, elegibilidade, status, prazo e fonte.
- Registro de avaliações e média simples percentual (não equivale à média escolar oficial).
- Relatório textual gerado a partir dos registros.
- Tutor IA por rota de servidor Groq.
- Backup JSON com exportação e importação.
- Armazenamento local no navegador.
- Interface responsiva e manifesto PWA inicial.

## Executar localmente

Requisitos: Node.js 20.9+ e npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abra http://localhost:3000.

## Configurar a IA

No arquivo local `.env.local`:

```env
GROQ_API_KEY=sua_chave
GROQ_MODEL=llama-3.3-70b-versatile
```

A chave fica somente no servidor. Nunca a envie ao GitHub, ao navegador ou ao chat. A criação e o uso de uma conta de provedor devem respeitar os termos de idade; um responsável deve administrar a conta quando necessário.

## Dados e privacidade

Esta versão armazena os registros no navegador por meio de localStorage:
- não há sincronização entre dispositivos;
- os dados podem ser perdidos se o armazenamento do navegador for apagado;
- use a exportação JSON para backups;
- não use ainda como repositório definitivo de documentos ou dados pessoais sensíveis.

## Supabase — preparação

O esquema inicial está em `supabase/schema.sql`, com políticas Row Level Security por usuário. Para ativar autenticação e sincronização, ainda será necessário criar um projeto Supabase, executar o SQL, configurar as variáveis e implementar a camada de autenticação/sincronização. Nunca exponha a chave service-role.

## Segurança

- `.env.local` está excluído pelo `.gitignore`.
- Segredos nunca devem usar prefixo `NEXT_PUBLIC_`.
- A rota `POST /api/assistant` chama a Groq pelo servidor.
- Autenticação e sincronização Supabase ainda não estão ativadas.
- O repositório contém código e documentação, não deve conter notas ou dados pessoais reais.

## Rotina

A rotina conhecida está registrada na documentação e na interface. Horários flexíveis do ISMART e da corrida devem respeitar refeições, deslocamentos e descanso. O calendário automático completo ainda depende de implementação e validação dos tempos reais de deslocamento.

## Limitações conhecidas

Esta é uma versão funcional local, não uma implantação em produção. Ainda faltam autenticação, sincronização Supabase, notificações, processamento de arquivos/fotos/PDFs, revisão espaçada automatizada, importação de calendário, relatórios semanais agendados, testes automatizados e validação do build em ambiente de execução.
