export type VStepperSize = 'sm' | 'md' | 'lg'
export type VStepperVariant = 'default' | 'primary' | 'subtle'
export type VStepperStepState = 'completed' | 'current' | 'upcoming'

export interface VStepperStep {
  value: string | number
  label: string
  description?: string
  /** Dado curto sob o rótulo, em fonte mono (ex.: duração "1m 12s"). */
  meta?: string
  disabled?: boolean
}

export interface ResolvedVStepperStep extends VStepperStep {
  index: number
  state: VStepperStepState
}

export interface VStepperProps {
  modelValue?: string | number
  steps?: VStepperStep[]
  disabled?: boolean
  loading?: boolean
  /** A etapa atual está em execução: o marcador mostra o indicador girando no lugar do número. */
  running?: boolean
  /** Avanço da etapa atual, de 0 a 1: o conector até a próxima etapa enche nessa proporção. */
  progress?: number
  size?: VStepperSize
  variant?: VStepperVariant
  ariaLabel?: string
}

export type VStepperEmits = {
  'update:modelValue': [value: string | number]
  'step-click': [step: VStepperStep]
}
