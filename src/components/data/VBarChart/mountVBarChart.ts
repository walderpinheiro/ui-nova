import type { VBarChartProps, VBarChartTone, VBarChartValueMode, VBarChartVariant } from './VBarChart.types'

const VARIANTS: VBarChartVariant[] = ['pill', 'solid']
const TONES: VBarChartTone[] = ['primary', 'neutral', 'inverse']
const VALUE_MODES: VBarChartValueMode[] = ['active', 'all', 'none']

export function mountVBarChart(props: VBarChartProps) {
  const data = props.data ?? []
  const variant = VARIANTS.includes(props.variant as VBarChartVariant) ? (props.variant as VBarChartVariant) : 'pill'
  const tone = TONES.includes(props.tone as VBarChartTone) ? (props.tone as VBarChartTone) : 'primary'
  const showValue = VALUE_MODES.includes(props.showValue as VBarChartValueMode) ? (props.showValue as VBarChartValueMode) : 'active'
  const largest = data.reduce((acc, datum) => Math.max(acc, datum.value), 0)
  const limit = typeof props.threshold === 'number' && Number.isFinite(props.threshold) && props.threshold > 0 ? props.threshold : 0
  // Escala automática: inclui o limite. Uma meta acima de todas as barras fica no topo e as
  // barras encolhem para caber, em vez de a linha sumir. Com `max` explícito, a escala é a pedida.
  const max = props.max && props.max > 0 ? props.max : Math.max(largest, limit) || 1
  const active = props.active === undefined ? data.length - 1 : props.active
  const height = props.height && props.height > 0 ? props.height : 120

  const bars = data.map((datum, index) => {
    const ratio = Math.min(1, Math.max(0, datum.value / max))
    const isActive = index === active
    return {
      ...datum,
      index,
      key: `${index}-${datum.label}`,
      percent: Math.max(ratio * 100, 2),
      text: datum.display ?? String(datum.value),
      active: isActive,
      valueVisible: showValue === 'all' || (showValue === 'active' && isActive),
    }
  })

  // Só fica de fora quando o `max` explícito é menor que o limite (a linha cairia acima do gráfico).
  const threshold = limit > 0 && limit <= max ? limit / max : null

  return { variant, tone, showValue, max, active, height, bars, threshold } as const
}
