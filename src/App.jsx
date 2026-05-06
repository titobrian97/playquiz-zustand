import { Container, Stack, Typography } from '@mui/material'
import './App.css'
import { JavaScriptLogo } from './assets/javascriptlogo.jsx'
import { useQuestionsStore } from './store/Questions.jsx'
import { StartButton } from './components/StartButton.jsx'
import { Game } from './components/Game.jsx'

function App() {
  const questions = useQuestionsStore((state) => state.questions)

  return (
    <Container maxWidth="sm">
      <Stack direction="row" alignItems="center" justifyContent="center" spacing={2} mb={4}>
        <JavaScriptLogo />
        <Typography variant="h2" component={'h1'} alignItems={'center'}>
          PlayQuiz
        </Typography>
      </Stack>
      {questions.length === 0 && <StartButton />}
      {questions.length > 0 && <Game />}
    </Container>
  )
}

export default App
