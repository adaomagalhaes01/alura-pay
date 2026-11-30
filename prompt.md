# PROJECTO: ALURA Pay — AUTENTICAÇÃO MOBILE

Actua como um Senior Mobile Developer e UI/UX Designer especializado em React Native e Expo.

Quero desenvolver exclusivamente o módulo de autenticação da aplicação ALURA Pay.

## 1. TECNOLOGIAS

Utiliza:

- React Native.
- Expo SDK 58.
- TypeScript.
- Expo Router para navegação.
- React Native StyleSheet para estilização.
- React Native Reanimated para animações, quando compatível com a versão do Expo.
- Expo Linear Gradient para gradientes.
- Lucide React Native para ícones.

Utiliza versões das bibliotecas compatíveis com o Expo SDK 58.

Não utilizes NativeWind nem Tailwind CSS. Toda a estilização deve ser feita com StyleSheet, mantendo uma arquitectura organizada e reutilizável.

Antes de começar, analisa a estrutura existente do projecto. Não apagues funcionalidades, configurações ou componentes que já estejam implementados.

## 2. IDENTIDADE VISUAL

Nome da aplicação: ALURA Pay.

Conceito: carteira digital especializada em pagamentos de transporte.

A interface deve transmitir:
- Confiança.
- Segurança.
- Modernidade.
- Simplicidade.
- Tecnologia financeira.

### Paleta de cores

Utiliza os seguintes códigos hexadecimais:

- Primary: #7656D6
- Primary Light: #A58BEF
- Primary Dark: #6040BD
- Secondary: #5B9BEE
- Secondary Light: #EAF2FF
- Background: #F8F7FC
- Surface: #FFFFFF
- Text Primary: #252238
- Text Secondary: #9693A5
- Border: #EAE7F1
- Success: #32B77A
- Error: #E66B78

O roxo deve ser a cor dominante.

O azul deve aparecer como cor complementar em pequenos detalhes, gradientes, ícones e elementos visuais.

Evita cores demasiado saturadas.

## 3. SPLASH SCREEN

Desenvolve um Splash Screen elegante e animado.

Elementos:

- Logo da ALURA Pay centralizada.
- Nome ALURA Pay abaixo da logo.
- Fundo com uma combinação subtil de roxo e branco.
- Pequenos elementos gráficos que transmitam tecnologia financeira.

Animação:

1. A logo aparece com efeito Fade In.
2. Faz uma pequena animação de Scale.
3. O nome ALURA Pay aparece suavemente abaixo da logo.
4. Apresenta uma transição elegante para a tela de Login.

A animação deve ser fluida, sem demorar demasiado.

Se ainda não existir uma logo, cria uma identidade visual temporária utilizando formas geométricas e elementos relacionados com pagamentos digitais.

Mantém a logo num componente reutilizável.

## 4. TELA DE LOGIN

Cria uma tela de login inspirada na imagem de referência enviada.

Layout:

- Logo pequena na parte superior.
- Título: "Bem-vindo de volta!"
- Subtítulo: "Entre na sua conta para continuar."
- Campo de e-mail ou número de telefone.
- Campo de palavra-passe.
- Ícone para mostrar e ocultar a palavra-passe.
- Link "Esqueceu-se da palavra-passe?"
- Botão principal "Entrar".
- Separador visual "Ou continue com".
- Opções de autenticação social, apenas se forem implementadas correctamente.
- Texto inferior: "Ainda não tem uma conta? Criar conta".

Design:

- Campos com fundo ligeiramente acinzentado.
- Bordas arredondadas.
- Ícones discretos.
- Botão roxo com cantos arredondados.
- Pequenos detalhes azuis.
- Espaçamento confortável.
- Layout adaptável a diferentes tamanhos de ecrã.

### ANIMAÇÃO AO CLICAR EM CRIAR CONTA

Esta funcionalidade é muito importante.

Quando o utilizador clicar em "Criar conta", não quero uma navegação brusca para outra tela.

Desenvolve uma transição animada:

1. A tela actual começa a deslocar-se suavemente.
2. Os elementos do formulário desaparecem com Fade Out.
3. A tela de criação de conta entra com Fade In e movimento horizontal.
4. O movimento deve parecer uma transição contínua entre as duas telas.
5. Evita piscadelas, ecrãs brancos ou carregamentos desnecessários.

A animação deve transmitir a sensação de que o utilizador está a avançar dentro da mesma experiência.

## 5. TELA DE CRIAÇÃO DE CONTA

Título: "Criar conta"

Subtítulo: "Preencha os seus dados para começar a utilizar a ALURA Pay."

Campos:

- Nome completo.
- E-mail.
- Número de telefone.
- Palavra-passe.
- Confirmar palavra-passe.

Outros elementos:

- Checkbox para aceitar os Termos e Condições.
- Link para consultar a Política de Privacidade.
- Botão principal "Criar conta".
- Texto inferior: "Já tem uma conta? Entrar".

Validações:

- Nome obrigatório.
- E-mail válido.
- Número de telefone válido.
- Palavra-passe com requisitos mínimos de segurança.
- Confirmação da palavra-passe.
- Aceitação dos termos obrigatória.

Quando o utilizador clicar em "Criar conta":

1. Validar os campos.
2. Apresentar mensagens de erro junto dos campos inválidos.
3. Se estiver tudo correcto, avançar para a verificação do código OTP.

## 6. TELA DE VERIFICAÇÃO OTP

Título: "Verificar código"

Subtítulo:

"Enviámos um código de verificação para o seu endereço de e-mail."

