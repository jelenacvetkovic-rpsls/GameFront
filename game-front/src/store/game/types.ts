export type Choice = {
    id: number
    name: string
}

export type GameRequest = {
    userId: string,
    player: number
}

export type GameResult = {
    player: number
    computer: number
    result: string
}

export type GameState = {
    choices: Choice[]
    lastResult: GameResult | null
    loading: boolean
    error: string | null
}