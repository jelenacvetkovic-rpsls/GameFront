import axios from 'axios'

const GAME_BASE_URL = import.meta.env.VITE_GAME_API_URL || 'http://localhost:5000'

export const gameApi = {
  playGame: async (data) => {
    const response = await axios.post(`${GAME_BASE_URL}/play`, data);
    return response.data;
  }
}