# Configuração e segurança

## Chave da Groq

A chave de API é um segredo. Ela não deve aparecer no código-fonte, em commits, no navegador, em capturas de tela ou em mensagens públicas.

### Desenvolvimento local
1. Copie `.env.example` para `.env.local`.
2. Preencha `GROQ_API_KEY` com a chave criada na conta autorizada.
3. Mantenha `.env.local` apenas no computador local. O arquivo já está excluído pelo `.gitignore`.
4. Reinicie o servidor de desenvolvimento depois de alterar variáveis de ambiente.

A criação e o gerenciamento de uma conta de provedor de IA devem respeitar os termos de idade do serviço. Se for necessária uma conta de adulto, o responsável deve criá-la e acompanhar o uso e eventuais custos.

## Fluxo da requisição

`Navegador → /api/assistant → servidor Next.js → API Groq`

O navegador envia apenas as mensagens. O servidor lê `GROQ_API_KEY), faz a requisição e devolve a resposta. A chave não é enviada ao cliente.

## Antes de usar dados reais

- Implementar autenticação.
- Configurar Supabase e políticas Row Level Security.
- Separar dados por usuário e negar acesso por padrão.
- Validar limites de tamanho, frequência e conteúdo das requisições.
- Adicionar controles de uso e custos.
- Evitar registrar conversas e informações pessoais nos logs.
- Não guardar notas, arquivos escolares ou rotina pessoal no repositório Git.

## Estado atual

A rota inicial `POST /api/assistant` já existe. Sem a variável `GROQ_API_KEY`, ela retorna uma mensagem de configuração pendente. A aplicação ainda não possui autenticação nem banco de dados; portanto, não deve receber informações pessoais reais até essas proteções serem implementadas.
