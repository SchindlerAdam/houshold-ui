import { Box, Button, Typography } from '@mui/material'
import { gradientText } from '../theme'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'

export default function PageHeader({ title, onBack, sx }) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: '1fr auto 1fr' },
        alignItems: 'center',
        rowGap: 1,
        columnGap: 1,
        ...sx,
      }}
    >
      <Button
        startIcon={<ArrowBackRoundedIcon />}
        onClick={onBack}
        size="small"
        color="inherit"
        sx={{
          justifySelf: 'start',
          color: 'text.secondary',
          borderRadius: 3,
          px: 1.5,
          '&:hover': { bgcolor: 'rgba(99, 102, 241, 0.08)', color: 'text.primary' },
        }}
      >
        Vissza
      </Button>
      <Typography
        variant="h4"
        component="h1"
        align="center"
        sx={{
          fontWeight: 700,
          fontSize: { xs: '1.6rem', sm: '2.125rem' },
          overflowWrap: 'anywhere',
          ...gradientText,
          gridRow: { xs: 2, sm: 1 },
          gridColumn: { xs: 1, sm: 2 },
        }}
      >
        {title}
      </Typography>
    </Box>
  )
}
