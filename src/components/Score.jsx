import { useState } from "react";

function ScoreCounter({ score, label }) {
    return (
        <>
            <p>{label}: {score}</p>
        </>
    )
}

export default function ScoreBoard() {
    const [currentScore, setCurrentScore] = useState(0);
    const [bestScore, setBestScore] = useState(0);

    return (
        <>
            <ScoreCounter
                label="Score"
                score={currentScore}
            />
            <ScoreCounter
                label="Best score"
                score={bestScore}
            />
        </>
    )
}
