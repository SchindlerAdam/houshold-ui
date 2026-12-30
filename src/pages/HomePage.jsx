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

const MODULES = [
  {
    to: '/trash',
    title: 'Hulladékszállítás',
    desc: 'Értesítések beállítása a vegyes, szelektív és zöldhulladék elszállításáról.',
    icon: DeleteOutlineRoundedIcon,
  },
]

export default function HomePage() {
  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, sm: 6 } }}>
      <Box
        sx={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 5,
        }}
      >
        <Typography variant="h4" fontWeight={700} align="center">
          Szolgáltatások
        </Typography>
      </Box>

      <Grid container spacing={2.5}>
        {MODULES.map((mod) => {
          const Icon = mod.icon
          return (
            <Grid size={{ xs: 12, sm: 6 }} key={mod.to}>
              <Card
                sx={{
                  height: '100%',
                  minHeight: 210,
                  borderRadius: 4,
                  transition: 'border-color 0.2s, transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    borderColor: 'secondary.main',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 18px 40px rgba(5, 9, 24, 0.48)',
                  },
                }}
              >
                <CardActionArea
                  component={RouterLink}
                  to={mod.to}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                  }}
                >
                  <CardContent
                    sx={{
                      width: '100%',
                      py: 4,
                      px: 3,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 1.75,
                    }}
                  >
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 3.5,
                        background:
                          'linear-gradient(135deg, rgba(129,140,248,0.22), rgba(45,212,191,0.18))',
                        border: '1px solid rgba(129, 140, 248, 0.28)',
                        color: '#a5b4fc',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon fontSize="medium" />
                    </Box>

                    <Typography variant="h6" fontWeight={700}>
                      {mod.title}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" maxWidth={300}>
                      {mod.desc}
                    </Typography>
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
              minHeight: 210,
              borderRadius: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderStyle: 'dashed',
              backgroundImage: 'none',
              bgcolor: 'rgba(11, 16, 36, 0.35)',
            }}
          >
            <Stack alignItems="center" spacing={1.25} color="text.secondary" p={3} textAlign="center">
              <AddCircleOutlineRoundedIcon />
              <Typography variant="body2">További modulok hamarosan</Typography>
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Container>
  )
}