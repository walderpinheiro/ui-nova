<script setup lang="ts">
const props = defineProps<{
  p: { name: string; type: string; description: string; control: { kind: string; options?: string[]; suggestions?: string[] } }
  values: Record<string, unknown>
  jsonDrafts: Record<string, string>
  jsonErrors: Record<string, boolean>
  selectOptions: { value: string; label: string }[]
}>()
const emit = defineEmits<{
  text: [name: string, value: string]
  select: [name: string, value: string]
  number: [name: string, value: number | null]
  json: [name: string]
}>()
const id = computed(() => `pg-${props.p.name}`)
const kind = computed(() => props.p.control.kind)
const str = computed(() => (props.values[props.p.name] == null ? '' : String(props.values[props.p.name])))
const num = computed(() => (typeof props.values[props.p.name] === 'number' ? (props.values[props.p.name] as number) : null))
const listId = computed(() => (props.p.control.suggestions?.length ? `${id.value}-list` : undefined))
</script>

<template>
  <div class="ctl" :class="`ctl--${kind}`">
    <div class="ctl__head">
      <label class="ctl__name" :for="id">{{ p.name }}</label>
      <code class="ctl__type" :title="p.type">{{ p.type.length > 28 ? p.type.slice(0, 27) + '…' : p.type }}</code>
    </div>
    <VSwitch
      v-if="kind === 'boolean'"
      :id="id"
      size="sm"
      :model-value="!!values[p.name]"
      :aria-label="p.name"
      @update:model-value="(v: boolean) => (values[p.name] = v)"
    />
    <VSelect
      v-else-if="kind === 'select'"
      :id="id"
      size="sm"
      :options="selectOptions"
      :model-value="str"
      placeholder="—"
      @update:model-value="(v: string) => emit('select', p.name, v)"
    />
    <VNumberInput
      v-else-if="kind === 'number'"
      :id="id"
      size="sm"
      :model-value="num"
      interaction="default"
      @update:model-value="(v: number | null) => emit('number', p.name, v)"
    />
    <div v-else-if="kind === 'json'" class="ctl__json">
      <textarea
        :id="id"
        v-model="jsonDrafts[p.name]"
        rows="4"
        spellcheck="false"
        :aria-invalid="jsonErrors[p.name] || undefined"
        @blur="emit('json', p.name)"
      />
      <small v-if="jsonErrors[p.name]">JSON inválido</small>
    </div>
    <template v-else>
      <input
        :id="id"
        class="ctl__input"
        :value="str"
        :list="listId"
        autocomplete="off"
        @input="emit('text', p.name, ($event.target as HTMLInputElement).value)"
      />
      <datalist v-if="listId" :id="listId">
        <option v-for="s in p.control.suggestions" :key="s" :value="s" />
      </datalist>
    </template>
  </div>
</template>

<style scoped>
.ctl {
  display: grid;
  gap: 6px;
  align-content: start;
  min-width: 0;
}
.ctl--json {
  grid-column: 1 / -1;
}
.ctl__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
}
.ctl__name {
  font: 500 12px/1.2 var(--site-mono);
  color: var(--site-text);
}
.ctl__type {
  font-size: 10.5px !important;
  border: 0 !important;
  background: transparent !important;
  color: var(--site-text-muted) !important;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 0 !important;
}
.ctl__input,
.ctl__json textarea {
  width: 100%;
  font: 13px/1.4 var(--site-mono);
  color: var(--v-color-text);
  background: var(--v-color-surface);
  border: 1px solid var(--v-color-border);
  border-radius: var(--v-radius-md, 8px);
  padding: 7px 10px;
  transition: border-color 0.15s, box-shadow 0.15s;
}
.ctl__json textarea {
  resize: vertical;
  font-size: 12px;
}
.ctl__input:focus,
.ctl__json textarea:focus {
  outline: none;
  border-color: var(--v-color-primary);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--v-color-primary-500) 22%, transparent);
}
.ctl__json textarea[aria-invalid='true'] {
  border-color: var(--v-color-error-strong);
}
.ctl__json small {
  color: var(--v-color-error-strong);
  font-size: 12px;
}
</style>
