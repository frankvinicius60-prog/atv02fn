export default function PokemonCard({ pokemon }) {
  const { id, nome, imagem, tipos, altura, peso, habilidades } = pokemon

  return (
    <article className="overflow-hidden rounded-2xl bg-white shadow-md">
      <div className="flex items-center justify-center bg-ink p-6">
        {imagem ? (
          <img src={imagem} alt={`Ilustração de ${nome}`} className="h-56 w-56 object-contain" />
        ) : (
          <p className="text-white/70">Sem imagem disponível</p>
        )}
      </div>

      <div className="p-6">
        <p className="text-sm font-semibold text-ink/60">#{String(id).padStart(4, '0')}</p>
        <h2 className="font-display text-3xl font-bold capitalize">{nome}</h2>

        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tipos">
          {tipos.map((tipo) => (
            <li key={tipo} className="rounded-full bg-moss px-3 py-1 text-sm font-semibold capitalize text-white">
              {tipo}
            </li>
          ))}
        </ul>

        <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-ink/60">Altura</dt>
            <dd className="text-lg font-semibold">{altura} m</dd>
          </div>
          <div>
            <dt className="text-ink/60">Peso</dt>
            <dd className="text-lg font-semibold">{peso} kg</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-ink/60">Habilidades</dt>
            <dd className="font-semibold capitalize">{habilidades.join(', ')}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
