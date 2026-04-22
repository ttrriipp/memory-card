import Header from './components/Header.jsx'
import CardSet from './components/CardSet.jsx'
import './App.css';
import { useState, useEffect } from 'react';
import { generateUniqueNumbers, shuffleArray } from './helpers.js';

function App() {
    const [pokemonList, setPokemonList] = useState([]);
    const [clickedList, setClickedList] = useState([]);
    const [currentScore, setCurrentScore] = useState(0);
    const [bestScore, setBestScore] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const randomPokemonIds = generateUniqueNumbers(12, 1, 1025);

    function increaseScore() {
        setCurrentScore(currentScore + 1);
    }

    const handleClick = (e) => {
        const cardName = e.target.closest('div').querySelector('img').alt;

        if (clickedList.includes(cardName)) {
            reset();
            return;
        }

        setClickedList([...clickedList, cardName]);
        increaseScore();
        setPokemonList(shuffleArray(pokemonList));
    }

    function reset() {
        setPokemonList(shuffleArray(pokemonList));
        if (currentScore > bestScore) {
            setBestScore(currentScore);
        }
        setCurrentScore(0);
        setClickedList([]);
    }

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

        return () => {
            ignore = true;
        }

    }, []);

    return (
        <>
            <Header score={{ current: currentScore, best: bestScore }} />
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}
            {!loading && <CardSet pokemonList={pokemonList} handleClick={handleClick} />}
        </>
    )
}


export default App
