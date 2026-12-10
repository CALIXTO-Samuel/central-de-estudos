# Central de Estudos

Plataforma pessoal de aprendizagem e planejamento acadêmico para o 9º ano (2027). O objetivo é reunir, em um só lugar, planejamento, materiais, prática, acompanhamento de desempenho, oportunidades educacionais e tutoria com IA.

O material Bernoulli é a referência principal para acompanhar o conteúdo escolar. A plataforma também terá trilhas específicas para IFMG, CEFET-MG e COLTEC.

> **Visão do produto:** não ser apenas uma agenda ou lista de tarefas. A Central deverá ajudar a decidir o que estudar, explicar como estudar, indicar materiais e ferramentas, acompanhar a evolução e agir como tutora — sob demanda e de forma proativa, sempre respeitando o estudante.

## Acesso e publicação

Site: https://calixto-samuel.github.io/central-de-estudos/

O projeto usa exportação estática do Next.js e GitHub Actions.

1. Em **Settings → Pages**, selecione **GitHub Actions** em **Build and deployment → Source**.
2. Envie alterações para a branch `main`.
3. Acompanhe o workflow em **Actions**.
4. Considere a publicação concluída somente quando as etapas de build e deploy terminarem com sucesso.

Workflow: `.github/workflows/deploy.yml`.

## Executar localmente

Requisitos: Node.js 20.9+ e npm.

```bash
npm ci
npm run dev
```

Abra http://localhost:3000. Para testar a exportação:

```bash
GITHUB_PAGES=true npm run build
```

O resultado estático é gerado em `out`.

---

# 1. Perfil acadêmico e critérios de planejamento

- Público principal: estudante que cursará o **9º ano em 2027**.
- A referência curricular escolar é o material Bernoulli.
- O planejamento deve equilibrar escola, atividades fixas, preparação para processos seletivos, projetos, idiomas, descanso e lazer.
- O sistema deve considerar idade e série na data de corte definida por cada edital. Não basta comparar a idade atual: é necessário ler o regulamento de cada oportunidade e verificar a data de referência.
- Não publicar no repositório público data de nascimento, horários pessoais detalhados, documentos, notas identificáveis ou outras informações privadas.
- Não inventar notas, médias oficiais, capítulos, páginas, datas de editais, critérios de seleção ou resultados.

## Prioridades acadêmicas

1. Desempenho e aprendizagem do currículo do 9º ano.
2. **IFMG** como prioridade principal entre os processos seletivos.
3. **CEFET-MG** e **COLTEC** como trilhas de alta prioridade.
4. OBMEP e OBI como oportunidades acadêmicas prioritárias.
5. Inglês contínuo, projetos, debates, olimpíadas complementares e outras oportunidades compatíveis.

As prioridades devem orientar recomendações, sem transformar todas as atividades em obrigações simultâneas.

# 2. Painel inicial

O dashboard deve apresentar uma visão geral útil, não somente uma coleção de botões.

Indicadores desejados:
- tarefas de hoje e próximas atividades;
- progresso semanal e tempo de estudo registrado;
- conteúdos estudados, pendentes e que precisam de revisão;
- desempenho por disciplina, com base apenas em avaliações e exercícios registrados;
- próximos prazos e oportunidades;
- recomendações prioritárias da tutoria;
- equilíbrio da rotina e alertas de sobrecarga;
- evolução das trilhas IFMG, CEFET-MG e COLTEC.

Os indicadores precisam explicar de onde vêm os dados. Uma média calculada pela aplicação deve ser identificada como estimativa e nunca apresentada como média oficial da escola.

# 3. Quadro inteligente de post-its

O quadro deve ser inspirado em um mural colaborativo visual, semelhante ao Miro: uma área ampla, organizada e interativa, com cartões coloridos distribuídos livremente — não apenas uma lista vertical de tarefas.

## Aparência e interação

- Área de trabalho ampla, com cartões em cores diferentes e organização visual clara.
- Criar, editar, excluir, mover, arrastar e reorganizar cartões.
- Alterar cor, tamanho e posição; agrupar cartões por tema ou projeto.
- Marcar cartões como concluídos, adiados ou descartados.
- Abrir um cartão para ver descrição, motivo da recomendação, prazo, prioridade, fonte e ações relacionadas.
- Permitir cartões manuais e cartões sugeridos/criados pela IA.
- Manter as alterações salvas e, quando houver backend, sincronizadas entre dispositivos.
- Oferecer filtros e uma visão geral sem deixar a interface excessivamente carregada.

