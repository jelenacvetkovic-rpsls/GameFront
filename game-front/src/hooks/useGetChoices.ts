import { useAppDispatch, useAppSelector } from './storeHooks'
import { useEffect } from 'react'
import { fetchChoices } from '../store/game/gameThunks'

export const useChoices = () => {
    const dispatch = useAppDispatch()
    const { choices, error } = useAppSelector((state) => state.game)

    useEffect(() => {
        dispatch(fetchChoices())
    }, [dispatch])

    return { choices, error }
}