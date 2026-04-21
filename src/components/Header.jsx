import ScoreBoard from "./Score"

export default function Header({ score }) {
    return (
        <>
            <h1>Pokemon Memory Game</h1>
            <p>Get points by clicking on an image but don't click on any more than once!</p>
            <ScoreBoard score={score} />
        </>
    )
}
