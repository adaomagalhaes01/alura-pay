# Desenvolvimento dos Módulos Administrativos — Alura Pay

Quero expandir o painel administrativo existente da **Alura Pay**, implementando os seguintes módulos:

### 1. Gestão de Utilizadores
- Listar utilizadores cadastrados.
- Pesquisar por nome, telefone ou e-mail.
- Visualizar detalhes do utilizador.
- Editar informações.
- Ativar, desativar ou bloquear contas.
- Consultar histórico de atividades.

### 2. Gestão de Planos
- Criar, editar e eliminar planos.
- Definir nome, descrição, preço e duração.
- Definir serviços e benefícios incluídos.
- Ativar ou desativar planos.
- Visualizar quantidade de clientes por plano.

### 3. Gestão de Assinaturas
- Listar assinaturas.
- Associar clientes aos planos.
- Controlar datas de início e vencimento.
- Identificar assinaturas ativas, pendentes, expiradas e canceladas.
- Permitir renovação e cancelamento.

### 4. Gestão de Consultorias
- Cadastrar e gerir consultores.
- Associar clientes aos consultores.
- Registar consultorias contratadas.
- Controlar agendamentos e sessões.
- Acompanhar o estado dos atendimentos.
- Consultar histórico de consultorias.

### 5. Relatórios
Criar relatórios simples e objetivos com:
- Total de utilizadores.
- Assinaturas ativas e expiradas.
- Planos mais contratados.
- Receita por plano.
- Consultorias realizadas e pendentes.
- Filtros por período.

Permitir exportação dos relatórios em PDF ou Excel.

### 6. Painel de Controle
Integrar os novos módulos com a dashboard existente, adicionando apenas indicadores essenciais:
- Total de clientes.
- Assinaturas ativas.
- Consultorias em andamento.
- Receita dos planos.
- Atividades recentes.

## Requisitos de Interface e Experiência

- Preservar integralmente a estrutura atual da dashboard.
- Respeitar a identidade visual, cores, tipografia e componentes existentes.
- Não reconstruir o painel nem alterar funcionalidades já implementadas.
- Utilizar tabelas limpas, com poucas colunas e informações essenciais.
- Implementar pesquisa, filtros e paginação.
- Utilizar **modais para visualizar e editar registos**.
- Utilizar **formulários organizados para cadastrar utilizadores, planos, assinaturas e consultorias**.
- Evitar formulários extensos e excesso de informações na tela.
- Implementar confirmações para ações importantes.
- Garantir uma interface responsiva e intuitiva.

## Requisitos Técnicos

- Analisar primeiro a estrutura atual do projeto.
- Reutilizar componentes, serviços e padrões já existentes.
- Implementar operações CRUD completas.
- Implementar estados de carregamento, sucesso e erro.
- Respeitar as permissões dos administradores.

**Objetivo:** transformar o painel atual num sistema administrativo funcional para gerir utilizadores, planos, assinaturas e consultorias da Alura Pay, mantendo uma interface moderna, minimalista e profissional.

usa ainda dados do localhost 