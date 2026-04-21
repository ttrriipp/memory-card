export default function Card({ pokemon }) {

    return (
        <div className="pokemon-card">
            <img src={pokemon.sprite} alt={pokemon.name} />
            <h2>{pokemon.name}</h2>
        </div>
    )
}
