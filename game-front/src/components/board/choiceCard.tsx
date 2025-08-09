import { Box, Typography } from "@mui/material";
import { choiceImages } from "../../constants/choiceImages";
import { ChoiceCardProps } from "../types"
import './choiceCard.css'

const ChoiceCard: React.FC<ChoiceCardProps> = ({ choice, onClick }) => {
    return (
        <Box key={choice.id}>
            <div
                className="choice-card"
                onClick={() => onClick?.(choice.id)}
            >
                <img
                    src={choiceImages[choice.name.toLowerCase()]}
                    alt={choice.name}
                />
                <Typography variant="subtitle1">{choice.name}</Typography>
            </div>
        </Box>
    );
};

export default ChoiceCard;