## Recomendações inteligentes

A IA deve recomendar cartões com base em:
- interesses declarados e assuntos que despertam curiosidade;
- objetivos acadêmicos e processos seletivos prioritários;
- dificuldades identificadas em exercícios, avaliações e revisões;
- conteúdos Bernoulli ainda não dominados;
- tarefas atrasadas e prazos próximos;
- desempenho, frequência de estudo e evolução;
- oportunidades compatíveis com idade, série, calendário e disponibilidade;
- ferramentas, materiais e recursos que realmente ajudem no momento.

Cada recomendação deve explicar **por que apareceu**, qual benefício esperado, esforço aproximado, prioridade e fonte quando houver informação externa.

Exemplos de cartões:
- revisar um conteúdo específico de matemática;
- assistir a uma aula recomendada e depois resolver exercícios;
- praticar inglês com um recurso adequado ao nível;
- preparar uma etapa de olimpíada;
- conhecer uma oportunidade educacional;
- retomar um erro recorrente;
- providenciar um material que esteja faltando.

A IA não deve recomendar compras desnecessárias nem transformar todo interesse em tarefa obrigatória. O estudante pode aceitar, editar, adiar ou rejeitar uma sugestão. A rejeição pode ensinar preferências ao sistema, sem insistência repetitiva.

# 4. Tutor IA: chat e acompanhamento proativo

O tutor será uma parte central da plataforma. Deve existir um chat acessível de forma permanente, e não apenas um botão ilustrativo.

## Perfil contextual da TutorIA

O tutor deverá receber um perfil acadêmico privado, configurável pelo estudante e armazenado fora do repositório público. Esse perfil poderá incluir série, objetivos, rotina, preferências de aprendizagem, interesses e progresso. Dados pessoais detalhados não devem ser publicados no GitHub. A aplicação só enviará ao provedor de IA os dados estritamente necessários, por backend seguro e com controles de privacidade.


## Conversa sob demanda

O estudante poderá:
- tirar dúvidas de qualquer disciplina;
- pedir explicações em diferentes níveis de profundidade;
- solicitar resolução comentada e passo a passo de exercícios;
- pedir exemplos, analogias e comparações;
- gerar listas de exercícios originais, quizzes e simulados;
- receber correção de respostas e diagnóstico de erros;
- criar resumos, mapas mentais, flashcards e roteiros de revisão;
- estudar conteúdos do Bernoulli por disciplina, unidade, capítulo e página;
- pedir ajuda para planejar ou reorganizar a semana;
- conversar sobre ferramentas, materiais, cursos, projetos e oportunidades.

O tutor deve adaptar a explicação ao nível do 9º ano, verificar se o estudante compreendeu e evitar simplesmente entregar respostas quando uma explicação guiada for mais útil.

## Entrada de materiais

Planejar suporte para:
- texto digitado e colado;
- fotografias de exercícios, páginas e anotações;
- PDFs e documentos;
- registros de notas e resultados de plataformas de estudo.

O tutor deve identificar o material recebido, relacioná-lo ao conteúdo escolar quando possível e apontar incertezas. Não deve inventar o conteúdo de arquivos que não conseguiu ler. O uso de material didático protegido deve respeitar direitos autorais: criar explicações e exercícios originais, sem reproduzir capítulos ou grandes trechos.

## Tutoria proativa e bidirecional

O tutor também poderá iniciar contatos e recomendações, sem esperar que o estudante abra o chat. Exemplos:
- lembrar uma revisão espaçada que chegou ao momento adequado;
- apontar um erro recorrente e sugerir uma atividade de reforço;
- avisar que uma tarefa ou prazo está se aproximando;
- perceber acúmulo de tarefas e propor uma reorganização;
- sugerir o próximo conteúdo com base no progresso;
- perguntar se uma recomendação foi útil ou se uma dificuldade foi resolvida;
- indicar uma oportunidade compatível recém-verificada.

