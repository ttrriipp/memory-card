function ScoreCounter({ score, label }) {
    return (
        <>
            <p>{label}: {score}</p>
        </>
    )
}

export default function ScoreBoard({ score }) {

    return (
        <>
            <ScoreCounter
                label="Score"
                score={score.current}
            />
            <ScoreCounter
                label="Best score"
                score={score.best}
            />
        </>
    )
}
