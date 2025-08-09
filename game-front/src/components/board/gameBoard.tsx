import './gameBoard.css'

import { useChoices } from '../../hooks/useGetChoices'
import { usePlayGame } from '../../hooks/usePlayGame'
import {
    Container,
    Typography,
    Box,
    Grid,
} from '@mui/material'
import SpeechBubble from '../text-bubbles/speechBubble'
import Loader from '../loader/loader'
import ChoiceCard from './choiceCard'
import { Results } from '../types'
import ResultWithCards from './resultWithCards'

const GameBoard = () => {
    const { choices, error } = useChoices()
    const { lastResult, loading, reset, submitChoice } = usePlayGame()

    const playGame = (choiceId: number) => {
        reset()
        submitChoice(choiceId)
    }

    const getResultText = (result: string) => {
        if (result == Results.Tie)
            return "It's a tie"
        else
            return `You ${result}!`
    }

    return (
        <Container className="base-container">
            <SpeechBubble>
                Choose your fighter! <br />
                Rock, Paper, Scissors, Lizard, Spock
            </SpeechBubble>
            <Box className="result-box">
                {loading && <Loader />}
                {error && <Typography color="error">{error}</Typography>}
                {lastResult &&
                    <ResultWithCards
                        choices={choices}
                        lastResult={lastResult}
                        getResultText={getResultText}
                    />
                }
            </Box>
            <Grid
                container
                spacing={2}
                justifyContent="center"
                sx={{ mt: 'auto', mb: 2 }}
            >
                {choices.map((choice) => (
                    <ChoiceCard
                        key={choice.id}
                        choice={choice}
                        onClick={playGame}
                    />
                ))}
            </Grid>
        </Container>
    )
}

export default GameBoard