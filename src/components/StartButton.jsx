import { Button } from '@mui/material'
import { useQuestionsStore } from '../store/Questions.jsx'

export function StartButton() {
  const fetchQuestions = useQuestionsStore((state) => state.fetchQuestions)

  const handleClick = async () => {
    fetchQuestions(10)
  }
  return (
    <Button variant="contained" onClick={handleClick}>
      Start
    </Button>
  )
}
