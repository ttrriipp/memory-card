import Card from './Card.jsx'

export default function CardSet({ pokemonList, handleClick }) {
    // probably going to have onclick
    return (
        <div className='card-container'>
            {pokemonList.map((pokemon) => {
                return <Card
                    key={pokemon.name}
                    pokemon={pokemon}
                    handleClick={handleClick}
                />;
            })}
        </div>
    )
}
