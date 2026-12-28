# Estratégia de sessão

**Decisão:** sessão guardada no servidor (PostgreSQL), identificada por um cookie `HttpOnly`. Não usamos JWT.

## Por quê

- Logout e troca de senha encerram a sessão na hora: basta apagar o registro.
- O JavaScript da página não lê o cookie, o que dificulta o roubo da sessão em caso de XSS.
- É mais simples que um par de tokens com renovação, e o PostgreSQL já faz parte do projeto.

O custo é uma consulta ao banco em cada requisição autenticada, aceitável para o tamanho do projeto.

## Como funciona

1. No login, a API gera um token aleatório (32 bytes) e guarda **apenas o hash** (SHA-256) na tabela `sessions`.
2. A API envia o token no cookie `session_id`.
3. A cada requisição, a API calcula o hash, busca a sessão e confere a validade.
4. No logout, a API apaga a sessão e limpa o cookie. Na troca de senha, apaga todas as sessões da pessoa.

Campos de `sessions`: `id`, `user_id`, `token_hash` (único), `created_at`, `expires_at`.

## Cookie

| Atributo | Valor |
| --- | --- |
| `HttpOnly` | sempre |
| `Secure` | em produção |
| `SameSite` | `Lax` |
| `Path` | `/` |

| "Lembrar de mim" | Validade no banco | Cookie |
| --- | --- | --- |
| desmarcado | 24 horas | sem `Max-Age` (cookie de sessão do navegador) |
| marcado | 30 dias | `Max-Age` de 30 dias |

## Front e API no mesmo endereço

O navegador chama sempre o endereço do front, em `/api/...`, e o Next.js repassa para a API Express com `rewrites`. Assim o cookie é do próprio site, mesmo com front e API hospedados em lugares diferentes, e não é preciso configurar CORS.

- A URL da API passa a ser usada só no servidor do Next.js. Quem implementar o repasse deve trocar `NEXT_PUBLIC_API_URL` por `API_URL` no `.env.example`.
- Em páginas renderizadas no servidor, o Next.js precisa repassar o cookie recebido nas chamadas à API.

## Proteção contra CSRF

Além do `SameSite=Lax`, a API recusa requisições `POST`, `PUT`, `PATCH` e `DELETE` cujo cabeçalho `Origin` não seja o endereço do front. Rotas `GET` não alteram dados.

## Atenção na #8

O limite de tentativas de login por IP precisa considerar que a API recebe as requisições por meio do Next.js (`X-Forwarded-For` e `trust proxy` no Express, confiando só nos repasses conhecidos).
