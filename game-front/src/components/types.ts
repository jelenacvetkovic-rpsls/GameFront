interface Choice {
  id: number;
  name: string;
}

export interface ChoiceCardProps {
  choice: Choice;
  onClick?: (id: number) => void; 
}

export enum Results {
  Win = "win",
  Lose = "lose",
  Tie = "tie"
}

export interface ResultWithCardsProps {
    choices: Choice[];
    lastResult: {
        result: string;
        player: number;
        computer: number;
    };
    getResultText: (result: string) => string;
}