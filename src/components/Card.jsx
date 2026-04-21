export default function Card({ pokemon, handleClick }) {

    return (
        <div className="pokemon-card" onClick={handleClick}>
            <img src={pokemon.sprite} alt={pokemon.name} />
            <h2>{pokemon.name}</h2>
        </div>
    )
}
