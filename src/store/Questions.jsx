import { create } from 'zustand'
import confetti from 'canvas-confetti'

export const useQuestionsStore = create((set, get) => {
  return {
    questions: [],
    currentQuestion: 0,
    ok: 0,
    bad: 0,
    fetchQuestions: async (limit) => {
      const response = await fetch('http://localhost:5173/data.json')
      const json = await response.json()

      const questions = json.sort(() => Math.random() - 0.5).slice(0, limit)
      set({ questions })
    },

    selectAnswer: (questionId, answerIndex) => {
      console.log(questionId, answerIndex)
      const { questions, ok, bad } = get()
      const newQuestion = structuredClone(questions)

      const questionIndex = newQuestion.findIndex((question) => question.id === questionId)
      const questionInfo = newQuestion[questionIndex]

      const isCorrect = questionInfo.correctAnswer === answerIndex

      if (isCorrect) {
        set({ ok: ok + 1 })
        confetti()
      } else {
        set({ bad: bad + 1 })
        navigator.vibrate(200)
      }
      newQuestion[questionIndex] = {
        ...questionInfo,
        isCorrect: isCorrect,
        userSelectedAnswer: answerIndex,
      }

      set({ questions: newQuestion })
    },

    goNextQuestion: () => {
      const { questions, currentQuestion } = get()

      if (currentQuestion < questions.length) {
        const nextQuestion = currentQuestion + 1
        set({ currentQuestion: nextQuestion })
      }
    },
    goPreviousQuestion: () => {
      const { currentQuestion } = get()

      if (currentQuestion > 0) {
        const previousQuestion = currentQuestion - 1
        set({ currentQuestion: previousQuestion })
      }
    },
    resetGame: () => {
      set({ questions: [], currentQuestion: 0, ok: 0, bad: 0 })
    },
  }
})