A proatividade deve ter controles:
- horários de silêncio e limite de notificações;
- prioridade e justificativa para cada contato;
- opções de aceitar, adiar, dispensar ou abrir conversa;
- possibilidade de pausar a tutoria proativa;
- respeito a descanso, compromissos e carga de estudos;
- nenhuma alteração importante de compromissos fixos sem aprovação.

A IA pode sugerir ajustes automaticamente em blocos flexíveis, mas deve explicar mudanças relevantes e pedir autorização quando afetarem compromissos importantes.

## Contexto compartilhado

O chat, o quadro de post-its, o planejador, o registro de desempenho e a biblioteca de materiais devem compartilhar o mesmo contexto autorizado. Por exemplo: uma dificuldade detectada pelo tutor pode gerar uma recomendação no quadro, uma sessão no plano de estudos e exercícios de reforço.

# 5. Planejador e agenda

- Agenda diária, semanal e mensal.
- Tarefas com data, horário, duração estimada, disciplina, categoria, prioridade e estado.
- Separação entre compromissos fixos e blocos flexíveis.
- Planejamento automático considerando escola, cursos, atividades extracurriculares, deslocamentos, refeições e descanso.
- Não preencher todos os horários livres.
- Reservar tempo para estudo escolar, projetos, revisão, inglês e preparação para seleções.
- Reorganizar tarefas quando houver imprevistos, atrasos ou excesso de carga.
- Identificar conflitos de horário e explicar sugestões.
- Permitir que o estudante aceite ou ajuste o planejamento.
- Criar visão de tarefas de hoje, atrasadas, futuras e concluídas.
- Registrar o motivo de adiamentos quando o estudante quiser, para melhorar o planejamento sem culpabilização.

A rotina fixa e os horários detalhados devem ficar em dados privados da aplicação, não no README público.

# 6. Conteúdos, aulas e materiais de estudo

A Central deve ajudar a encontrar **o que estudar, onde estudar e como praticar**. Uma lista genérica de links não é suficiente.

## Organização curricular

- Disciplinas, unidades, capítulos, páginas e observações do Bernoulli.
- Relação entre conteúdo escolar, habilidades exigidas em processos seletivos e atividades de reforço.
- Estado de cada conteúdo: não iniciado, em estudo, precisa de reforço, em revisão ou dominado.
- Registro de dúvidas e erros por assunto.
- Planejamento de revisões espaçadas.

## Materiais que o tutor deve produzir

Quando solicitado ou quando fizer sentido, gerar:
- explicações originais;
- resumos estruturados;
- exemplos resolvidos;
- listas de exercícios graduais;
- questões de múltipla escolha e discursivas;
- quizzes rápidos;
- simulados por disciplina ou processo seletivo;
- flashcards e cartões de memorização;
- mapas mentais e roteiros de revisão;
- fichas de erros e atividades de recuperação.

Os materiais devem indicar disciplina, assunto, objetivo, nível de dificuldade e, quando possível, relação com o capítulo Bernoulli ou edital correspondente. Respostas e resoluções devem ficar separadas das questões quando isso ajudar na prática.

## Curadoria de plataformas

Manter uma biblioteca de recursos com finalidade, disciplina, nível, idioma, custo, acessibilidade e link oficial. Recursos iniciais a avaliar:
- Khan Academy — matemática e outras áreas;
- Portal da OBMEP — matemática e preparação para olimpíadas;
- OBI — programação e informática;
- PhET — simulações de ciências e matemática;
- GeoGebra — geometria, funções e visualização matemática;
- Toda Matéria — consulta e revisão de conteúdos;
- BBC Learning English — inglês;
- British Council LearnEnglish — inglês;
- Duolingo — prática diária de idiomas.

A curadoria deve ser revisada periodicamente. Não afirmar que um recurso é gratuito, adequado ou disponível sem conferir as condições atuais.

## Materiais físicos e compras

A plataforma poderá sugerir materiais escolares e de estudo, mas deve:
- verificar primeiro o que o estudante já possui;
- explicar para que cada item serve;
- separar essencial, opcional e substituível;
- priorizar opções econômicas e duráveis;
- evitar compras por impulso;
- comparar preço, qualidade e disponibilidade somente quando a pesquisa estiver atualizada;
- considerar autorização e acompanhamento de responsável para compras.

