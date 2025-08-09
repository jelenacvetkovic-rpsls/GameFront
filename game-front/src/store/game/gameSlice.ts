import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { fetchChoices, playGame } from './gameThunks'
import { GameState, Choice, GameResult } from './types'

const initialState: GameState = {
    choices: [],
    lastResult: null,
    loading: false,
    error: null
}

const gameSlice = createSlice({
    name: 'game',
    initialState,
    reducers: {
        resetLastResult(state) {
            state.lastResult = null;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchChoices.pending, (state) => {
                state.error = null
            })
            .addCase(fetchChoices.fulfilled, (state, action: PayloadAction<Choice[]>) => {
                state.choices = action.payload
            })
            .addCase(fetchChoices.rejected, (state, action) => {
                state.error = action.error.message ?? 'Unknown error'
            })
            .addCase(playGame.fulfilled, (state, action: PayloadAction<GameResult>) => {
                state.lastResult = action.payload
                state.loading = false
            })
            .addCase(playGame.pending, (state) => {
                state.loading = true
                state.error = null

            })
            .addCase(playGame.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message ?? 'Something went wrong.'
            })
    }
})

export const { resetLastResult } = gameSlice.actions
export default gameSlice.reducer