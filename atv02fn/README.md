# Buscador de Pokémon (atv02fn)

Esse é o meu projeto da atividade 02. É um app em React que usa a PokeAPI pra buscar Pokémon pelo nome ou número. Usei Tailwind pra estilizar e fiz os estados de loading, erro e sucesso.

## Como rodar

```bash
npm install
npm run dev
```

Pra rodar os testes: `npm test`

## O que eu fiz

**Parte 1:** criei a função `buscarPokemon` com `async/await` (está em `src/pokeApi.js`) e chamei ela dentro de um `useEffect` pra já carregar o Pikachu quando abre a página. Também coloquei uma validação pra não deixar buscar com o campo vazio, e o texto vira minúsculo e sem espaços antes de buscar.

**Parte 2:** fiz o formulário de busca com `useState`. Tem os 3 estados: Loading (aparece um spinner), Error (mostra uma mensagem e um botão de tentar de novo) e Success (mostra os dados num card do Tailwind). A busca pelo botão eu chamei direto na função do submit, e não no `useEffect`, como a dica falou.

**Parte 3:** se a API devolve 404 (Pokémon que não existe), aparece uma tela dizendo que não encontrou, com um botão **Limpar** que zera o campo e volta pro Pikachu.

## Parte 4 – Reflexão

**Por que o `useEffect` é o lugar ideal pra chamar API?**

Pelo que entendi, chamar uma API é um efeito colateral, ou seja, algo que acontece fora do React. Se eu chamasse direto no corpo do componente, ia rodar toda vez que o componente renderiza. Como a resposta da API usa `setState`, isso faz renderizar de novo, e aí chama a API de novo, e fica num loop infinito. Com o `useEffect` e o array de dependências vazio (`[]`), a chamada acontece só uma vez, quando o componente aparece na tela. Também dá pra usar o `return` do effect pra cancelar a requisição se o componente sumir (eu usei o `AbortController` pra isso). Já quando a busca vem de um clique, é melhor chamar no próprio handler do evento.

**Como o `try/catch` e o `response.ok` ajudam com erros de rede e HTTP?**

Aprendi que são dois tipos de erro diferentes. O `fetch` só dá erro de verdade (rejeita a Promise) quando falha a conexão, tipo sem internet. Aí cai no `catch`. Mas se o servidor responde 404 ou 500, o `fetch` não considera erro, ele só devolve a resposta com `response.ok` falso. Então eu preciso checar `if (!resposta.ok) throw ...` pra transformar isso em erro também e cair no `catch`. Assim eu trato tudo num lugar só e consigo separar pelo status: 404 mostra a tela de "não encontrado" e o resto mostra a tela de erro. Se eu não fizesse isso, o app ia tentar usar dados que não existem e quebrar, ou ficar carregando pra sempre sem avisar o usuário.

## Arquivos

- `src/App.jsx`: estados, `useEffect` e o formulário
- `src/pokeApi.js`: função que faz o fetch
- `src/components/`: Loading, ErrorMessage, NotFound e PokemonCard
- `src/App.test.jsx`: testes que eu fiz pra conferir tudo
