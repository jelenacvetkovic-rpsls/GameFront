import React from 'react'
import { Box, Typography } from '@mui/material'
import ChoiceCard from './choiceCard'
import './resultWithCards.css'
import {ResultWithCardsProps} from '../types'

const ResultWithCards: React.FC<ResultWithCardsProps> = ({
    choices,
    lastResult,
    getResultText
}) => {
    const playerChoice = choices.find(c => c.id === lastResult.player) ?? choices[0];
    const computerChoice = choices.find(c => c.id === lastResult.computer) ?? choices[0];

    return (
        <div className="result-with-cards">
            <Box className="result-choice">
                 <Typography variant="h5" marginBottom={4}  sx={{ width: '150px', textAlign: 'center' }}>
                    You chose:
                </Typography>
                <ChoiceCard choice={playerChoice} />
            </Box>
            <div className="result">
                <Typography variant="h4" className="explosion-text">
                    {getResultText(lastResult.result)}
                </Typography>
            </div>
            <Box className="result-choice">
                <Typography variant="h5" marginBottom={4} sx={{ width: '150px', textAlign: 'center' }}>
                    Computer chose:
                </Typography>
                <ChoiceCard choice={computerChoice} />
            </Box>
        </div>
    );
};

export default ResultWithCards;