Itens básicos a considerar conforme necessidade: cadernos ou fichário, canetas, lápis, borracha, régua, materiais de geometria, papel para flashcards e fones de ouvido. Não recomendar adquirir tudo automaticamente.

## Lugares para estudar

A Central poderá sugerir ambientes adequados, como biblioteca pública, espaços de estudo, escola e locais tranquilos. Recomendações locais exigem pesquisa atualizada, endereço confirmado, horários, regras de acesso, custo e segurança. Não inventar estabelecimentos nem presumir que o estudante pode se deslocar sozinho.

# 7. Trilhas de processos seletivos

Criar uma trilha independente para cada instituição:
- IFMG — prioridade principal;
- CEFET-MG;
- COLTEC.

Cada trilha deve reunir:
- edital vigente e fonte oficial;
- requisitos de idade, série, modalidade e documentação;
- calendário, inscrições, taxas e prazos;
- conteúdo programático;
- provas anteriores e gabaritos oficiais, quando disponíveis;
- diagnóstico por disciplina e assunto;
- plano de estudo e revisões;
- simulados e exercícios originais;
- evolução, pontos fortes e conteúdos que precisam de reforço.

Não misturar regras entre instituições. Não inventar datas, pesos, vagas, conteúdos ou critérios. Quando o edital ainda não estiver publicado, identificar a informação como pendente de confirmação e monitorar a página oficial.

# 8. Olimpíadas, programas e oportunidades

A Central deve manter uma área de oportunidades com filtros e status. Prioridades e possibilidades iniciais:

- OBMEP e OBI — prioritárias;
- ONHB;
- OBG;
- OBA/OBAFOG;
- OBL;
- Olimpíada de Literatura;
- OBMF;
- Olimpíada Titãs da Matemática;
- Desafio Liga Jovem Sebrae;
- Behring Academy — acompanhar critérios de elegibilidade para o 9º ano; Sprint Behring já foi concluído;
- programas de bolsas, talentos e oportunidades do ISMART;
- simulações, debates, Model United Nations e iniciativas acadêmicas;
- Be My Eyes — conhecer a iniciativa e verificar a idade mínima oficial antes de qualquer participação.

Não recomendar LALA Bootcamp.

Cada oportunidade deve apresentar:
- nome e descrição;
- instituição organizadora e fonte oficial;
- idade e série exigidas;
- data de corte usada para elegibilidade;
- formato, localidade e modalidade;
- custo ou gratuidade, quando confirmado;
- calendário, abertura e encerramento das inscrições;
- requisitos e etapas;
- link oficial;
- data da última verificação;
- compatibilidade com objetivos e rotina;
- decisão do estudante.

Status padronizados:
- monitorar;
- prevista;
- inscrições abertas;
- em andamento;
- inscrito;
- concluída;
- encerrada;
- não elegível.

A IA deve diferenciar claramente oportunidade confirmada, previsão e possibilidade. Não adicionar automaticamente todas as oportunidades à agenda: primeiro recomendar e permitir decisão.

# 9. Inglês e idiomas

- Duolingo como prática diária.
- Complementar com filmes, séries, músicas, livros e textos adequados ao nível.
- Recomendar BBC Learning English, British Council e outros recursos confiáveis.
- Criar vocabulário, flashcards, exercícios de leitura, escuta e escrita.
- Registrar progresso e dificuldades sem transformar o idioma em uma carga excessiva.
- Adaptar recomendações aos interesses do estudante.

# 10. Desempenho, revisões e relatórios

- Registro de avaliações, atividades, resultados e observações.
- Registro de sessões de estudo, duração, assunto e domínio percebido.
- Análise por disciplina, unidade e habilidade.
- Caderno de erros: questão/assunto, tipo de erro, causa percebida, correção e data de revisão.
- Revisão espaçada e acompanhamento de retenção.
- Relatórios diários e semanais com atividades concluídas, progresso, dificuldades e próximos passos.
- Comparação da evolução ao longo do tempo, sem rankings inadequados ou pressão.
- Exportação de relatórios em formato legível.
- Distinguir notas informadas pelo estudante de cálculos estimados pela aplicação.

# 11. Notificações e acompanhamento

Funcionalidades desejadas:
- lembretes de tarefas e revisões;
- recomendações proativas do tutor;
- avisos de prazos de oportunidades;
- resumo diário e semanal;
- alertas de sobrecarga e conflitos;
- controle de frequência, horários de silêncio e tipos de notificação.

