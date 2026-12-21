# ALURA — IMPLEMENTAÇÃO COMPLETA DA PLATAFORMA DE MOBILIDADE UNIVERSITÁRIA

## 1. CONTEXTO E OBJECTIVO

Actua como um Senior Software Architect, Senior React Native Developer e especialista em plataformas de mobilidade, pagamentos digitais, arquitectura de software e experiência do utilizador.

Estás a trabalhar numa aplicação existente chamada ALURA.

A aplicação já possui:
- Estrutura de projecto.
- Sistema de autenticação.
- Splash Screen.
- Login.
- Criação de conta.
- Home.
- Carteira visual.
- Navegação.
- Identidade visual.
- Componentes reutilizáveis.

O projecto utiliza React Native com Expo SDK 58.

A tua missão é evoluir a aplicação existente, implementando as funcionalidades descritas neste documento.

**NÃO RECONSTRUAS A APLICAÇÃO DO ZERO.**

Antes de implementar qualquer funcionalidade, analisa detalhadamente o projecto.

Identifica:
- Estrutura de pastas.
- Tecnologias e dependências.
- Sistema de navegação.
- Componentes reutilizáveis.
- Gestão de estado.
- Serviços existentes.
- Modelos de dados.
- Integração com backend.
- Funcionalidades já implementadas.
- Funcionalidades que ainda são demonstrativas.

Aproveita tudo o que já existe.

Não substituas componentes funcionais por versões simplificadas.

---

# 2. CONCEITO DA ALURA

A ALURA é uma plataforma digital de gestão de transportes com uma carteira digital integrada.

A sua finalidade é aproximar passageiros e transportadoras através de uma experiência digital que permite:

- Consultar rotas.
- Pesquisar destinos.
- Consultar horários.
- Verificar disponibilidade.
- Reservar viagens.
- Efectuar pagamentos através da carteira digital.
- Receber bilhetes digitais.
- Validar viagens através de QR Code.
- Consultar actividades.
- Gerir informações pessoais.

Slogan:

"A tua mobilidade, num só pagamento."

## 2.1. Delimitação geográfica

A primeira versão da ALURA será exclusivamente direccionada à mobilidade dentro da província de Luanda.

NÃO implementar viagens interprovinciais.

Todas as pesquisas devem respeitar esta delimitação.

## 2.2. Público-alvo

O público inicial inclui estudantes universitários e outros passageiros que utilizem transportadoras integradas.

A experiência deve dar especial atenção aos estudantes que precisam de deslocar-se diariamente entre as suas residências e instituições de ensino.

## 2.3. Regra fundamental da carteira

A carteira ALURA é especializada exclusivamente em pagamentos de transporte.

Não implementar:
- Transferências pessoais.
- Levantamentos.
- Compras em supermercados.
- Pagamentos de serviços domésticos.
- Crédito.
- Investimentos.

A movimentação financeira deve ser realizada através de prestadores de serviços de pagamento devidamente habilitados.

A ALURA gere a experiência digital e a integração tecnológica.

---

# 3. AUTENTICAÇÃO E CRIAÇÃO DE CONTA

Actualizar o sistema de autenticação existente sem alterar desnecessariamente o seu design.

## 3.1. Dados pessoais

Durante a criação de conta, solicitar:

- Nome completo.
- E-mail.
- Número de telefone.
- Palavra-passe.
- Confirmação da palavra-passe.

## 3.2. Informações académicas

Adicionar uma secção:

"Informações académicas"

Campos:

### Universidade

Criar um campo de selecção pesquisável.

Apresentar instituições de ensino superior localizadas em Luanda.

Instituições iniciais de referência:

- Universidade Óscar Ribas.
- ISPTEC.
- Universidade Privada de Angola (UPRA).
- Universidade CIS.
- Universidade Agostinho Neto.
- Universidade Católica de Angola.
- Universidade Jean Piaget de Angola.
- Universidade Independente de Angola.
- Universidade Gregório Semedo.
- Universidade de Belas.
- Universidade Lusíada de Angola.
- Universidade Metodista de Angola.
- Universidade Técnica de Angola.
- Universidade de Luanda.
- ISCED-Luanda.
- Outras instituições superiores de Luanda devidamente identificadas.

Organizar as instituições por categoria:

- Universidades públicas.
- Universidades privadas.
- Institutos superiores.

Adicionar a opção "Outra instituição".

A lista deve estar num ficheiro de configuração ou numa tabela própria, permitindo actualizações futuras.

