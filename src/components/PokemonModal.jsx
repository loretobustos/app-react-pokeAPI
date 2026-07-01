import { useEffect } from 'react'
import './PokemonModal.css'

export default function PokemonModal({ pokemon, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const hp = pokemon.stats?.find(s => s.stat.name === 'hp')?.base_stat
  const attack = pokemon.stats?.find(s => s.stat.name === 'attack')?.base_stat
  const defense = pokemon.stats?.find(s => s.stat.name === 'defense')?.base_stat
  const spAttack = pokemon.stats?.find(s => s.stat.name === 'special-attack')?.base_stat
  const spDefense = pokemon.stats?.find(s => s.stat.name === 'special-defense')?.base_stat
  const speed = pokemon.stats?.find(s => s.stat.name === 'speed')?.base_stat

  const img = pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>&times;</button>

        <div className="modal-header">
          <img src={img} alt={pokemon.name} />
          <h2 className="modal-name">{pokemon.name.replace(/-/g, ' ')}</h2>
          <span className="modal-number">#{String(pokemon.id).padStart(3, '0')}</span>
        </div>

        <div className="modal-types">
          {pokemon.types?.map(t => (
            <span key={t.type.name} className={`type-badge ${t.type.name}`}>
              {t.type.name}
            </span>
          ))}
        </div>

        {pokemon.description && (
          <p className="modal-description">{pokemon.description}</p>
        )}

        <div className="modal-section">
          <h3>Estadísticas base</h3>
          <div className="modal-stats">
            <div className="modal-stat"><span className="label">HP</span><span className="value">{hp}</span></div>
            <div className="modal-stat"><span className="label">Ataque</span><span className="value">{attack}</span></div>
            <div className="modal-stat"><span className="label">Defensa</span><span className="value">{defense}</span></div>
            <div className="modal-stat"><span className="label">At. Esp.</span><span className="value">{spAttack}</span></div>
            <div className="modal-stat"><span className="label">Def. Esp.</span><span className="value">{spDefense}</span></div>
            <div className="modal-stat"><span className="label">Velocidad</span><span className="value">{speed}</span></div>
          </div>
        </div>

        <div className="modal-section">
          <h3>Habilidades</h3>
          <ul className="modal-abilities">
            {pokemon.abilities?.map(a => (
              <li key={a.ability.name}>
                <span className="ability-name">{a.ability.name.replace(/-/g, ' ')}</span>
                {a.is_hidden && <span className="hidden-badge">Oculta</span>}
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h3>Datos físicos</h3>
          <div className="modal-physical">
            <div className="physical-item">
              <span className="label">Altura</span>
              <span className="value">{(pokemon.height / 10).toFixed(1)} m</span>
            </div>
            <div className="physical-item">
              <span className="label">Peso</span>
              <span className="value">{(pokemon.weight / 10).toFixed(1)} kg</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
