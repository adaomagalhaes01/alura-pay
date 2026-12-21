# ALURA Pay · Painel administrativo web

Aplicação independente do protótipo Expo, criada com React, Vite, React Router, Tailwind CSS, Axios, Recharts e Lucide. A interface segue a referência `dashboard.jpeg` (sidebar clara, cartões KPI, gráficos e actividade recente) e `login-web.jpeg` (login dividido com ilustração); a ilustração foi redesenhada como uma rota de transporte universitário em Luanda.

## Executar

```sh
cd admin-web
npm install
npm run dev
```

Por omissão, o painel funciona em modo local de demonstração. Credenciais DEMO: `admin.demo@alura.ao` / `AluraDemo2026!`. Este acesso local só é aceite sem `VITE_API_BASE_URL`; os dados visíveis estão identificados como DEMO e não representam produção.

Para ligar a API, copia `.env.example` para `.env.local`, define `VITE_API_BASE_URL` e implementa os endpoints descritos em [API.md](./API.md). A autenticação real espera tokens curtos de acesso e refresh, mais role administrativa. O backend deve impor autorização RBAC em todos os endpoints; a protecção do router frontend é apenas uma camada de UX e não substitui o backend. Logout limpa a sessão do browser.

## Incluído nesta entrega

- Login administrativo, protecção das rotas `/admin`, navegação responsiva e dashboard com métricas, actividade, atenção operacional e gráficos.
- Ecrãs de listagem adaptáveis para utilizadores, instituições, financeiro, operações, reservas/bilhetes, alertas, suporte e auditoria; paginação, pesquisa e estados DEMO.
- Cliente HTTP Axios configurável por ambiente e renovação de token em respostas 401.
- Contrato REST inicial para módulos e mapa RBAC em [API.md](./API.md).

## Dependências de backend real

Os registos, gráficos, operações CRUD, MFA, notificações, exportações e auditoria precisam dos endpoints e autorizações de backend. Nenhuma integração de operador, disponibilidade, horário ou preço real é presumida. A API deve confirmar pagamento e reserva antes de emitir bilhetes, impedir reuso de QR e guardar auditoria de todas as acções críticas.