Não apresentar instituições de outras províncias.

### Curso

Adicionar campo pesquisável:

"Qual é o teu curso?"

Exemplos:
- Engenharia Informática.
- Engenharia Civil.
- Direito.
- Gestão de Empresas.
- Economia.
- Contabilidade.
- Medicina.
- Enfermagem.
- Arquitectura.
- Psicologia.
- Comunicação Social.
- Relações Internacionais.

Permitir introdução manual caso o curso não esteja registado.

Não limitar o utilizador aos exemplos.

### Campus ou unidade orgânica

Adicionar campo:

"Campus / Unidade orgânica"

Este campo deve depender da universidade seleccionada.

Exemplo:

Universidade Óscar Ribas:
- Campus correspondente à instituição.

Universidade de Luanda:
- Permitir seleccionar a unidade orgânica disponível.

Se não existir informação sobre os campus, permitir continuar sem preencher este campo.

## 3.3. Verificação de conta

Preservar o fluxo de OTP:

1. Introdução dos dados.
2. Envio do código.
3. Verificação.
4. Definição ou confirmação da palavra-passe, conforme o fluxo existente.
5. Criação da conta.
6. Entrada na aplicação.

Não simular o envio de OTP como se fosse uma integração real quando o serviço não estiver configurado.

---

# 4. HOME — ECRÃ PRINCIPAL

A Home deve ser o centro de controlo da aplicação.

Preservar o layout existente e o cartão visual da carteira.

## 4.1. Saudação

Apresentar:
- Primeiro nome do utilizador.
- Saudação conforme o horário.
- Acesso ao perfil.
- Notificações.

## 4.2. Carteira

Apresentar:
- Saldo disponível.
- Botão para ocultar ou mostrar saldo.
- Botão de carregamento.
- Acesso aos movimentos.

O saldo deve vir do serviço da carteira.

## 4.3. Pesquisa rápida

Adicionar pesquisa de viagens com:

- Origem.
- Destino.
- Data.
- Número de passageiros.

Botão:

"Pesquisar viagens".

## 4.4. Acesso à universidade

Adicionar um acesso rápido destacado:

"Viajar para a minha universidade".

Ao seleccionar:

1. Consultar a instituição associada ao perfil.
2. Consultar o campus seleccionado.
3. Identificar a localização do campus.
4. Solicitar a origem ao utilizador.
5. Pesquisar rotas disponíveis.

Não assumir que existe uma rota disponível.

## 4.5. Próxima viagem

Quando existir uma reserva futura, apresentar:

- Transportadora.
- Destino.
- Data.
- Hora.
- Estado.
- Acesso ao bilhete.

## 4.6. Rotas favoritas

Apresentar alguns percursos guardados pelo utilizador.

## 4.7. Actividades recentes

Apresentar os últimos carregamentos, pagamentos e reembolsos.

---

# 5. CARTEIRA — WALLET

Implementar uma carteira digital especializada em pagamentos de transporte.

Preservar o cartão visual já existente.

## 5.1. Ecrã principal

Apresentar:
- Saldo disponível.
- Saldo pendente, quando aplicável.
- Estado da carteira.
- Botão para ocultar saldo.
- Carregar carteira.
- Movimentos recentes.

## 5.2. Carregamentos

Implementar o fluxo:

1. Seleccionar carregar carteira.
2. Introduzir valor.
3. Seleccionar método disponível.
4. Consultar instruções.
5. Confirmar pedido.
6. Encaminhar para o prestador financeiro.
7. Aguardar confirmação.
8. Actualizar saldo após confirmação.

Valores sugeridos:
- 2.000 Kz.
- 5.000 Kz.
- 10.000 Kz.
- 20.000 Kz.

Permitir valores personalizados.

Os métodos de pagamento devem depender das integrações efectivamente disponíveis.

Não apresentar métodos fictícios como activos.

## 5.3. Movimentos

Apresentar:
- Carregamentos.
- Pagamentos de viagens.
- Reembolsos.

Cada movimento deve possuir:
- Referência.
- Valor.
- Data.
- Hora.
- Tipo.
- Estado.

## 5.4. Detalhes

Ao clicar num movimento, apresentar os detalhes da operação.

Estados:

- Pendente.
- Confirmado.
- Recusado.
- Cancelado.
- Reembolsado.

Não apresentar operações pendentes como concluídas.

---

# 6. VIAGENS — PESQUISA DE TRANSPORTES

Esta é uma das áreas mais importantes da ALURA.

