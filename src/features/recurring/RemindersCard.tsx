import { BellRing } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCurrency } from '@/features/profile/hooks'
import { useQuickEntry } from '@/features/quick-entry/quick-entry-context'
import { lastDayOfMonth, todayIso } from '@/lib/dates'
import { formatMoney } from '@/lib/money'
import { useRecurringProjection } from './use-projection'

/**
 * No Início (pedido de 2026-12-01: "o só lembrar nem lembra?"): os fixos "só lembrar" cujo dia deste
 * mês já chegou e ainda não têm lançamento com o mesmo nome. "Registrar" abre o lançamento já
 * preenchido (nome, valor, conta, categoria): com o mesmo nome, o app sabe que o mês foi pago.
 */
export function RemindersCard() {
  const today = todayIso()
  const due = useRecurringProjection(lastDayOfMonth(today.slice(0, 7))).filter(
    (occurrence) => occurrence.lembrar && occurrence.atrasado,
  )
  const openEntry = useQuickEntry()
  const currency = useCurrency()
  if (due.length === 0) return null

  return (
    <section
      aria-labelledby="para-registrar"
      className="mb-4 grid min-w-0 gap-2 rounded-2xl border border-primary/30 bg-primary/5 p-4 *:min-w-0"
    >
      <h2 id="para-registrar" className="flex items-center gap-2 font-semibold">
        <BellRing className="size-4.5 text-primary" aria-hidden />
        Para registrar
      </h2>
      <p className="text-xs text-muted-foreground">
        Chegou o dia destes fixos. Registre quando o dinheiro cair (ou sair), com o valor de
        verdade.
      </p>
      <ul aria-label="Para registrar" className="divide-y">
        {due.map((occurrence) => {
          const receita = occurrence.tipo === 'receita'
          const amount = formatMoney(occurrence.valor_centavos, currency)
          return (
            <li key={occurrence.recurrenceId} className="flex items-center gap-3 py-2">
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{occurrence.descricao}</span>
                <span className="block text-xs text-muted-foreground tabular-nums">
                  {receita ? 'Entrada' : 'Saída'} de uns {amount}
                </span>
              </span>
              <Button
                size="sm"
                className="h-9 shrink-0 rounded-full"
                aria-label={`Registrar ${occurrence.descricao}`}
                onClick={() =>
                  openEntry({
                    preset: {
                      tipo: occurrence.tipo,
                      valor: occurrence.valor_centavos,
                      accountId: occurrence.account_id,
                      categoryId: occurrence.category_id,
                      descricao: occurrence.descricao,
                    },
                  })
                }
              >
                Registrar
              </Button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
