import { createContext, useContext } from 'react'
import type { Tipo } from '@/features/categories/schemas'
import type { TransferPreset } from '@/features/transfers/TransferSheet'

export type QuickEntryOptions = {
  /** Receita ou despesa ao abrir (por omissão, despesa) */
  tipo?: Tipo
  /** Abre já com um cartão escolhido (compra no cartão) */
  card?: boolean
  /** Abre a transferência entre contas (ex.: guardar na reserva) em vez do lançamento */
  transfer?: TransferPreset
  /** Abre já preenchido (ex.: registrar um fixo "só lembrar" que chegou ao dia) */
  preset?: {
    tipo: Tipo
    /** Centavos */
    valor: number
    accountId: string
    categoryId: string
    descricao: string
  }
}

/** Abre o lançamento rápido (o `+`); disponível em todas as páginas da app (AppShell). */
export const QuickEntryContext = createContext<((options?: QuickEntryOptions) => void) | null>(null)

export function useQuickEntry() {
  const open = useContext(QuickEntryContext)
  if (!open) throw new Error('useQuickEntry precisa do QuickEntryProvider (no AppShell).')
  return open
}
