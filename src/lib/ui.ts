import { Inbox, Waves, CheckCircle2, PackageCheck, type LucideIcon } from 'lucide-react'

export type Status = 'masuk' | 'proses' | 'selesai' | 'diambil'

export const STATUS_LIST: Status[] = ['masuk', 'proses', 'selesai', 'diambil']

export const STATUS_CONFIG: Record<
  Status,
  { label: string; icon: LucideIcon; iconColor: string; badge: string }
> = {
  masuk: {
    label: 'Masuk',
    icon: Inbox,
    iconColor: 'text-sky-700',
    badge: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  proses: {
    label: 'Proses',
    icon: Waves,
    iconColor: 'text-amber-700',
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  selesai: {
    label: 'Selesai',
    icon: CheckCircle2,
    iconColor: 'text-teal-700',
    badge: 'bg-teal-50 text-teal-700 border-teal-200',
  },
  diambil: {
    label: 'Diambil',
    icon: PackageCheck,
    iconColor: 'text-slate-500',
    badge: 'bg-slate-100 text-slate-600 border-slate-200',
  },
}

export const rupiah = (n: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(n)