A aplicação deve permitir pesquisar transportes disponíveis dentro de Luanda.

## 6.1. Origem e destino

Permitir seleccionar:
- Município.
- Bairro.
- Paragem.
- Terminal.
- Universidade.
- Campus.

Exemplos de localidades:

- Talatona.
- Kilamba.
- Benfica.
- Maianga.
- Ingombota.
- Rangel.
- Viana.
- Cazenga.
- Camama.
- Patriota.
- Morro Bento.
- Samba.

Estas são referências geográficas, não rotas automaticamente disponíveis.

## 6.2. Pesquisa universitária

Adicionar a opção:

"Destino: Minha universidade".

O sistema deve obter a localização da instituição e do campus do perfil.

## 6.3. Resultados

Cada resultado deve apresentar:

- Nome da transportadora.
- Logótipo.
- Origem.
- Destino.
- Hora de partida.
- Hora prevista de chegada.
- Duração.
- Preço.
- Disponibilidade.
- Terminal.
- Condições da viagem.

## 6.4. Filtros

Permitir filtrar por:

- Transportadora.
- Preço.
- Horário.
- Disponibilidade.
- Ponto de partida.

## 6.5. Transportadoras

Preparar integração independente para cada operador.

Exemplos de possíveis parceiros:

- Rosalina Express.
- Outros operadores de transporte urbano e universitário.

Não assumir que existe parceria ou API.

Cada transportadora deve possuir um serviço de integração independente.

Quando não existir API, utilizar dados demonstrativos claramente identificados.

Nunca apresentar viagens simuladas como disponibilidade real.

## 6.6. Restrição geográfica

Impedir pesquisas fora de Luanda.

Mensagem:

"Actualmente, a ALURA disponibiliza apenas rotas dentro de Luanda."

---

# 7. RESERVAS — MINHAS VIAGENS

Criar uma área para gerir as viagens reservadas.

Separadores:

- Próximas.
- Concluídas.
- Canceladas.

## 7.1. Próximas

Apresentar:
- Transportadora.
- Percurso.
- Data.
- Hora.
- Passageiros.
- Valor.
- Estado.

## 7.2. Concluídas

Apresentar as viagens já realizadas.

## 7.3. Canceladas

Apresentar:
- Motivo.
- Data.
- Valor.
- Estado do reembolso.

## 7.4. Detalhes

Ao seleccionar uma reserva, apresentar:

- Código da reserva.
- Transportadora.
- Origem.
- Destino.
- Data.
- Horário.
- Passageiros.
- Preço.
- Pagamento.
- Estado.
- Bilhete.

Permitir cancelar apenas quando as condições do operador autorizarem.

---

# 8. ACTIVIDADES — HISTÓRICO

Criar uma área com o histórico completo das operações.

Separadores:

- Todas.
- Carregamentos.
- Pagamentos.
- Reembolsos.
- Cancelamentos.

Cada actividade apresenta:

- Descrição.
- Valor.
- Data.
- Hora.
- Estado.
- Referência.

Ao seleccionar, apresentar os detalhes completos.

Implementar filtros por período, ordenação cronológica e paginação.

Relacionar os pagamentos com as respectivas reservas.

---

# 9. BILHETES — BILHETES DIGITAIS

Criar uma área exclusiva para os bilhetes.

Separadores:

- Futuros.
- Utilizados.
- Cancelados.
- Expirados.

## 9.1. Cartão digital

Apresentar:

- Marca ALURA.
- Transportadora.
- Passageiro.
- Origem.
- Destino.
- Data.
- Hora.
- Terminal.
- Código da reserva.
- QR Code.

## 9.2. Validação

O QR Code deve estar associado a um identificador único e a uma reserva confirmada.

O sistema de validação deve verificar:

- Pagamento confirmado.
- Bilhete válido.
- Prazo de validade.
- Estado de utilização.
- Estado de cancelamento.

Impedir reutilização.

Após a validação, registar a utilização do bilhete.

Não criar QR Codes decorativos como se fossem bilhetes válidos.

---

# 10. PERFIL — DADOS DO UTILIZADOR

Criar uma área simples.

Apresentar:

- Fotografia ou avatar.
- Nome completo.
- E-mail.
- Telefone.
- Universidade.
- Curso.
- Campus.

Permitir editar os dados autorizados.

Adicionar:

- Alterar palavra-passe.
- Segurança.
- Notificações.
- Privacidade.
- Ajuda.
- Terminar sessão.

