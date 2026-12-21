# Contrato REST proposto

Base: `VITE_API_BASE_URL`, versionada como `/api/v1`. Todas as rotas administrativas exigem `Authorization: Bearer <accessToken>` e autorização no servidor. Listagens aceitam `page`, `pageSize`, `sort`, `q`, filtros por estado e período; devolvem `{ items, page, pageSize, total }`. Erros usam `{ code, message, fields? }`.

## Sessão e autorização

- `POST /auth/admin/login` `{ email, password }` → `{ accessToken, refreshToken, expiresIn, user: { id, fullName, role, permissions } }`. Contas sem role administrativa recebem `403 ADMIN_ACCESS_REQUIRED`.
- `POST /auth/refresh` `{ refreshToken }` → tokens rotacionados.
- `POST /auth/logout` `{ refreshToken }` → invalida sessão.
- `POST /auth/mfa/verify` `{ challengeId, code }` → sessão para perfis com MFA obrigatório.

## Recursos

- `GET, POST /users`; `GET, PATCH /users/{id}`; `POST /users/{id}/status` — dados pessoais minimizados, perfil académico, carteira, reservas, bilhetes, suporte e actividade. Redefinição de acesso através de fluxo seguro, nunca devolução de palavra-passe.
- `GET, POST /institutions`; `GET, PATCH, DELETE /institutions/{id}`; mesmas operações em `/institutions/{id}/campuses`; `/courses` suporta catálogo flexível. Província validada como `Luanda` no servidor.
- `GET /wallets`; `GET /transactions`; `GET /topups`; `POST /refunds`; `POST /refunds/{id}/approve`; `POST /refunds/{id}/reject`; `POST /wallet-adjustments` exige `reason`, permissão financeira específica e dupla confirmação. Não existe edição directa de saldo.
- `GET, POST /operators`; `/locations`; `/routes`; `/trips` e respectivos `GET, PATCH, DELETE /{id}` conforme permissão. Locais e instituições fora de Luanda são rejeitados.
- `GET /reservations`; `GET /reservations/{id}`; `POST /reservations/{id}/cancel`; `GET /tickets`; `GET /tickets/{id}/validation-logs`. Emissão só ocorre depois da confirmação financeira e da reserva pelo operador; operações críticas recebem `Idempotency-Key`.
- `GET, POST /alerts`; `PATCH /alerts/{id}`; `POST /alerts/{id}/publish` inclui entidade afectada e contexto; entrega de notificações consultável em `/notifications/deliveries`.
- `GET, POST /support/tickets`; `PATCH /support/tickets/{id}` para atribuir/avançar estado; `POST /support/tickets/{id}/replies` mantém histórico; CRUD de `/faq/categories` e `/faq/articles`.
- `GET /reports/{financial|reservations|tickets|users|support|operators}`; `GET /audit-logs`; `GET /compliance/metrics`. Exportações requerem permissão `export` e ficam auditadas.

## Permissões RBAC

As permissões são concedidas por recurso e acção (`view`, `create`, `update`, `delete`, `export`, `approve`). O servidor devolve a lista efectiva no login.

| Role | Acesso base | Acções especiais |
|---|---|---|
| `super_admin` | Todos os módulos | Gestão RBAC, aprovações e auditoria global |
| `admin` | Utilizadores, instituições, operações, reservas, alertas e suporte | Criar/editar; sem ajuste financeiro privilegiado |
| `finance` | Carteiras, transacções, carregamentos e relatórios financeiros | Aprovar reembolso/ajuste apenas com permissão explícita e dupla confirmação |
| `support` | Utilizadores com dados minimizados, suporte, FAQ e reservas relacionadas | Responder, atribuir e resolver tickets |
| `operator_manager` | Operadores, locais, rotas, viagens, alertas e reservas operacionais | Criar/actualizar recursos atribuídos |

## Regras de domínio a validar no servidor

Luanda-only para instituições, campus, locais, rotas e viagens; carteira exclusiva para transporte; saldo alterado apenas por movimento confirmado; cada operação financeira com referência e idempotência; reserva confirmada apenas após confirmação financeira e do operador; bilhete emitido apenas para reserva confirmada; QR único e anti-reuso; reembolso ligado a pagamento/reserva elegível; toda acção crítica gera auditoria com actor, instante, acção, entidade, antes/depois, motivo e origem quando disponível. Dados de demonstração nunca devem ser misturados com dados de produção.
