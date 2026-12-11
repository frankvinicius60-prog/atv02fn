import { useEffect, useState } from 'react'
import { buscarPokemon, normalizarBusca, HttpError } from './pokeApi'
import PokemonCard from './components/PokemonCard'
import Loading from './components/Loading'
import ErrorMessage from './components/ErrorMessage'
import NotFound from './components/NotFound'

const POKEMON_INICIAL = 'pikachu'

export default function App() {
  const [termo, setTermo] = useState('')
  const [pokemon, setPokemon] = useState(null)
  // 'loading' | 'error' | 'success' | 'notFound'
  const [status, setStatus] = useState('loading')
  const [mensagemErro, setMensagemErro] = useState('')
  const [validacao, setValidacao] = useState('')

  // Chama a API e atualiza os estados (success / notFound / error) conforme o resultado.
  async function resolverBusca(nomeOuId, signal) {
    try {
      const dados = await buscarPokemon(nomeOuId, { signal })
      setPokemon(dados)
      setStatus('success')
    } catch (erro) {
      if (erro.name === 'AbortError') return
      setPokemon(null)
      if (erro instanceof HttpError && erro.status === 404) {
        setStatus('notFound')
      } else {
        setMensagemErro(
          erro instanceof HttpError
            ? `O servidor respondeu com erro (${erro.status}). Tente novamente em instantes.`
            : 'Não foi possível conectar à API. Verifique sua internet e tente novamente.',
        )
        setStatus('error')
      }
    }
  }

  // Mostra o estado Loading e depois resolve a busca (usado pelos eventos do usuário).
  function carregar(nomeOuId, signal) {
    setStatus('loading')
    return resolverBusca(nomeOuId, signal)
  }

  // Parte 1: a função assíncrona é chamada dentro do useEffect (carga inicial).
  useEffect(() => {
    const controller = new AbortController()
    // O estado inicial já é 'loading', então só resolvemos a busca.
    resolverBusca(POKEMON_INICIAL, controller.signal)
    return () => controller.abort()
  }, [])

  // Parte 2: busca disparada pelo formulário -> chamada no handler, não no useEffect.
  function handleSubmit(evento) {
    evento.preventDefault()
    const busca = normalizarBusca(termo)

    if (!busca) {
      setValidacao('Digite o nome ou o número de um Pokémon.')
      return
    }
    setValidacao('')
    carregar(busca)
  }

  // Parte 3: botão "Limpar" reseta a busca e volta ao Pokémon inicial.
  function handleLimpar() {
    setTermo('')
    setValidacao('')
    carregar(POKEMON_INICIAL)
  }

  return (
    <div className="min-h-screen bg-mist text-ink font-sans">
      <main className="mx-auto max-w-xl px-5 py-10">
        <header className="mb-8">
          <h1 className="font-display text-4xl font-bold tracking-tight">Buscador de Pokémon</h1>
          <p className="mt-2 text-ink/70">Consulta em tempo real na PokeAPI.</p>
        </header>

        <form onSubmit={handleSubmit} className="mb-2 flex gap-2" noValidate>
          <label htmlFor="busca" className="sr-only">
            Nome ou número do Pokémon
          </label>
          <input
            id="busca"
            type="text"
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            placeholder="Ex.: charizard ou 25"
            aria-invalid={Boolean(validacao)}
            className="min-w-0 flex-1 rounded-lg border-2 border-ink/20 bg-white px-4 py-3 outline-none focus:border-ink focus-visible:ring-4 focus-visible:ring-ink/15"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="rounded-lg bg-ink px-5 py-3 font-semibold text-white transition hover:bg-ink/85 focus-visible:ring-4 focus-visible:ring-ink/30 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Buscar
          </button>
        </form>
        <p role={validacao ? 'alert' : undefined} className="mb-6 min-h-6 text-sm font-medium text-signal">
          {validacao}
        </p>

        {status === 'loading' && <Loading />}
        {status === 'error' && (
          <ErrorMessage mensagem={mensagemErro} onTentarNovamente={() => carregar(normalizarBusca(termo) || POKEMON_INICIAL)} />
        )}
        {status === 'notFound' && <NotFound termo={termo} onLimpar={handleLimpar} />}
        {status === 'success' && pokemon && <PokemonCard pokemon={pokemon} />}
      </main>
    </div>
  )
}
