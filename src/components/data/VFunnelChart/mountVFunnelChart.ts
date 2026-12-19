import type { VFunnelChartProps, VFunnelChartTone } from './VFunnelChart.types'

const TONES: VFunnelChartTone[] = ['primary', 'inverse']

export function conversionRate(from: number, to: number): number | null {
  if (!from || from <= 0) return null
  return Math.round((to / from) * 100)
}

export function mountVFunnelChart(props: VFunnelChartProps) {
  const stages = props.stages ?? []
  const tone = TONES.includes(props.tone as VFunnelChartTone) ? (props.tone as VFunnelChartTone) : 'primary'
  const base = stages.reduce((acc, stage) => Math.max(acc, stage.value), 0) || 1
  const height = props.height && props.height > 0 ? props.height : 120

  const entry = stages[0]?.value ?? 0
  const oneDecimal = (n: number) => Math.round(n * 10) / 10

  const columns = stages.map((stage, index) => {
    const next = stages[index + 1]
    const previous = stages[index - 1]
    return {
      ...stage,
      key: `${index}-${stage.label}`,
      text: stage.display ?? String(stage.value),
      percent: Math.max(4, Math.min(100, (stage.value / base) * 100)),
      conversion: next ? conversionRate(stage.value, next.value) : null,
      // Perda contra a etapa anterior (negativa quando caiu) e fatia que resta do início, em %.
      dropoff: previous && previous.value > 0 ? oneDecimal(((stage.value - previous.value) / previous.value) * 100) : null,
      share: entry > 0 ? oneDecimal((stage.value / entry) * 100) : null,
    }
  })

  return { tone, height, columns } as const
}