Apresentar o endereço parcialmente ocultado.

Exemplo:
ad***@gmail.com

Elementos:

- Quatro ou seis campos individuais para introdução do código.
- Avanço automático entre campos.
- Suporte para colar o código completo.
- Botão "Verificar".
- Temporizador para reenviar código.
- Link "Não recebeu o código? Reenviar".

Comportamento:

- O botão de verificação deve apresentar estado de carregamento.
- Mostrar feedback visual para código inválido.
- Mostrar feedback de sucesso para código correcto.
- Impedir o reenvio antes do fim do temporizador.

Depois da verificação bem-sucedida, avançar para a definição da palavra-passe, caso ainda não tenha sido criada.

## 7. TELA DE DEFINIR PALAVRA-PASSE

Título: "Defina a sua palavra-passe"

Subtítulo:

"Crie uma palavra-passe segura para proteger a sua conta."

Campos:

- Nova palavra-passe.
- Confirmar palavra-passe.

Apresentar indicadores visuais dos requisitos:

- Pelo menos 8 caracteres.
- Uma letra maiúscula.
- Uma letra minúscula.
- Um número.

Adicionar:

- Ícone para mostrar/ocultar palavra-passe.
- Indicador de segurança da palavra-passe.
- Validação em tempo real.
- Botão "Guardar palavra-passe".

Depois de guardar correctamente, avançar para uma tela de sucesso.

## 8. TELA DE SUCESSO

Desenvolve uma tela simples e elegante.

Elementos:

- Ícone animado de sucesso.
- Título: "Conta criada com sucesso!"
- Subtítulo: "A sua conta ALURA Pay está pronta."
- Botão "Começar".

Utiliza uma animação subtil de confirmação.

## 9. RECUPERAÇÃO DE PALAVRA-PASSE

Implementa também o fluxo de recuperação:

Tela 1:
- Título: "Recuperar palavra-passe".
- Campo de e-mail.
- Botão "Enviar código".

Tela 2:
- Verificação OTP.

Tela 3:
- Definir nova palavra-passe.
- Confirmar nova palavra-passe.

Tela 4:
- Confirmação de alteração bem-sucedida.
- Botão para regressar ao Login.

## 10. ANIMAÇÕES E EXPERIÊNCIA

Quero uma experiência visual de qualidade.

Implementa:

- Transições suaves entre telas.
- Fade In e Fade Out.
- Slide horizontal entre Login e Criar Conta.
- Pequenas animações nos botões.
- Feedback visual nos campos.
- Animação de carregamento.
- Animação de sucesso.
- Transições suaves entre as etapas do OTP.

As animações não devem prejudicar o desempenho.

Respeita a opção de redução de movimento do sistema sempre que possível.

## 11. ARQUITECTURA DO PROJECTO

Organiza o código de forma modular.

Sugestão:

src/
  components/
    AppButton.tsx
    AppInput.tsx
    PasswordInput.tsx
    OTPInput.tsx
    AuthHeader.tsx
    SocialAuthButtons.tsx

  features/
    auth/
      screens/
        SplashScreen.tsx
        LoginScreen.tsx
        RegisterScreen.tsx
        VerifyOTPScreen.tsx
        SetPasswordScreen.tsx
        SuccessScreen.tsx
        ForgotPasswordScreen.tsx

      components/
      hooks/
      services/
      types/

  theme/
    colors.ts
    typography.ts
    spacing.ts
    radius.ts

  navigation/
  assets/
    images/
    icons/

Adapta esta estrutura à organização existente, se já houver uma arquitectura definida.

Evita duplicação de código.

Os componentes devem ser reutilizáveis.

## 12. BACKEND E AUTENTICAÇÃO

Nesta primeira fase, o objectivo é desenvolver as interfaces e os fluxos de navegação.

Não inventes uma integração financeira nem simules pagamentos.

Se ainda não existir backend de autenticação:

- Cria serviços separados para autenticação.
- Utiliza dados simulados apenas para testar os fluxos.
- Mantém a arquitectura preparada para futura integração com uma API.
- Não apresentes códigos OTP fixos como se fossem mecanismos reais de segurança.
- Não guardes palavras-passe em texto simples.

Deixa bem separadas as responsabilidades da interface, navegação e serviços.

## 13. REGRAS IMPORTANTES

1. Todo o conteúdo visível deve estar em português.
2. Utiliza português de Angola, evitando textos em inglês na interface.
3. Não utilizes emojis.
4. Não desenvolvas ainda o dashboard nem a área principal da carteira.
5. Não desenvolvas funcionalidades de transporte nesta fase.
6. Não alteres a identidade visual durante a implementação.
7. Não deixes botões sem comportamento.
8. Não utilizes componentes visuais genéricos com aparência de template.
9. Mantém consistência entre todas as telas.
10. Garante compatibilidade com Android e iOS.

## 14. RESULTADO ESPERADO

Quero um módulo de autenticação completo, moderno e profissional.

O resultado deve aproximar-se da qualidade visual da referência enviada, mas com identidade própria da ALURA Pay.

Prioriza a experiência mobile, a organização do código, a consistência visual e a fluidez das animações.

Antes de finalizar:

- Verifica todos os fluxos de navegação.
- Testa as validações dos formulários.
- Verifica a transição entre Login e Criar Conta.
- Verifica a introdução e validação do OTP.
- Verifica a recuperação da palavra-passe.
- Confirma que não existem erros de TypeScript.
- Confirma que a aplicação inicia correctamente no Expo.

Não te limites a criar imagens ou protótipos estáticos. Implementa as telas reais em React Native.