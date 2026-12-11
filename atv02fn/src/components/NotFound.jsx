export default function NotFound({ termo, onLimpar }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-ink/30 bg-white p-8 text-center">
      <p className="text-5xl" aria-hidden="true">
        🔍
      </p>
      <h2 className="mt-3 text-xl font-bold">Nenhum Pokémon encontrado</h2>
      <p className="mt-2 text-ink/75">
        Não existe nenhum Pokémon chamado “{termo.trim()}”. Confira a grafia ou tente o número dele na Pokédex.
      </p>
      <button
        type="button"
        onClick={onLimpar}
        className="mt-5 rounded-lg bg-ink px-5 py-2.5 font-semibold text-white hover:bg-ink/85 focus-visible:ring-4 focus-visible:ring-ink/30"
      >
        Limpar
      </button>
    </div>
  )
}
