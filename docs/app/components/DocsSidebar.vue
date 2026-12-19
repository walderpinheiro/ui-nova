<script setup lang="ts">
import type { VSidebarItem } from 'vueui-nova-kit'
import type { IndexEntry } from '~/composables/useDocsIndex'
import a2uiData from '~/generated/a2ui.json'

const a2uiVersion = a2uiData.package.version
const emit = defineEmits<{ navigate: [] }>()
const { byCategory, pathFor } = useDocsIndex()
const route = useRoute()

const collapsed = defineModel<boolean>('collapsed', { default: false })

const iaCategory = byCategory.find((c) => c.id === 'ia')

function pageItem(page: { title: string; to: string; icon?: string }, extra: Partial<VSidebarItem> = {}): VSidebarItem {
  return { value: page.to, label: page.title, href: page.to, icon: page.icon, ...extra }
}

function componentItem(entry: IndexEntry, children: VSidebarItem[] = []): VSidebarItem {
  const to = pathFor(entry)
  return {
    value: to,
    label: entry.name,
    href: to,
    defaultOpen: children.length ? true : undefined,
    children: children.length ? children : undefined,
  }
}

const items = computed<VSidebarItem[]>(() => {
  const guides: VSidebarItem = {
    value: 'guias',
    label: 'Guias',
    type: 'group',
    children: GUIDE_PAGES.map((g) => pageItem(g)),
  }

  const iaChildren: VSidebarItem[] = [
    ...IA_PAGES.map((g) => pageItem(g)),
  ]
  const iaComponents = iaCategory?.items ?? []
  if (iaComponents.length) {
    iaChildren.push({ value: 'ia-componentes', label: 'Componentes de IA', type: 'heading' })
    for (const e of iaComponents) iaChildren.push(componentItem(e))
  }
  iaChildren.push({ value: 'ia-a2ui', label: 'A2UI', type: 'heading' })
  A2UI_PAGES.forEach((g, i) => {
    iaChildren.push(pageItem(g, i === 0 ? { tag: a2uiVersion } : {}))
  })

  const ia: VSidebarItem = {
    value: 'ia',
    label: 'IA',
    type: 'group',
    children: iaChildren,
  }

  const categories = byCategory
    .filter((c) => c.id !== 'ia')
    .map((c) => {
      const childrenOf = (name: string) => c.items.filter((e) => e.navParent === name)
      const roots = c.items.filter((e) => !e.navParent)
      return {
        value: c.id,
        label: c.label,
        type: 'group' as const,
        children: roots.map((e) =>
          componentItem(
            e,
            childrenOf(e.name).map((k) => componentItem(k)),
          ),
        ),
      }
    })
    .filter((g) => g.children.length)

  return [guides, ia, ...categories]
})

/** Hosts estáticos costumam servir `/docs/`; as rotas da docs não têm barra final. */
function normalizePath(path: string) {
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path
}

const activeItem = computed(() => normalizePath(route.path))

function onSelect() {
  emit('navigate')
}

function onSidebarClick(event: MouseEvent) {
  const target = event.target as HTMLElement | null
  if (target?.closest('.v-sidebar__item-chevron-hit')) return
  const link = target?.closest('a')
  if (!link) return
  const href = link.getAttribute('href')
  if (!href || !href.startsWith('/')) return
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target === '_blank') return
  event.preventDefault()
  void navigateTo(href)
  emit('navigate')
}
</script>

<template>
  <div class="docs-vsidebar" @click.capture="onSidebarClick">
    <VSidebar
      v-model:collapsed="collapsed"
      :items="items"
      :active-item="activeItem"
      :accordion="false"
      :accordion-groups="false"
      :show-footer="false"
      brand-name="Nova UI"
      brand-icon="layers"
      search-placeholder="Filtrar…"
      search-shortcut=""
      width="100%"
      aria-label="Navegação da documentação"
      @select="onSelect"
    />
  </div>
</template>

<style scoped>
.docs-vsidebar {
  height: 100%;
  min-height: 0;
}
</style>
