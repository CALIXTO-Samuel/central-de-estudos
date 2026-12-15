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

A tutoria deve receber contexto acadêmico e preferências relevantes: estudante de 13 anos em dezembro de 2026, 14 anos em 7 de junho de 2027, no 9º ano em 2027; Bernoulli como referência; IFMG prioridade principal, CEFET-MG e COLTEC em alta prioridade; OBMEP e OBI prioritárias. Deve considerar a rotina escolar e extracurricular, o CCAA, ISMART, Duolingo diário e as atividades esportivas. Interesses para exemplos e projetos: tecnologia, programação, IA, robótica/hardware, música, escrita de poemas, Marvel (Spider-Man e Loki), Fórmula 1/McLaren e projetos VERA e ELION. Preferências: explicações naturais e claras, exemplos, exercícios graduais, correção e revisão espaçada; opções gratuitas/econômicas; autonomia para tarefas comuns e aprovação para mudanças importantes. Não recomendar LALA Bootcamp; Sprint Behring já concluída; Be My Eyes apenas como informação até cumprir idade mínima oficial. Não incluir dados pessoais identificáveis no repositório público. O contexto é uma especificação para a futura IA: só será efetivamente enviado ao modelo após a integração segura.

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

# 5. Agenda e TutorIA organizadora

A Agenda é a primeira área de organização pessoal da Central. Ela reúne compromissos, tarefas, planejamento de estudos, recomendações e acompanhamento de cursos. A especificação funcional completa está em [docs/AGENDA.md](docs/AGENDA.md).

## Princípios

- Autonomia alta para organizar e reorganizar atividades flexíveis.
- Proteção absoluta dos compromissos marcados como fixos: a TutorIA não os move nem remove automaticamente.
- Alterações manuais feitas pelo estudante em um compromisso fixo atualizam o horário registrado, sem alterar os demais compromissos protegidos.
- Explicação e histórico para mudanças relevantes feitas pela TutorIA.
- Planejamento adaptativo, sem ocupar todos os horários livres e sem sacrificar descanso, refeições ou lazer.
- Recomendações tanto dentro da Agenda quanto em uma área própria.
- A Agenda deve apresentar dados reais do estudante; não usar eventos fictícios como se fossem registros verdadeiros.

## Visualizações

- **Diária:** resumo do dia, próximo compromisso, linha do tempo, tarefas, progresso, recomendações e intervalos livres.
- **Semanal:** grade por dias e horários, com categorias, estado das atividades, compromissos fixos e flexíveis, espaços livres e painel de pendências.
- **Mensal:** calendário com indicadores discretos de provas, entregas, aulas, cursos e datas importantes. Selecionar um dia abre sua Agenda completa.

A Agenda abre na visualização diária de hoje. As três visualizações compartilham os mesmos dados.

## Organização inteligente

A TutorIA pode criar, dividir, reduzir, reagendar e reorganizar atividades flexíveis. Ao detectar conflitos, protege compromissos fixos e aplica prioridades por prazo, importância acadêmica, dependências e disponibilidade. Conflitos entre dois compromissos fixos são apresentados ao estudante, sem alteração automática.

Quando uma atividade não é concluída, a TutorIA avalia prazo, prioridade, impacto, dificuldade, motivo informado e espaço disponível. Pode reagendar, dividir, reduzir ou adiar. Atividades que deixarem de ser necessárias podem ser retiradas do planejamento futuro, com justificativa e registro no histórico. Atividades criadas manualmente pelo estudante só podem ser removidas após autorização; a TutorIA pode reorganizar seus próprios itens.

## Recomendações e acompanhamento

A TutorIA pesquisa e recomenda materiais, métodos de estudo, plataformas, bibliotecas e locais adequados, cursos e oportunidades compatíveis. Cada sugestão deve explicar o motivo, objetivo, adequação, tempo estimado, custo e fonte ou forma de acesso, quando aplicável. O estudante pode aceitar, adiar, rejeitar, pedir alternativas, solicitar pesquisa mais aprofundada ou marcar como concluída. Recomendações recusadas não devem reaparecer repetidamente.

A Agenda também acompanha cursos, aulas, exercícios, tarefas, projetos, prazos, faltas e progresso. Documentos e imagens poderão ser analisados para identificar conteúdos, tarefas e datas; informações ambíguas e compromissos externos precisam de confirmação. O suporte a cada formato só deve ser anunciado depois de implementado e testado.

## Escopo inicial

