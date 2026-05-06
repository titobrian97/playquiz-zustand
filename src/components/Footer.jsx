import { Typography, Stack, IconButton } from '@mui/material'
import { useQuestionsStore } from '../store/Questions'
import RestartAltIcon from '@mui/icons-material/RestartAlt'
export const Footer = () => {
  const ok = useQuestionsStore((state) => state.ok)
  const bad = useQuestionsStore((state) => state.bad)
  const reset = useQuestionsStore((state) => state.resetGame)
  return (
    <>
      <Stack direction={'row'} gap={2} paddingTop={2}>
        <Typography variant="h9" color="gray">
          Aciertos: {ok}
        </Typography>
        <Typography variant="h9" color="gray">
          Errores: {bad}
        </Typography>
      </Stack>
      <IconButton onclick={reset}>
        <RestartAltIcon></RestartAltIcon>Resetear Quiz
      </IconButton>
    </>
  )
}
