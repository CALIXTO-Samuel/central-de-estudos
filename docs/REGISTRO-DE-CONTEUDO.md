# Especificação funcional — Registrar conteúdo do Bernoulli

## 1. Finalidade

Esta área serve exclusivamente para registrar e organizar o conteúdo que foi ensinado nas aulas. Não é uma ferramenta de revisão, planejamento de estudos, avaliação de desempenho ou produção de exercícios.

O nome apresentado nesta fase é **Registrar conteúdo do Bernoulli**. A estrutura de dados deve permitir que, no futuro, o material didático e a instituição sejam alterados sem perder os registros anteriores. Não pressupor qual escola ou material será utilizado no Ensino Médio.

## 2. Formas de registro

O estudante pode iniciar um registro de três maneiras:

- **Manual:** preencher os campos diretamente.
- **Texto livre:** escrever ou colar uma descrição da aula.
- **Foto ou arquivo:** anexar material relacionado à aula, como foto do quadro, anotações, páginas ou documentos.

A interface deve deixar claro o que foi efetivamente extraído de um arquivo. Se a leitura estiver incompleta, ilegível ou incerta, informar isso em vez de completar lacunas por suposição.

## 3. Informações do registro

Campos recomendados:

- disciplina;
- data da aula;
- conteúdo explicado pelo professor;
- unidade ou módulo, quando houver;
- capítulo e páginas do material, quando disponíveis;
- conceitos e tópicos mencionados;
- exemplos ou exercícios trabalhados em aula, se o estudante os registrar;
- observações adicionais;
- anexos relacionados.

Campos opcionais não devem impedir o salvamento. A data pode ser sugerida como hoje, mas deve poder ser corrigida. A disciplina deve poder ser selecionada de uma lista editável, sem ficar presa às matérias de uma série específica.

## 4. Organização e revisão do registro

A TutorIA pode organizar texto livre e informações legíveis dos anexos em campos estruturados. Antes de salvar um registro interpretado automaticamente, o estudante deve poder conferir e corrigir os dados.

O sistema não pode inventar disciplina, data, capítulo, páginas, explicações do professor ou conteúdo ausente. Informações não identificadas devem permanecer vazias ou ser marcadas como não informadas.

Depois de salvo, o registro pode ser consultado, editado e complementado. O registro original e os anexos devem permanecer associados, quando tecnicamente possível.

## 5. Consulta e preservação

Os registros devem ser organizados por ano letivo, série, disciplina e data, com busca por palavras do conteúdo. O estudante deve poder filtrar e abrir um registro sem alterar os demais.

A estrutura deve aceitar anos letivos, séries, instituições, disciplinas e materiais didáticos diferentes. A troca de escola ou material não apaga nem reclassifica automaticamente o histórico anterior.

Os dados pertencem ao estudante. A primeira fase pode usar armazenamento local do navegador, desde que a interface informe essa limitação e ofereça exportação/backup compatível com o mecanismo geral da Central. Não anunciar sincronização entre dispositivos se ela não existir.

## 6. Limites e privacidade

- Não publicar registros escolares, anexos, notas ou dados pessoais no repositório público.
- Validar os tipos e tamanhos de arquivos aceitos.
- Não afirmar que um arquivo foi lido integralmente quando a extração falhar.
- Respeitar direitos autorais: registrar referências e anotações do estudante, sem reproduzir capítulos ou grandes trechos protegidos.
- Não usar dados fictícios como se fossem registros reais.
- Não prometer armazenamento permanente ou sincronização em nuvem sem infraestrutura correspondente.

## 7. Critérios de aceitação

A área estará pronta quando permitir:

1. criar registros manualmente, por texto livre e por foto/arquivo, conforme os formatos realmente implementados;
2. corrigir informações interpretadas antes de salvar;
3. salvar com campos opcionais incompletos;
4. consultar, pesquisar, filtrar, editar e complementar registros;
5. organizar por ano letivo, série, disciplina e data;
6. preservar registros anteriores ao trocar instituição ou material didático;
7. exportar e recuperar os dados conforme os recursos de backup implementados;
8. indicar com clareza limitações de leitura de arquivos e de armazenamento local.

Este documento descreve o comportamento esperado. Não significa que os recursos já estejam implementados ou publicados.
