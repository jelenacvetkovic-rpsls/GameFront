import { useAppDispatch, useAppSelector } from './storeHooks'
import { playGame } from '../store/game/gameThunks'
import { resetLastResult } from '../store/game/gameSlice'

export const usePlayGame = () => {
  const dispatch = useAppDispatch()
  const { lastResult, loading } = useAppSelector((state) => state.game)

  const submitChoice = (choiceId: number) => dispatch(playGame({ userId: "test", player: choiceId }))
  const reset = () => dispatch(resetLastResult())

  return { lastResult, loading, reset, submitChoice }
}