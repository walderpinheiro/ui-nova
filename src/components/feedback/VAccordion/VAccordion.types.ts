import type { ComputedRef, Ref } from 'vue'

export type VAccordionSize = 'sm' | 'md' | 'lg'
export type VAccordionVariant = 'default' | 'divided' | 'bordered' | 'leading-icon'
export type VAccordionValue = string | number
export type VAccordionModelValue = VAccordionValue | VAccordionValue[] | null

export interface VAccordionProps {
  modelValue?: VAccordionModelValue
  multiple?: boolean
  size?: VAccordionSize
  variant?: VAccordionVariant
  ariaLabel?: string
  /** Remove o espaçamento entre itens e compartilha a borda (modo empilhado). */
  attached?: boolean
  /** Desabilita todos os itens do grupo. */
  disabled?: boolean
}

export interface VAccordionItemProps {
  /** Stable DOM/test slug. It also becomes the value when `value` is omitted. */
  id?: string
  value?: VAccordionValue
  title?: string
  ariaLabel?: string
  /** Impede abrir/fechar o item (aria-disabled). */
  disabled?: boolean
}

export interface VAccordionConfig {
  size: VAccordionSize
  variant: VAccordionVariant
  multiple: boolean
  attached: boolean
  disabled: boolean
}

export interface VAccordionItemRegistration {
  value: ComputedRef<VAccordionValue>
  triggerRef: Ref<HTMLButtonElement | null>
}