Notificações reais dependem de infraestrutura e permissões do dispositivo. Em iPhone, notificações web podem exigir instalação da aplicação na tela inicial e concessão de permissão; isso precisa ser testado antes de ser anunciado como recurso disponível.

# 12. Arquitetura, sincronização e segurança

## Situação técnica

A aplicação atual é publicada como site estático com Next.js, React, TypeScript e Tailwind CSS. O GitHub Pages não executa, por si só, um servidor de IA, tarefas agendadas ou banco de dados.

A versão atual utiliza armazenamento local do navegador. Isso significa que os dados não sincronizam automaticamente entre dispositivos e podem ser perdidos ao limpar os dados do navegador.

## Evolução planejada

Avaliar uma arquitetura com:
- interface Next.js/PWA hospedada no GitHub Pages ou em hospedagem compatível;
- autenticação e banco de dados remoto privado para sincronização;
- serviço backend/serverless para chamadas à IA;
- mecanismo agendado para verificações e recomendações proativas;
- serviço de notificações push, sujeito às permissões e limitações dos dispositivos;
- armazenamento seguro de arquivos enviados.

Firebase, Supabase e Cloudflare Workers são alternativas a avaliar; nenhuma deve ser considerada implementada ou escolhida sem decisão técnica explícita.

## Segurança obrigatória

- Nunca colocar chave Groq ou qualquer segredo no frontend, no README, em arquivos públicos ou no repositório.
- Chaves devem ficar em variáveis secretas do backend.
- Não enviar dados pessoais desnecessários para provedores externos.
- Implementar autenticação, regras de acesso, validação de entrada, limites de uso e proteção contra abuso.
- Fornecer exportação e exclusão de dados.
- Explicar onde os dados são armazenados e quais serviços os processam.
- Como o público principal inclui menor de idade, qualquer conta, integração, compra ou serviço deve respeitar os termos de idade e envolver responsável quando necessário.
- Não coletar senhas, documentos ou dados sensíveis sem necessidade real.

# 13. Interface e experiência

- Design limpo, moderno, responsivo e consistente.
- Tema claro e escuro.
- Navegação simples, sem excesso visual, mas sem remover módulos importantes.
- Dashboard como visão geral, não apenas uma tela de atalhos.
- Quadro visual de post-its como espaço de trabalho relevante.
- Chat do tutor facilmente acessível.
- Boa experiência em computador e celular.
- Acessibilidade: contraste, foco visível, navegação por teclado, textos legíveis e rótulos claros.
- Estados vazios com orientação útil, sem dados fictícios.
- Confirmação antes de excluir dados ou executar ações irreversíveis.

# 14. Princípios de comportamento da IA

1. Ser útil, clara, paciente e adequada ao nível escolar.
2. Explicar recomendações e mostrar fontes para informações externas.
3. Não inventar fatos, editais, prazos, notas, materiais ou resultados.
4. Distinguir dado confirmado, estimativa, hipótese e informação ainda não verificada.
5. Priorizar aprendizagem real, não apenas conclusão rápida de tarefas.
6. Considerar interesses, dificuldades, objetivos e disponibilidade.
7. Não sobrecarregar o estudante nem recomendar estudo sem descanso.
8. Permitir correção de preferências e recomendações.
9. Não insistir em sugestões recusadas.
10. Pedir confirmação para mudanças importantes e ações externas.
11. Respeitar privacidade e limites de idade dos serviços.
12. Manter coerência entre tutor, agenda, quadro, conteúdos e oportunidades.

---

# 15. Estado de implementação

Este documento registra a visão completa do produto. **Uma funcionalidade descrita como desejada ou planejada não deve ser apresentada como pronta.**

