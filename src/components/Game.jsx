import { ArrowBackIosNewRounded, ArrowForwardIosRounded } from '@mui/icons-material'
import { useQuestionsStore } from '../store/Questions'
import {
  Typography,
  Card,
  ListItemText,
  ListItemButton,
  List,
  ListItem,
  Stack,
  IconButton,
} from '@mui/material'
import SyntaxHighlighter from 'react-syntax-highlighter'
import { gradientDark } from 'react-syntax-highlighter/dist/esm/styles/hljs'
import './Game.css'
import { Footer } from './Footer'

const Question = ({ info }) => {
  const selectAnswer = useQuestionsStore((state) => state.selectAnswer)

  const handleSelect = (answerIndex) => {
    selectAnswer(info.id, answerIndex)
  }

  const backgroundAnswer = (index) => {
    const { userSelectedAnswer, correctAnswer } = info
    if (index == null) return 'transparent'
    //if (index != userSelectedAnswer && index != correctAnswer) return 'transparent'
    if (index == correctAnswer && userSelectedAnswer != null) return 'green'
    if (index == userSelectedAnswer) return 'red'

    return 'transparent'
  }

  return (
    <Card variant="outlined" sx={{ p: 2, bgcolor: '#1e1e1e' }}>
      <Typography variant="h5">{info.question}</Typography>

      <SyntaxHighlighter
        customStyle={{ borderRadius: '5px', textAlign: 'center' }}
        style={gradientDark}
      >
        {info.code}
      </SyntaxHighlighter>
      <List>
        {info.answers.map((options, index) => {
          return (
            <ListItem key={index} dense divider>
              <ListItemButton
                sx={{
                  borderRadius: '5px',
                  backgroundColor: backgroundAnswer(index),
                }}
                onClick={() => handleSelect(index)}
                disabled={info.userSelectedAnswer != null}
              >
                <ListItemText primary={options}></ListItemText>
              </ListItemButton>
            </ListItem>
          )
        })}
      </List>
    </Card>
  )
}

export const Game = () => {
  const questions = useQuestionsStore((state) => state.questions)
  const currentQuestion = useQuestionsStore((state) => state.currentQuestion)
  const prevQuestion = useQuestionsStore((state) => state.goPreviousQuestion)
  const nextQuestion = useQuestionsStore((state) => state.goNextQuestion)

  const questionInfo = questions[currentQuestion]
  return (
    <div className={questionInfo.isCorrect == false ? 'shake' : ''}>
      <Stack direction={'row'} justifyContent={'center'} paddingBottom={2} gap={2}>
        <IconButton onClick={prevQuestion} disabled={currentQuestion === 0}>
          <ArrowBackIosNewRounded></ArrowBackIosNewRounded>
        </IconButton>
        <Typography variant="h5" alignContent={'center'}>
          {currentQuestion + 1}/{questions.length}
        </Typography>
        <IconButton onClick={nextQuestion} disabled={currentQuestion === questions.length - 1}>
          <ArrowForwardIosRounded></ArrowForwardIosRounded>
        </IconButton>
      </Stack>
      <Question info={questionInfo} />
      <Footer></Footer>
    </div>
  )
}
