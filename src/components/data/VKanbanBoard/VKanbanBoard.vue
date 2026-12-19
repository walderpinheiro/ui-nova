<script lang="ts">
let kanbanSeq = 0
</script>

<script setup lang="ts">
import plusIcon from '@iconify-icons/keyline-icons/plus'
import moreIcon from '@iconify-icons/keyline-icons/more-horizontal'
import calendarIcon from '@iconify-icons/keyline-icons/calendar'
import listIcon from '@iconify-icons/keyline-icons/list'
import doneIcon from '@iconify-icons/keyline-icons/circle-check-fill'
import { VIcon } from '../../primitives/VIcon'
import { VAvatar } from '../../images/VAvatar'
import { VButton } from '../../form/VButton'
import { VBadge } from '../../feedback/VBadge'
import { VProgress } from '../../feedback/VProgress'
import { VTag } from '../../primitives/VTag'
import { useVKanbanBoard } from './useVKanbanBoard'
import type { VKanbanBoardEmits, VKanbanBoardProps } from './VKanbanBoard.types'
import './VKanbanBoard.scss'

const props = withDefaults(defineProps<VKanbanBoardProps>(), {
  draggable: true,
  addable: true,
  addLabel: 'Add task',
  size: 'md',
})

const emit = defineEmits<VKanbanBoardEmits>()
const vm = useVKanbanBoard(props, emit)

// O item que sai vira `position: absolute`; num container flex ele pularia para o início.
// Fixamos a caixa atual antes de sair para ele sumir no lugar enquanto os vizinhos deslizam (FLIP).
function pinLeaving(el: Element) {
  const node = el as HTMLElement
  node.style.left = `${node.offsetLeft}px`
  node.style.top = `${node.offsetTop}px`
  node.style.width = `${node.offsetWidth}px`
}
const uid = `v-kanban-${++kanbanSeq}`
</script>

