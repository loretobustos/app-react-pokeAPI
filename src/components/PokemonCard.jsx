import './PokemonCard.css'

const TYPE_COLORS = {
  fire: '#F08030', water: '#6890F0', grass: '#78C850',
  electric: '#F8D030', psychic: '#F85888', ice: '#98D8D8',
  dragon: '#7038F8', dark: '#705848', fairy: '#EE99AC',
  fighting: '#C03028', flying: '#A890F0', poison: '#A040A0',
  ground: '#E0C068', rock: '#B8A038', bug: '#A8B820',
  ghost: '#705898', steel: '#B8B8D0', normal: '#A8A878',
}

export default function PokemonCard({ pokemon, flipped, isSelected, onFlip, onOpen, onSelect, teamFull, style }) {
  const type = pokemon.types?.[0]?.type?.name || 'normal'
  const borderColor = TYPE_COLORS[type] || TYPE_COLORS.normal
  const hp = pokemon.stats?.find(s => s.stat.name === 'hp')?.base_stat || '?'
  const attack = pokemon.stats?.find(s => s.stat.name === 'attack')?.base_stat || '?'
  const defense = pokemon.stats?.find(s => s.stat.name === 'defense')?.base_stat || '?'
  const speed = pokemon.stats?.find(s => s.stat.name === 'speed')?.base_stat || '?'

  const abilities = pokemon.abilities?.slice(0, 3) || []

  return (
    <div
      className={`card ${flipped ? 'flipped' : ''} ${isSelected ? 'selected' : ''}`}
      style={style}
      onMouseLeave={() => flipped && onFlip()}
    >
      <div className="card-inner">
        <div className="card-face card-front" style={{ borderColor }}>
          <span className="card-number">#{String(pokemon.id).padStart(3, '0')}</span>
          <div className="card-image-container">
            <img
              src={pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default}
              alt={pokemon.name}
              loading="lazy"
            />
          </div>
          <h2 className="card-name">{pokemon.name.replace(/-/g, ' ')}</h2>
          <div className="card-types">
            {pokemon.types?.map(t => (
              <span key={t.type.name} className={`type-badge ${t.type.name}`}>
                {t.type.name}
              </span>
            ))}
          </div>
          <div className="card-actions">
            <button className="btn-details" onClick={(e) => { e.stopPropagation(); onOpen() }}>
              Detalles
            </button>
            <button className="btn-flip" onClick={(e) => { e.stopPropagation(); onFlip() }}>
              Stats
            </button>
            <button
              className={`btn-select ${isSelected ? 'selected' : ''}`}
              onClick={(e) => { e.stopPropagation(); onSelect() }}
              disabled={!isSelected && teamFull}
              title={teamFull && !isSelected ? 'Equipo lleno (max 6)' : isSelected ? 'Quitar del equipo' : 'Agregar al equipo'}
            >
              {isSelected ? '✓' : '+'}
            </button>
          </div>
        </div>

        <div className="card-face card-back">
          <h3 className="card-back-title">{pokemon.name.replace(/-/g, ' ')}</h3>

          <div className="card-back-section">
            <h4>Estadísticas base</h4>
            <div className="stats-grid">
              <div className="stat-item"><span className="stat-label">HP</span><span className="stat-value">{hp}</span></div>
              <div className="stat-item"><span className="stat-label">Ataque</span><span className="stat-value">{attack}</span></div>
              <div className="stat-item"><span className="stat-label">Defensa</span><span className="stat-value">{defense}</span></div>
              <div className="stat-item"><span className="stat-label">Velocidad</span><span className="stat-value">{speed}</span></div>
            </div>
          </div>

          <div className="card-back-section">
            <h4>Habilidades</h4>
            <ul>
              {abilities.map(a => (
                <li key={a.ability.name} className="ability-item">
                  {a.ability.name.replace(/-/g, ' ')}
                  {a.is_hidden && ' (oculta)'}
                </li>
              ))}
            </ul>
          </div>

          {pokemon.description && (
            <div className="card-back-section">
              <h4>Descripción</h4>
              <p>{pokemon.description}</p>
            </div>
          )}

          <div className="card-back-actions">
            <button className="btn-details" onClick={(e) => { e.stopPropagation(); onOpen() }}>
              Ver más
            </button>
            <button className="btn-flip" onClick={(e) => { e.stopPropagation(); onFlip() }}>
              Volver
            </button>
            <button
              className={`btn-select ${isSelected ? 'selected' : ''}`}
              onClick={(e) => { e.stopPropagation(); onSelect() }}
              disabled={!isSelected && teamFull}
            >
              {isSelected ? '✓ En equipo' : 'Seleccionar'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
