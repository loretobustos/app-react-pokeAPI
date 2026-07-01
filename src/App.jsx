import { useState, useEffect, useCallback } from 'react'
import PokemonCard from './components/PokemonCard'
import PokemonModal from './components/PokemonModal'
import './App.css'

const API_BASE = 'https://pokeapi.co/api/v2'
const PAGE_SIZE = 20

function App() {
  const [pokemon, setPokemon] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [offset, setOffset] = useState(0)
  const [total, setTotal] = useState(0)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)
  const [flipped, setFlipped] = useState({})
  const [team, setTeam] = useState([])

  const fetchPokemon = useCallback(async (currentOffset) => {
    setLoading(true)
    setError(null)
    try {
      const listRes = await fetch(`${API_BASE}/pokemon?limit=${PAGE_SIZE}&offset=${currentOffset}`)
      if (!listRes.ok) throw new Error('Error al cargar la lista')
      const listData = await listRes.json()
      setTotal(listData.count)

      const detailPromises = listData.results.map(async (p) => {
        const res = await fetch(p.url)
        const data = await res.json()
        const speciesRes = await fetch(data.species.url)
        const speciesData = await speciesRes.json()
        const desc = speciesData.flavor_text_entries
          ?.find(e => e.language.name === 'es')
          ?.flavor_text
          ?.replace(/[\n\f]/g, ' ') || speciesData.flavor_text_entries?.[0]?.flavor_text?.replace(/[\n\f]/g, ' ') || ''
        return { ...data, description: desc }
      })

      const results = await Promise.all(detailPromises)
      const sorted = results.sort((a, b) => a.id - b.id)
      setPokemon(sorted)
      setFlipped({})
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPokemon(0)
  }, [fetchPokemon])

  const nextPage = () => {
    const newOffset = offset + PAGE_SIZE
    if (newOffset < total) {
      setOffset(newOffset)
      fetchPokemon(newOffset)
    }
  }

  const prevPage = () => {
    const newOffset = Math.max(0, offset - PAGE_SIZE)
    setOffset(newOffset)
    fetchPokemon(newOffset)
  }

  const filtered = pokemon.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  )

  const toggleFlip = (id) => {
    setFlipped(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const openModal = (p) => setSelected(p)
  const closeModal = () => setSelected(null)

  const toggleTeam = (p) => {
    setTeam(prev => {
      const exists = prev.find(m => m.id === p.id)
      if (exists) return prev.filter(m => m.id !== p.id)
      if (prev.length >= 6) return prev
      return [...prev, p]
    })
  }

  const removeFromTeam = (id) => {
    setTeam(prev => prev.filter(m => m.id !== id))
  }

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">
          <span className="title-icon">⚡</span>
          POKÉDEX
          <span className="title-icon">⚡</span>
        </h1>
        <p className="subtitle">¡Selecciona hasta 6 Pokémon para tu equipo!</p>
      </header>

      <div className="search-container">
        <input
          type="text"
          placeholder="Buscar Pokémon..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="controls">
        <button className="btn-prev" onClick={prevPage} disabled={offset === 0}>
          &laquo; Anterior
        </button>
        <span className="page-info">
          {offset + 1}&ndash;{Math.min(offset + PAGE_SIZE, total)} de {total}
        </span>
        <button className="btn-next" onClick={nextPage} disabled={offset + PAGE_SIZE >= total}>
          Siguiente &raquo;
        </button>
      </div>

      {loading && (
        <div className="loader">
          <div className="pokeball-spinner" />
          <p>Cargando...</p>
        </div>
      )}

      {error && <div className="error-msg">❌ {error}</div>}

      {!loading && !error && (
        <div className="cards-container">
          {filtered.length === 0 ? (
            <p className="no-results">No se encontraron Pokémon 😢</p>
          ) : (
            filtered.map((p, i) => (
              <PokemonCard
                key={p.id}
                pokemon={p}
                flipped={!!flipped[p.id]}
                isSelected={!!team.find(m => m.id === p.id)}
                onFlip={() => toggleFlip(p.id)}
                onOpen={() => openModal(p)}
                onSelect={() => toggleTeam(p)}
                teamFull={team.length >= 6}
                style={{ animationDelay: `${i * 0.05}s` }}
              />
            ))
          )}
        </div>
      )}

      {team.length > 0 && (
        <div className="team-bar">
          <div className="team-bar-header">
            <h3>✨ Tu equipo ({team.length}/6)</h3>
            <button className="team-clear" onClick={() => setTeam([])}>Limpiar</button>
          </div>
          <div className="team-bar-members">
            {team.map(m => (
              <div key={m.id} className="team-member" onClick={() => removeFromTeam(m.id)} title="Quitar del equipo">
                <img src={m.sprites?.other?.['official-artwork']?.front_default || m.sprites?.front_default} alt={m.name} />
                <span>{m.name.replace(/-/g, ' ').split(' ')[0]}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {selected && <PokemonModal pokemon={selected} onClose={closeModal} />}

      <footer className="footer">
        <p>Creado por Loreto Bustos para la sumativa 4 Front-End</p>
        <p className="footer-api">Datos de <a href="https://pokeapi.co/" target="_blank" rel="noreferrer">PokeAPI</a></p>
      </footer>
    </div>
  )
}

export default App