<template>
  <div v-bind="vm.rootAttrs.value" role="region" :aria-label="ariaLabel ?? 'Board'">
    <section
      v-for="column in vm.columns.value"
      :key="column.id"
      class="v-kanban__column"
      :aria-labelledby="`${uid}-col-${column.id}`"
      data-test-id="v-kanban-column"
      :data-column="column.id"
    >
      <header class="v-kanban__column-header">
        <span v-if="column.icon" class="v-kanban__column-icon" :style="{ color: column.color }" aria-hidden="true">
          <VIcon :icon="column.icon" size="sm" />
        </span>
        <h3 :id="`${uid}-col-${column.id}`" class="v-kanban__column-title">{{ column.title }}</h3>
        <VBadge
          variant="neutral"
          size="sm"
          class="v-kanban__column-count"
          :count="column.items.length"
          :aria-label="`${column.items.length} items`"
        />
        <span class="v-kanban__column-actions">
          <VButton
            v-if="addable"
            variant="icon"
            size="sm"
            :aria-label="`${addLabel} to ${column.title}`"
            @click="emit('add', column.id)"
          >
            <template #icon><VIcon :icon="plusIcon" size="sm" /></template>
          </VButton>
          <VButton
            variant="icon"
            size="sm"
            :aria-label="`${column.title} options`"
            @click="emit('column-menu', column.id)"
          >
            <template #icon><VIcon :icon="moreIcon" size="sm" /></template>
          </VButton>
        </span>
      </header>

      <!-- TransitionGroup: ao soltar ou mover pelo teclado, o cartão assenta e os vizinhos deslizam (FLIP) em vez de pular. -->
      <TransitionGroup
        tag="ul"
        name="v-kanban-card"
        class="v-kanban__list"
        @before-leave="pinLeaving"
        :class="{ 'v-kanban__list--over': vm.dropTarget.value?.columnId === column.id }"
        @dragover="vm.onDragOver($event, column.id)"
        @drop="vm.onDrop($event, column.id)"
      >
        <template v-for="item in column.items" :key="item.id">
          <li v-if="vm.dropLineBefore(column, item)" class="v-kanban__drop-line" aria-hidden="true" />
          <li
            class="v-kanban__card"
            :class="{ 'v-kanban__card--dragging': vm.draggingId.value === item.id, 'v-kanban__card--done': item.done }"
            :draggable="draggable"
            tabindex="0"
            :data-kanban-card="String(item.id)"
            :aria-describedby="draggable ? `${uid}-hint` : undefined"
            data-test-id="v-kanban-card"
            @dragstart="vm.onDragStart($event, item)"
            @dragend="vm.onDragEnd"
            @click="emit('item-click', item, column)"
            @keydown="vm.onCardKeydown($event, item, column)"
          >
            <slot name="card" :item="item" :column="column">
              <div v-if="item.tags?.length" class="v-kanban__tags">
                <VTag
                  v-for="tag in item.tags"
                  :key="tag.label"
                  class="v-kanban__tag"
                  size="sm"
                  variant="outline"
                  :interactive="false"
                >
                  <template #icon><span class="v-kanban__tag-dot" :style="{ background: tag.color }" /></template>
                  {{ tag.label }}
                </VTag>
              </div>
              <p class="v-kanban__card-title">
                <VIcon v-if="item.done" class="v-kanban__done-mark" :icon="doneIcon" size="sm" aria-label="Done" />
                {{ item.title }}
              </p>
              <div v-if="item.progress" class="v-kanban__progress">
                <VIcon :icon="listIcon" size="sm" aria-hidden="true" />
                <span>{{ item.progress.done }}/{{ item.progress.total }}</span>
                <VProgress
                  class="v-kanban__progress-bar"
                  size="sm"
                  :value="item.progress.total ? (item.progress.done / item.progress.total) * 100 : 0"
                  :label="false"
                  :aria-label="`${item.progress.done} of ${item.progress.total} done`"
                />
              </div>
              <div class="v-kanban__card-footer">
                <span v-if="item.code" class="v-kanban__code">{{ item.code }}</span>
                <span
                  v-if="item.priority !== undefined"
                  class="v-kanban__priority"
                  :data-level="item.priority"
                  role="img"
                  :aria-label="`Priority ${item.priority} of 3`"
                >
                  <span v-for="bar in 3" :key="bar" class="v-kanban__priority-bar" :class="{ 'is-on': bar <= item.priority }" />
                </span>
                <span v-if="item.due" class="v-kanban__due" :class="`v-kanban__due--${item.dueTone ?? 'default'}`">
                  <VIcon :icon="calendarIcon" size="sm" aria-hidden="true" />
                  {{ item.due }}
                </span>
                <VAvatar
                  v-if="item.assignee"
                  class="v-kanban__assignee"
                  size="xs"
                  :src="item.assignee.src"
                  :initials="item.assignee.initials"
                  :alt="item.assignee.name"
                  :aria-label="item.assignee.name"
                />
              </div>
            </slot>
          </li>
        </template>
        <li v-if="vm.dropLineBefore(column, null)" key="v-kanban-drop-end" class="v-kanban__drop-line" aria-hidden="true" />
        <li v-if="addable" key="v-kanban-add-row" class="v-kanban__add-row">
          <VButton variant="ghost" size="sm" class="v-kanban__add" @click="emit('add', column.id)">
            <template #icon><VIcon :icon="plusIcon" size="sm" aria-hidden="true" /></template>
            {{ addLabel }}
          </VButton>
        </li>
      </TransitionGroup>
    </section>

    <p :id="`${uid}-hint`" class="v-kanban__sr">Use Alt plus arrow keys to move a card between columns or reorder it.</p>
    <p class="v-kanban__sr" aria-live="polite" data-test-id="v-kanban-live">{{ vm.announcement.value }}</p>
  </div>
</template>
