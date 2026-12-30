import { Link as RouterLink } from 'react-router-dom'
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  Container,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import AddCircleOutlineRoundedIcon from '@mui/icons-material/AddCircleOutlineRounded'
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded'
import { useAuth } from '../auth/AuthContext'
import { ACCENT_GRADIENT, gradientText } from '../theme'

const MODULES = [
  {
    to: '/trash',
    title: 'Hulladékszállítás',
    desc: 'Értesítések beállítása a vegyes, szelektív és zöldhulladék elszállításáról.',
    icon: DeleteOutlineRoundedIcon,
  },
]

export default function HomePage() {
  const { claims } = useAuth()
  const firstName = claims?.first_name

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, sm: 7 } }}>
      <Box sx={{ mb: { xs: 4, sm: 6 } }}>
        <Typography variant="body2" sx={{ color: 'secondary.main', fontWeight: 600, mb: 1, letterSpacing: '0.04em' }}>
          {firstName ? `Szia, ${firstName}!` : 'Üdv újra!'}
        </Typography>
        <Typography
          variant="h4"
          component="h1"
          sx={{ fontSize: { xs: '2rem', sm: '2.75rem' }, lineHeight: 1.1, overflowWrap: 'anywhere', ...gradientText }}
        >
          Szolgáltatások
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 1.5, maxWidth: 520 }}>
          Válaszd ki, melyik háztartási szolgáltatást szeretnéd kezelni.
        </Typography>
      </Box>

      <Grid container spacing={{ xs: 2, sm: 3 }}>
        {MODULES.map((mod) => {
          const Icon = mod.icon
          return (
            <Grid size={{ xs: 12, sm: 6 }} key={mod.to}>
              <Card
                sx={{
                  height: '100%',
                  minHeight: 220,
                  borderRadius: 5,
                  transition: 'border-color 0.2s, transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    borderColor: 'rgba(99, 102, 241, 0.35)',
                    transform: 'translateY(-3px)',
                    boxShadow: '0 28px 50px -22px rgba(99, 102, 241, 0.5)',
                  },
                  '&:hover .go-icon': { opacity: 1, transform: 'translate(2px, -2px)' },
                }}
              >
                <CardActionArea component={RouterLink} to={mod.to} sx={{ height: '100%', display: 'flex', alignItems: 'stretch' }}>
                  <CardContent
                    sx={{
                      width: '100%',
                      p: { xs: 3, sm: 3.5 },
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 2,
                      position: 'relative',
                    }}
                  >
                    <ArrowOutwardRoundedIcon
                      className="go-icon"
                      fontSize="small"
                      sx={{
                        position: 'absolute',
                        top: 20,
                        right: 20,
                        color: 'text.secondary',
                        opacity: 0.6,
                        transition: 'opacity 0.2s, transform 0.2s',
                      }}
                    />
                    <Box
                      sx={{
                        width: 52,
                        height: 52,
                        borderRadius: 3,
                        background: ACCENT_GRADIENT,
                        color: '#fff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 10px 24px -8px rgba(99, 102, 241, 0.6)',
                      }}
                    >
                      <Icon />
                    </Box>

                    <Box sx={{ mt: 'auto' }}>
                      <Typography variant="h6" sx={{ mb: 0.75 }}>
                        {mod.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                        {mod.desc}
                      </Typography>
                    </Box>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          )
        })}

        <Grid size={{ xs: 12, sm: 6 }}>
          <Card
            sx={{
              height: '100%',
              minHeight: { xs: 140, sm: 220 },
              borderRadius: 5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderStyle: 'dashed',
              borderColor: 'rgba(99, 102, 241, 0.3)',
              backgroundImage: 'none',
              bgcolor: 'rgba(255, 255, 255, 0.45)',
              boxShadow: 'none',
            }}
          >
            <Stack spacing={1.25} sx={{ alignItems: 'center', color: 'text.secondary', p: 3, textAlign: 'center' }}>
              <AddCircleOutlineRoundedIcon />
              <Typography variant="body2">További modulok hamarosan</Typography>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Container>
  )
}
