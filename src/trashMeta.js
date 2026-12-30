import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import RecyclingRoundedIcon from '@mui/icons-material/RecyclingRounded'
import ParkRoundedIcon from '@mui/icons-material/ParkRounded'

const TYPE_META = {
  leftover: {
    title: 'Vegyes',
    desc: 'Általános háztartási hulladék',
    icon: DeleteOutlineRoundedIcon,
    color: '#4f46e5',
    tint: 'rgba(99, 102, 241, 0.12)',
  },
  recycle: {
    title: 'Szelektív',
    desc: 'Műanyag, papír és fém',
    icon: RecyclingRoundedIcon,
    color: '#0284c7',
    tint: 'rgba(14, 165, 233, 0.12)',
  },
  bio: {
    title: 'Zöld',
    desc: 'Kerti és lebomló hulladék',
    icon: ParkRoundedIcon,
    color: '#0d9488',
    tint: 'rgba(20, 184, 166, 0.14)',
  },
}

export function normalizeTrash(item, index) {
  const id = item?.ID ?? item?.id ?? index + 1
  const rawType = String(item?.Type ?? item?.type ?? '').trim().toLowerCase()
  const meta = TYPE_META[rawType] || {
    title: item?.LabelHU ?? item?.label_hu ?? `Kuka #${id}`,
    desc: 'Háztartási hulladéktípus',
    icon: DeleteOutlineRoundedIcon,
    color: '#4f46e5',
    tint: 'rgba(99, 102, 241, 0.12)',
  }

  return {
    id,
    type: rawType,
    title: item?.LabelHU ?? item?.label_hu ?? meta.title,
    desc: meta.desc,
    icon: meta.icon,
    color: meta.color,
    tint: meta.tint,
  }
}
