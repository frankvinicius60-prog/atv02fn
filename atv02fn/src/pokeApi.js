const BASE_URL = 'https://pokeapi.co/api/v2/pokemon'

/**
 * Erro lançado quando a API responde com status HTTP fora da faixa 2xx.
 * Guardamos o status para diferenciar "não encontrado" (404) de falhas reais.
 */
export class HttpError extends Error {
  constructor(status) {
    super(`Erro HTTP ${status}`)
    this.name = 'HttpError'
    this.status = status
  }
}

/** Remove espaços e coloca em minúsculas (a PokeAPI só aceita minúsculas). */
export function normalizarBusca(texto) {
  return texto.trim().toLowerCase()
}

/**
 * Parte 1 – função assíncrona com async/await.
 * fetch NÃO rejeita em 404/500, então checamos resposta.ok manualmente.
 */
export async function buscarPokemon(nomeOuId, { signal } = {}) {
  const resposta = await fetch(`${BASE_URL}/${encodeURIComponent(nomeOuId)}`, { signal })

  if (!resposta.ok) {
    throw new HttpError(resposta.status)
  }

  const dados = await resposta.json()

  return {
    id: dados.id,
    nome: dados.name,
    imagem:
      dados.sprites?.other?.['official-artwork']?.front_default ??
      dados.sprites?.front_default ??
      null,
    tipos: dados.types.map((t) => t.type.name),
    altura: dados.height / 10, // decímetros -> metros
    peso: dados.weight / 10, // hectogramas -> kg
    habilidades: dados.abilities.map((a) => a.ability.name),
  }
}
