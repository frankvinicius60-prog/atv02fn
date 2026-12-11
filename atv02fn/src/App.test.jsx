import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

const pikachu = {
  id: 25,
  name: 'pikachu',
  height: 4,
  weight: 60,
  sprites: { other: { 'official-artwork': { front_default: 'p.png' } } },
  types: [{ type: { name: 'electric' } }],
  abilities: [{ ability: { name: 'static' } }],
}
const ditto = { ...pikachu, id: 132, name: 'ditto', types: [{ type: { name: 'normal' } }] }

const ok = (data) => Promise.resolve({ ok: true, status: 200, json: () => Promise.resolve(data) })
const http = (status) => Promise.resolve({ ok: false, status, json: () => Promise.resolve({}) })

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn())
})
afterEach(() => vi.unstubAllGlobals())

test('carga inicial: mostra Loading e depois Success (useEffect)', async () => {
  fetch.mockReturnValueOnce(ok(pikachu))
  render(<App />)
  expect(screen.getByRole('status')).toHaveTextContent(/carregando/i)
  expect(await screen.findByRole('heading', { name: /pikachu/i })).toBeInTheDocument()
  expect(screen.queryByRole('status')).not.toBeInTheDocument()
})

test('busca pelo formulário exibe o novo Pokémon (Success)', async () => {
  fetch.mockReturnValueOnce(ok(pikachu)).mockReturnValueOnce(ok(ditto))
  render(<App />)
  await screen.findByRole('heading', { name: /pikachu/i })
  await userEvent.type(screen.getByLabelText(/nome ou número/i), '  DITTO ')
  await userEvent.click(screen.getByRole('button', { name: 'Buscar' }))
  expect(await screen.findByRole('heading', { name: /ditto/i })).toBeInTheDocument()
  expect(fetch).toHaveBeenLastCalledWith('https://pokeapi.co/api/v2/pokemon/ditto', expect.anything())
})

test('busca vazia é validada e não chama a API', async () => {
  fetch.mockReturnValueOnce(ok(pikachu))
  render(<App />)
  await screen.findByRole('heading', { name: /pikachu/i })
  await userEvent.click(screen.getByRole('button', { name: 'Buscar' }))
  expect(screen.getByRole('alert')).toHaveTextContent(/digite o nome/i)
  expect(fetch).toHaveBeenCalledTimes(1)
})

test('404 mostra tela amigável e o botão Limpar reseta a busca', async () => {
  fetch.mockReturnValueOnce(ok(pikachu)).mockReturnValueOnce(http(404)).mockReturnValueOnce(ok(pikachu))
  render(<App />)
  await screen.findByRole('heading', { name: /pikachu/i })
  const input = screen.getByLabelText(/nome ou número/i)
  await userEvent.type(input, 'xyzabc')
  await userEvent.click(screen.getByRole('button', { name: 'Buscar' }))
  expect(await screen.findByText(/nenhum pokémon encontrado/i)).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: 'Limpar' }))
  expect(input).toHaveValue('')
  expect(await screen.findByRole('heading', { name: /pikachu/i })).toBeInTheDocument()
  expect(screen.queryByText(/nenhum pokémon encontrado/i)).not.toBeInTheDocument()
})

test('erro HTTP 500 mostra estado de Error', async () => {
  fetch.mockReturnValueOnce(http(500))
  render(<App />)
  expect(await screen.findByRole('alert')).toHaveTextContent(/erro \(500\)/i)
})

test('falha de rede mostra Error e "Tentar novamente" recupera', async () => {
  fetch.mockRejectedValueOnce(new TypeError('Failed to fetch')).mockReturnValueOnce(ok(pikachu))
  render(<App />)
  expect(await screen.findByText(/não foi possível conectar/i)).toBeInTheDocument()
  await userEvent.click(screen.getByRole('button', { name: /tentar novamente/i }))
  await waitFor(() => expect(screen.getByRole('heading', { name: /pikachu/i })).toBeInTheDocument())
})
