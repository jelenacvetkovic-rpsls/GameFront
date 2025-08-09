import { createAsyncThunk } from '@reduxjs/toolkit'
import { gameApi } from '../../api/gameApi'
import { choicesApi } from '../../api/choicesApi'
import { GameRequest } from './types'

export const fetchChoices = createAsyncThunk('game/fetchChoices', async () => {
	return await choicesApi.getChoices()
})

export const fetchRandomChoice = createAsyncThunk('game/fetchRandomChoice', async () => {
	return await choicesApi.getRandomChoice()
})

export const playGame = createAsyncThunk('game/playGame', async (data: GameRequest) => {
	return await gameApi.playGame(data)
})