Se o utilizador alterar a universidade ou o campus, actualizar a informação utilizada nas pesquisas futuras.

Não modificar reservas antigas.

---

# 11. NOVA FUNCIONALIDADE 1 — ROTAS FAVORITAS

Implementar um sistema de percursos favoritos.

Esta funcionalidade é especialmente importante para estudantes que realizam deslocações recorrentes.

## 11.1. Guardar rota

Depois de pesquisar uma viagem, permitir guardar o percurso como favorito.

Exemplos:

- Casa → Universidade.
- Universidade → Casa.
- Casa → Terminal.
- Terminal → Universidade.

O utilizador poderá atribuir um nome personalizado ao percurso.

## 11.2. Gestão

Criar uma área para:
- Consultar rotas favoritas.
- Editar nome.
- Remover rota.
- Pesquisar novamente.
- Definir rota principal.

## 11.3. Home

Apresentar os percursos mais utilizados.

Ao seleccionar uma rota, preencher automaticamente:
- Origem.
- Destino.

A data e o número de passageiros continuam editáveis.

## 11.4. Personalização

Permitir guardar diferentes percursos.

Não assumir que a localização de casa é a mesma da origem habitual.

---

# 12. NOVA FUNCIONALIDADE 2 — AVISOS E ALERTAS DE TRANSPORTE

Implementar um sistema de comunicação operacional.

O objectivo é manter o passageiro informado sobre alterações que possam afectar as suas viagens.

## 12.1. Tipos de avisos

- Atraso.
- Alteração de horário.
- Alteração de terminal.
- Indisponibilidade.
- Cancelamento.
- Interrupção de serviço.
- Confirmação de viagem.

## 12.2. Notificações

Quando existir uma reserva afectada por uma alteração, notificar o passageiro.

Exemplo:

"Actualização da viagem"

"A transportadora informou que a partida prevista para as 08h00 foi alterada para as 08h30."

## 12.3. Centro de notificações

Criar uma área com:

- Todas.
- Não lidas.
- Avisos de viagens.
- Avisos financeiros.
- Reservas.

Permitir marcar como lida.

## 12.4. Origem dos avisos

Os avisos operacionais devem ser recebidos através dos serviços autorizados das transportadoras ou do painel administrativo.

Não inventar atrasos ou alterações.

Se não existir integração em tempo real, implementar apenas a estrutura e os dados demonstrativos identificados.

---

# 13. NOVA FUNCIONALIDADE 3 — AJUDA E RECLAMAÇÕES

Implementar um centro de suporte dentro da aplicação.

O utilizador deve conseguir resolver problemas sem abandonar a ALURA.

## 13.1. Categorias

Criar categorias:

- Problemas com reservas.
- Problemas com pagamentos.
- Problemas com carregamentos.
- Problemas com bilhetes.
- Problemas com QR Code.
- Problemas com transportadoras.
- Outros assuntos.

## 13.2. Criar reclamação

Permitir:

1. Seleccionar categoria.
2. Seleccionar a operação relacionada, quando existir.
3. Descrever o problema.
4. Anexar imagem ou comprovativo, se necessário.
5. Enviar pedido.

Gerar um número único de atendimento.

## 13.3. Acompanhamento

Cada reclamação deve apresentar:

- Número do pedido.
- Categoria.
- Data.
- Descrição.
- Estado.
- Resposta do suporte.

Estados:

- Aberto.
- Em análise.
- A aguardar utilizador.
- Resolvido.
- Encerrado.

## 13.4. Perguntas frequentes

Criar uma secção com respostas sobre:

- Como carregar a carteira.
- Como pesquisar viagens.
- Como reservar.
- Como pagar.
- Como apresentar o bilhete.
- Como funciona o QR Code.
- Como solicitar cancelamento.
- Como consultar reembolsos.

As respostas devem ser administráveis e actualizáveis.

---

# 14. PASSES UNIVERSITÁRIOS

Preparar a arquitectura para passes de transporte.

Tipos previstos:

- Passe semanal.
- Passe mensal.

Cada passe poderá possuir:

- Instituição.
- Operador.
- Validade.
- Número de viagens.
- Condições de utilização.
- Preço.

A activação dependerá de acordos com as instituições, transportadoras e prestadores financeiros.

Não inventar preços ou condições comerciais.

---

# 15. FLUXO COMPLETO DE UMA VIAGEM

A experiência deve funcionar de forma integrada.

### 1. Pesquisa

O passageiro escolhe:
- Origem.
- Destino.
- Data.
- Passageiros.

