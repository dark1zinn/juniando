# Juniando — o que falta

Atualizado em 27/12/2026.

## Contexto

Comunidade para devs em começo de carreira. Stack: Next.js no front e Express.js na API. As telas vieram de exports do Figma e foram recriadas no Paper (arquivo "Juniando"). Cores e medidas são aproximadas, estimadas a partir de PNGs.

## Decisões já tomadas

- O feed pode ser lido sem login.
- O login aceita usuário, e-mail ou telefone. O cadastro pede o telefone.
- Há um único link "Voltar" nas telas de autenticação.
- Logo: [juniando-logo.svg](../frontend/public/juniando-logo.svg).
- Botões principais em `#4251E8` (azul da logo), com texto branco.
- O chat ("Trocar ideia") fica para depois.
- O produto terá versão mobile.

## Telas no Paper

| Tela | Desktop | Mobile |
| --- | --- | --- |
| 01 Cadastro | feita | feita, com ajustes |
| 02 Login | feita | feita, com ajustes |
| 03 Feed | feita | feita, com ajustes |
| 03b Feed (visitante) | criada, sem conferência visual | falta |
| 04 Discussão | feita | feita, com ajustes |
| 05 Nova publicação | feita | falta (quadro só com a barra de status) |
| 06 Perfil | feita | falta (quadro só com a barra de status) |

## Ajustes pendentes no Paper

- [ ] Cadastro mobile: mover o cabeçalho do fim para o topo da tela.
- [ ] Cadastro desktop e mobile: remover o recuo de 48 px nos campos Nome e Senha.
- [ ] Login mobile: empilhar "Primeira vez por aqui?" e "Crie sua conta em 30 segundos".
- [ ] Feed mobile: dar folga lateral à barra de navegação.
- [ ] Discussão mobile: alinhar à esquerda o texto de "API Route Handlers".
- [ ] Telas 03 a 06 desktop: conferir as cores novas.
- [ ] Ícones: completar os que foram simplificados ou omitidos, inclusive o logo do Google.
- [ ] Apagar o quadro "Login — Desktop", um rascunho que não veio do Figma.

## Perguntas em aberto

- [x] Telefone obrigatório no cadastro. Verificação por SMS fica para depois.
- [ ] Quem se cadastra com GitHub ou Google precisa informar telefone e nome de usuário depois?
- [ ] O que um visitante pode fazer além de ler? O que acontece ao tentar curtir, responder ou seguir?
- [ ] A barra inferior do mobile (Feed, Discussões, Escrever, Carreira, Perfil) está aprovada? É uma proposta, não veio do Figma.
- [x] Issues no GitHub, em ilucaslima/juniando.

## Telas não desenhadas

Definir se entram na primeira versão:

- [ ] Recuperação de senha (entra; falta desenhar)
- [ ] Notificações
- [ ] Resultados de busca
- [ ] Edição de perfil
- [ ] Estados de erro, carregamento e lista vazia

## Issues

Base e autenticação publicadas no GitHub. Banco: PostgreSQL com Prisma.

Épicos que faltam detalhar:

1. Publicações e feed
2. Discussão e respostas
3. Perfil e seguidores
4. Comunidade: destaques, mentores e selos