| Área | Situação conhecida |
|---|---|
| Aplicação Next.js e publicação estática | Implementada |
| Painel e indicadores locais | Implementação inicial |
| Agenda e registros acadêmicos | Implementação inicial |
| Trilhas IFMG, CEFET-MG e COLTEC | Estrutura inicial |
| Oportunidades | Curadoria/estrutura inicial; verificar dados e atualização |
| Biblioteca de plataformas e materiais | Catálogo inicial |
| Quadro de post-its inspirado no Miro | Protótipo inicial; precisa evoluir para recomendações inteligentes |
| Tema escuro | Implementação inicial |
| Backup JSON | Implementado na versão descrita |
| Chat com tutor IA conectado | **Pendente** |
| Geração dinâmica de aulas e exercícios por IA | **Pendente** |
| Upload e análise de PDFs/fotos | **Pendente** |
| Recomendações inteligentes integradas ao quadro | **Pendente** |
| Tutoria proativa real | **Pendente** |
| Notificações push | **Pendente** |
| Login e sincronização entre dispositivos | **Pendente** |
| Backend seguro para IA e dados | **Pendente** |
| Relatórios automáticos e rotina adaptativa | Parcial/planejado; validar implementação |

## Próximas etapas sugeridas

1. Revisar a interface atual e consolidar dashboard, quadro e navegação.
2. Transformar o quadro em mural interativo com cartões editáveis, movimentáveis e persistentes.
3. Implementar o chat do tutor com histórico e contexto acadêmico.
4. Criar backend seguro para IA, sem expor chaves no navegador.
5. Integrar tutor, quadro, agenda, currículo e desempenho.
6. Implementar recomendações explicáveis e tutoria proativa com controles.
7. Construir a biblioteca de conteúdos e geração de materiais de estudo.
8. Completar trilhas de seleção e oportunidades com fontes oficiais verificadas.
9. Implementar autenticação, sincronização, arquivos e notificações.
10. Testar acessibilidade, responsividade, segurança, build e publicação antes de declarar cada etapa concluída.

---

## Privacidade e aviso

O repositório e o site são públicos. Não incluir neste README dados pessoais, data de nascimento, rotina detalhada, notas privadas, credenciais ou chaves de API.

Na versão atual, registros locais ficam no navegador do dispositivo. Outras pessoas que utilizem o mesmo perfil do navegador podem acessá-los. Limpar os dados do navegador pode apagá-los; manter backups em local privado.

A Central não substitui professores, responsáveis, editais ou fontes oficiais. Recomendações acadêmicas devem apoiar o estudante, não decidir por ele.


---

# Atualização de escopo — 10 de dezembro de 2026

## Agenda em formato de livro

A agenda diária deve ter aparência de um pequeno planner/livro. Cada data abre sua própria página, com navegação entre dias, seleção de data, lista de tarefas e atividades previstas, caixas de conclusão e indicador de progresso. Deve permitir adicionar tarefas personalizadas e manter o estado de cada dia. Exemplos de itens: Duolingo, Khan Academy, revisão Bernoulli, tarefas escolares e atividades fixas. A lista deve refletir o planejamento real e permitir ajustes; não marcar atividades como concluídas automaticamente.

## Mural de post-its

O quadro deve se parecer com um mural amplo e livre, não com cartões grandes em colunas Kanban. Os post-its são pequenos, posicionáveis livremente e movimentáveis pelo usuário. Cada nota pode ter texto, cor, prioridade, prazo e estado, com criação, edição, exclusão, filtros e persistência. Em telas menores, o mural deve continuar utilizável com rolagem horizontal. Recomendações inteligentes dependem da integração real com a IA e não devem ser simuladas como se fossem geradas por modelo.

## Registro de desempenho

Cada nota deve poder ser associada a uma instituição (Escola, CCAA, ISMART ou outra), disciplina opcional, tipo/nome da avaliação, pontuação obtida, pontuação máxima e nota mínima opcional. A interface deve indicar se a pontuação atingiu a mínima informada. Médias calculadas pela aplicação são estimativas e não substituem o cálculo oficial de cada instituição; resultados de instituições diferentes não devem ser tratados como uma única média escolar oficial.

## TutorIA — estado real

A interface de conversa e o painel de contexto do estudante existem como estrutura de produto, mas a conexão com um modelo de IA ainda precisa ser implementada. Até existir backend seguro e teste real, o chat não deve ser apresentado como tutor funcional. A integração futura deve manter a chave do provedor apenas no backend, nunca no frontend ou em arquivos públicos. A capacidade de iniciar contatos proativos exige agendamento/serviço em segundo plano e notificações com permissões, horários de silêncio, limites de frequência e controles de pausa.

