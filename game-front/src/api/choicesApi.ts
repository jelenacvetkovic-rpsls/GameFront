import axios from 'axios'

const CHOICES_BASE_URL = import.meta.env.VITE_CHOICES_API_URL || 'http://localhost:5003'

export const choicesApi = {
	getChoices: async () => {
		const response = await axios.get(`${CHOICES_BASE_URL}/choices`)
		return response.data
	},
	getRandomChoice: async () => {
		const response = await axios.get(`${CHOICES_BASE_URL}/choice`)
		return response.data
	}
}