A primeira fase funciona **somente dentro do site**. Lembretes, alertas e atualizações são exibidos enquanto o site estiver aberto e em uso. Não fazem parte desta fase notificações push ou externas, processamento com o site fechado, aplicativo móvel independente ou serviço de execução em segundo plano. Os dados locais não são sincronizados entre dispositivos.

Detalhes operacionais, prioridades, regras de conclusão, documentos, cursos e lembretes estão descritos em [docs/AGENDA.md](docs/AGENDA.md). Horários pessoais e outros dados identificáveis não devem ser publicados no repositório.
 
## 6. Registrar conteúdo do Bernoulli

Esta área tem finalidade exclusiva de registrar e organizar o que foi ensinado nas aulas. Aceita registros manuais, texto livre e fotos/arquivos, com revisão e correção antes de salvar quando houver interpretação automática. Os registros ficam organizados por ano letivo, série, disciplina e data, sem pressupor qual escola ou material será usado no Ensino Médio.

A estrutura completa, incluindo campos, consulta, preservação do histórico, limites de arquivos e critérios de aceitação, está em [docs/REGISTRO-DE-CONTEUDO.md](docs/REGISTRO-DE-CONTEUDO.md). Esta especificação não significa que a funcionalidade já esteja implementada.

# 7. Conteúdos, aulas e materiais de estudo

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

Na primeira fase, os lembretes e alertas ficam dentro do próprio site:
- lembretes de tarefas, revisões, aulas e prazos;
- avisos de conflitos e mudanças relevantes;
- resumo diário e visão de pendências;
- recomendações exibidas na Agenda e no painel próprio.

O site precisa estar aberto e em uso para atualizar e exibir esses avisos. Notificações push, mensagens externas, execução com o site fechado e serviço em segundo plano ficam fora do escopo inicial.

# 12. Arquitetura, sincronização e segurança

## Situação técnica

A aplicação atual é publicada como site estático com Next.js, React, TypeScript e Tailwind CSS. O GitHub Pages não executa, por si só, um servidor de IA, tarefas agendadas ou banco de dados.

A versão atual utiliza armazenamento local do navegador. Isso significa que os dados não sincronizam automaticamente entre dispositivos e podem ser perdidos ao limpar os dados do navegador.

## Escopo da primeira fase

A primeira fase permanece restrita ao site:
- interface e funcionalidades acessíveis dentro da aplicação;
- dados e histórico locais no navegador;
- lembretes e recomendações exibidos enquanto o site estiver aberto e em uso;
- sem sincronização entre dispositivos;
- sem processamento independente em segundo plano;
- sem notificações push ou externas.

Backend seguro, sincronização, notificações externas e processamento agendado poderão ser avaliados em fases futuras, mas não devem ser tratados como requisitos já aprovados ou implementados.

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


## 7. Registrar sessão de estudo

A área registra sessões reais por cronômetro ou formulário manual e apresenta orientações iniciais do TutorIA sobre o que, como, onde, quando e com quais materiais estudar. O histórico é local ao navegador. A implementação atual oferece sugestões baseadas em regras e registros locais; a conexão conversacional com IA depende de backend seguro. Especificação: [docs/SESSOES-DE-ESTUDO.md](docs/SESSOES-DE-ESTUDO.md).


## Aprendizagem ativa

A área reúne cartões de estudo, revisão espaçada, caderno de erros e preparação de análises completas de atividades e simulados para encaminhar ao chat da TutorIA. Os registros continuam locais e entram no backup geral. A análise efetiva e a geração automática de cartões pela IA dependem de backend seguro configurado; sem conexão, o chat apenas informa que a solicitação foi salva localmente. Especificação: [docs/APRENDIZAGEM-ATIVA.md](docs/APRENDIZAGEM-ATIVA.md).


## Aprendizagem ativa — atualização de 15/12/2026

A aba agora permite criar e revisar cartões, acompanhar erros, importar texto e PDFs com conteúdo selecionável, anexar imagens e encaminhar análises completas ou pedidos de geração de cartões à TutorIA. As sugestões estruturadas são apresentadas para conferência e só entram no caderno após confirmação. Os detalhes estão em [docs/APRENDIZAGEM-ATIVA.md](docs/APRENDIZAGEM-ATIVA.md).

A integração de IA exige publicar o Worker descrito em [worker/README.md](worker/README.md), configurar a chave Groq como secret no Cloudflare e cadastrar a variável de Actions NEXT_PUBLIC_ASSISTANT_API_URL no GitHub. Até esses passos e o teste de ponta a ponta, a IA continua desconectada no site. O site é público e não tem login; não envie dados pessoais ou sensíveis.