### 2. Consulta

A aplicação apresenta as transportadoras e viagens disponíveis.

### 3. Selecção

O passageiro escolhe uma viagem.

### 4. Reserva

Confirma os dados dos passageiros e da viagem.

### 5. Pagamento

O sistema verifica o saldo e encaminha o pagamento.

### 6. Confirmação

A aplicação aguarda a confirmação da operação financeira e da reserva.

### 7. Bilhete

É emitido o bilhete digital com QR Code.

### 8. Embarque

A transportadora valida o QR Code.

### 9. Conclusão

A viagem fica registada como utilizada ou concluída.

### 10. Histórico

A operação fica disponível nas áreas:
- Reservas.
- Actividades.
- Bilhetes.
- Carteira.

---

# 16. MODELOS DE DADOS

Adaptar os modelos existentes.

Estruturas de referência:

### User
- id
- fullName
- email
- phone
- avatar

### AcademicProfile
- id
- userId
- institutionId
- course
- campusId

### Institution
- id
- name
- acronym
- type
- province

### Campus
- id
- institutionId
- name
- address
- latitude
- longitude

### Wallet
- id
- userId
- balance
- currency
- status

### WalletTransaction
- id
- walletId
- type
- amount
- status
- reference
- createdAt

### TransportOperator
- id
- name
- logo
- status

### Location
- id
- name
- municipality
- province
- latitude
- longitude
- type

### Route
- id
- originId
- destinationId
- operatorId
- status

### Trip
- id
- routeId
- departureTime
- arrivalTime
- price
- availability
- status

### Reservation
- id
- userId
- tripId
- passengerDetails
- totalAmount
- paymentId
- status

### Ticket
- id
- reservationId
- uniqueCode
- qrToken
- status
- issuedAt
- expiresAt

### FavoriteRoute
- id
- userId
- originId
- destinationId
- customName
- isDefault

### ServiceAlert
- id
- operatorId
- tripId
- type
- title
- message
- createdAt

### SupportTicket
- id
- userId
- category
- description
- status
- reference
- createdAt

### Notification
- id
- userId
- type
- title
- message
- readAt
- createdAt

Estes modelos são referências funcionais.

Adaptar à base de dados e à arquitectura actual.

Não criar estruturas duplicadas.

---

# 17. SEGURANÇA E CONSISTÊNCIA FINANCEIRA

Implementar:

- Autenticação segura.
- Gestão de sessões.
- Validação de dados.
- Protecção de credenciais.
- Comunicação segura.
- Controlo de acessos.
- Referências únicas.
- Idempotência nas operações financeiras.
- Registo de eventos importantes.

Prevenir:

- Pagamentos duplicados.
- Reservas duplicadas.
- Emissão duplicada de bilhetes.
- Utilização repetida de QR Codes.
- Actualizações incorrectas de saldo.

O saldo só pode ser actualizado mediante confirmação do serviço financeiro.

Uma reserva não deve ser considerada confirmada apenas porque o utilizador clicou no botão de pagamento.

---

# 18. DESIGN E EXPERIÊNCIA DO UTILIZADOR

ESTA REGRA É OBRIGATÓRIA.

A aplicação já possui identidade visual e interfaces desenvolvidas.

Não quero um redesign.

Preservar:
- Layout actual.
- Cores.
- Tipografia.
- Espaçamentos.
- Cartão da carteira.
- Componentes existentes.
- Navegação.
- Animações já implementadas.

As novas funcionalidades devem integrar-se naturalmente no design actual.

Não criar interfaces visualmente desconectadas.

Utilizar:
- Transições suaves.
- Animações discretas.
- Feedback de interacção.
- Indicadores de carregamento.
- Estados vazios.
- Mensagens de erro.
- Confirmações de operações.

Todos os textos devem estar em português.

Utilizar Kz para valores monetários.

Não utilizar emojis como substitutos de ícones profissionais.

---

# 19. IMPLEMENTAÇÃO TÉCNICA

Respeitar as tecnologias instaladas.

React Native.
Expo SDK 58.
TypeScript, caso já esteja configurado.

Separar adequadamente:

- Interface.
- Lógica de negócio.
- Serviços.
- Estado.
- Modelos.
- Integrações externas.

Evitar componentes excessivamente grandes.

Não instalar bibliotecas desnecessárias.

Não alterar versões de dependências sem necessidade.

Não modificar a configuração do Expo se não for necessário.

---