## Estado e critérios de entrega

- **Implementado na interface:** mural local de post-its, agenda diária em formato de planner e campos ampliados de registro de avaliações.
- **Estrutura de interface, ainda sem IA real:** chat TutorIA e painel de contexto.
- **Pendente:** backend seguro de IA, respostas reais do modelo, análise de PDFs/fotos, sincronização entre dispositivos, notificações push e iniciativa proativa do tutor.
- **Regra:** só declarar uma função pronta depois de testar o comportamento real no ambiente de destino.

## Privacidade do repositório

O GitHub é documentação pública do produto. Rotina detalhada, datas pessoais, notas, dados de conta, credenciais e chaves devem ficar em armazenamento privado. O perfil contextual usado pela IA deve ser privado e editável. Nunca publicar segredos em commits, exemplos ou documentação.


---

# Atualização de escopo — férias, controle do site e agente em segundo plano (10/12/2026)

## Calendário e período de férias

O estudante informou que já está de férias escolares. Até receber o calendário escolar atualizado, não usar a rotina do período letivo como agenda vigente nem preencher automaticamente os dias com os antigos horários de escola e atividades. A agenda deve operar em modo de férias, com compromissos e objetivos que forem confirmados pelo estudante. Quando o calendário for enviado, reorganizar o planejamento a partir das datas reais, distinguindo férias, início das aulas, feriados, recessos, avaliações e demais eventos. O calendário oficial enviado pelo estudante será a referência; não presumir datas ausentes.

## TutorIA como agente de gestão do próprio site

A TutorIA deverá poder administrar a Central de Estudos por linguagem natural. Quando o estudante pedir uma alteração, deverá conseguir executar a mudança correspondente no próprio site — incluindo conteúdo, agenda, tarefas, post-its, materiais, registros, preferências, módulos e configurações que estejam dentro das permissões concedidas. Exemplos: alterar um horário, reorganizar uma semana, criar uma tarefa, mudar uma seção, atualizar uma trilha ou ajustar a interface.

A capacidade não deve ficar limitada a responder com instruções ou gerar um texto para o estudante copiar. O agente deverá interpretar o pedido, identificar os dados afetados, executar a alteração pelas APIs/funções autorizadas, verificar o resultado e informar exatamente o que mudou. Se faltar informação essencial, perguntar apenas o necessário. Para alterações ambíguas, destrutivas, externas ou difíceis de reverter, apresentar uma prévia e pedir confirmação antes de executar. Manter histórico de alterações e opção de desfazer quando tecnicamente possível.

## Autonomia e tarefas em segundo plano

A TutorIA deverá ter dois modos complementares:

1. **Sob comando:** o estudante pede uma ação e o agente executa no site dentro do escopo autorizado, sem exigir que ele edite manualmente cada tela.
2. **Autônomo/proativo:** o agente acompanha dados e tarefas autorizados, pode iniciar uma conversa, propor ajustes, preparar materiais, revisar pendências e executar rotinas previamente aprovadas sem esperar uma nova mensagem.

O agente deve continuar trabalhando em segundo plano mesmo quando a página do site não estiver aberta. Isso exige serviços persistentes no backend (tarefas agendadas, filas ou workers), armazenamento remoto, autenticação, registro de execução e um canal de notificação. A interface do site sozinha, especialmente uma publicação estática no GitHub Pages, não mantém um agente ativo depois que o navegador é fechado.

Autonomia precisa de limites configuráveis: quais dados pode consultar, quais ações pode executar automaticamente, quais ações exigem confirmação, horários de silêncio, frequência de contatos, orçamento/limites de uso e pausa imediata. Ações externas, compras, inscrições, envio de mensagens a terceiros, exclusão definitiva e mudanças em compromissos importantes devem exigir confirmação explícita. O agente nunca deve fingir que executou algo se a ferramenta ou serviço não confirmou sucesso.

## Critério de implementação

Essa é uma exigência de produto, não uma funcionalidade já disponível. No estado atual, o chat ainda não está conectado a um modelo real e não executa alterações no site nem opera em segundo plano. Para cumprir o requisito, será necessário implementar backend seguro, autenticação, ferramentas com permissões por ação, banco de dados sincronizado, scheduler/worker e notificações. A chave da IA permanece exclusivamente no servidor.
