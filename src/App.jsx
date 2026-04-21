import Header from './components/Header.jsx'
import CardSet from './components/CardSet.jsx'
import './App.css';
import { useState, useEffect } from 'react';

function App() {
    const [pokemonList, setPokemonList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const randomPokemonIds = generateUniqueNumbers(12, 1, 69);

    useEffect(() => {
        let ignore = false;

        const fetchPromises = async () => {
            try {
                if (!ignore) {
                    const results = randomPokemonIds.map(id => fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`)
                        .then(res => res.json()));
                    const allData = await Promise.all(results);
                    const formatted = allData.map(p => ({
                        name: p.name,
                        sprite: p.sprites.front_default,
                    }));
                    setPokemonList(formatted);
                }
            } catch (err) {
                if (!ignore) {
                    setError(err.message);
                }
            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }

        fetchPromises();
    }, []);

    return (
        <>
            <Header />
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}
            {!loading && <CardSet pokemonList={pokemonList} />}
        </>
    )
}

export default App
const generateUniqueNumbers = (count, min, max) => {
    const uniqueNums = new Set();
    while (uniqueNums.size < count) {
        const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
        uniqueNums.add(randomNum);
    }
    return Array.from(uniqueNums);
};