# 20. ESTRATÉGIA DE IMPLEMENTAÇÃO

Executar por fases.

### FASE 1 — ANÁLISE
Inspeccionar o projecto e identificar a arquitectura existente.

### FASE 2 — AUTENTICAÇÃO E PERFIL
Implementar os dados académicos e a lista de instituições.

### FASE 3 — HOME E CARTEIRA
Integrar saldo, carregamentos e movimentos.

### FASE 4 — MOBILIDADE
Implementar pesquisa de rotas, transportadoras, horários e disponibilidade.

### FASE 5 — ROTAS FAVORITAS
Implementar percursos guardados e pesquisa rápida.

### FASE 6 — RESERVAS E PAGAMENTOS
Implementar o fluxo de reserva e pagamento.

### FASE 7 — BILHETES
Implementar bilhetes digitais e validação de QR Code.

### FASE 8 — ACTIVIDADES E ALERTAS
Implementar histórico e avisos operacionais.

### FASE 9 — SUPORTE
Implementar reclamações e acompanhamento.

### FASE 10 — FINALIZAÇÃO
Testes, correcções e validação geral.

---

# 21. REGRAS OBRIGATÓRIAS

1. Não reconstruir a aplicação.
2. Não apagar funcionalidades existentes.
3. Não alterar o design sem necessidade.
4. Não duplicar componentes.
5. Não inventar APIs.
6. Não inventar parcerias.
7. Não inventar horários.
8. Não inventar disponibilidade.
9. Não apresentar dados simulados como reais.
10. Não emitir bilhetes sem confirmação.
11. Não actualizar saldo sem confirmação financeira.
12. Não permitir rotas fora de Luanda.
13. Não limitar os cursos a uma lista fixa.
14. Não apresentar instituições de outras províncias.
15. Não quebrar o sistema de autenticação.
16. Não introduzir dependências incompatíveis com Expo SDK 58.
17. Preservar os dados dos utilizadores existentes.

Quando uma integração externa ainda não existir, preparar a interface, os serviços, os contratos e os estados necessários.

Identificar claramente o que ainda depende de parceiros externos.

---

# 22. CRITÉRIOS DE ACEITAÇÃO

A implementação deverá permitir:

- Criar conta com informações académicas.
- Seleccionar universidade.
- Introduzir curso.
- Seleccionar campus.
- Consultar saldo.
- Iniciar carregamentos.
- Consultar movimentos.
- Pesquisar viagens dentro de Luanda.
- Pesquisar viagens para a própria universidade.
- Consultar transportadoras.
- Guardar rotas favoritas.
- Reservar viagens.
- Efectuar pagamentos.
- Receber bilhetes digitais.
- Consultar QR Codes.
- Consultar actividades.
- Receber avisos.
- Criar reclamações.
- Consultar o perfil.
- Navegar correctamente entre todas as áreas.

Todos os fluxos devem possuir estados de carregamento, erro, sucesso e ausência de dados.

---

# 23. RESULTADO FINAL ESPERADO

A ALURA deve funcionar como uma plataforma integrada de mobilidade universitária e pagamentos de transporte em Luanda.

O passageiro deve conseguir:

1. Criar uma conta.
2. Registar a sua universidade e curso.
3. Consultar o saldo.
4. Pesquisar uma rota.
5. Encontrar transportadoras disponíveis.
6. Guardar percursos frequentes.
7. Reservar uma viagem.
8. Pagar através da carteira.
9. Receber um bilhete digital.
10. Apresentar o QR Code no embarque.
11. Consultar o histórico.
12. Receber avisos sobre viagens.
13. Comunicar problemas através do suporte.

A aplicação deve transmitir confiança, simplicidade e profissionalismo.

**Não te limites a criar telas. Implementa funcionalidades, lógica de negócio, estados, serviços e relações entre os módulos.**

Antes de terminar, verifica se todas as funcionalidades estão integradas e se as funcionalidades antigas continuam a funcionar.

## RELATÓRIO FINAL

No final, apresenta:

- Funcionalidades implementadas.
- Ficheiros criados.
- Ficheiros modificados.
- Componentes reutilizados.
- Serviços criados.
- Integrações reais disponíveis.
- Integrações ainda pendentes.
- Funcionalidades demonstrativas.
- Testes realizados.
- Erros encontrados.
- Próximos passos necessários.

O objectivo é evoluir a aplicação ALURA existente para um produto funcional, organizado e preparado para futuras integrações com universidades, transportadoras e prestadores financeiros.