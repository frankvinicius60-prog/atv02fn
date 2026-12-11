export default function ErrorMessage({ mensagem, onTentarNovamente }) {
  return (
    <div role="alert" className="rounded-2xl border-2 border-signal bg-white p-8">
      <h2 className="text-xl font-bold text-signal">Algo deu errado</h2>
      <p className="mt-2">{mensagem}</p>
      <button
        type="button"
        onClick={onTentarNovamente}
        className="mt-5 rounded-lg bg-signal px-5 py-2.5 font-semibold text-white hover:bg-signal/90 focus-visible:ring-4 focus-visible:ring-signal/30"
      >
        Tentar novamente
      </button>
    </div>
  )
}
