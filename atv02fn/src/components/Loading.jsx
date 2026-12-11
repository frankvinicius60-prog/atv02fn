export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="flex items-center gap-4 rounded-2xl bg-white p-8 shadow-sm">
      <span className="h-8 w-8 animate-spin rounded-full border-4 border-ink/15 border-t-ink motion-reduce:animate-none" />
      <p className="font-medium">Carregando Pokémon…</p>
    </div>
  )
}
