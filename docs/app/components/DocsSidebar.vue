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

/** Ícones que o VSidebar resolve de fato (Keyline). */
const SECTION_ICON: Record<string, string> = {
  guias: 'book',
  ia: 'sparkle',
  'ia-componentes': 'bot',
  'ia-a2ui': 'globe',
  fundamentos: 'grid',
  acoes: 'integrations',
  formularios: 'file',
  selecao: 'sliders',
  navegacao: 'layers',
  layout: 'design',
  superficies: 'folder',
  overlays: 'inbox',
  feedback: 'bell',
  dados: 'database',
  graficos: 'chart',
  midia: 'users',
  composables: 'settings',
}

/** Hosts estáticos costumam servir `/docs/`; as rotas da docs não têm barra final. */
function normalizePath(path: string) {
  return path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path
}

const activeItem = computed(() => normalizePath(route.path))

function pageItem(page: { title: string; to: string; icon?: string }, extra: Partial<VSidebarItem> = {}): VSidebarItem {
  return { value: page.to, label: page.title, href: page.to, icon: page.icon, ...extra }
}

function componentItem(entry: IndexEntry, children: VSidebarItem[] = []): VSidebarItem {
  const to = pathFor(entry)
  return {
    value: to,
    label: entry.name,
    href: to,
    children: children.length ? children : undefined,
  }
}

function containsActive(item: VSidebarItem, path: string): boolean {
  if (item.value === path || item.href === path) return true
  return Boolean(item.children?.some((child) => containsActive(child, path)))
}

function withRouteOpen(item: VSidebarItem, path: string): VSidebarItem {
  if (!item.children?.length) return item
  const children = item.children.map((child) => withRouteOpen(child, path))
  return {
    ...item,
    children,
    defaultOpen: containsActive({ ...item, children }, path) ? true : undefined,
  }
}

const items = computed<VSidebarItem[]>(() => {
  const path = activeItem.value

  const guides: VSidebarItem = {
    value: 'guias',
    label: 'Guias',
    icon: SECTION_ICON.guias,
    children: GUIDE_PAGES.map((g) => pageItem(g)),
  }

  const iaChildren: VSidebarItem[] = IA_PAGES.map((g) => pageItem(g))
  const iaComponents = iaCategory?.items ?? []
  if (iaComponents.length) {
    iaChildren.push({
      value: 'ia-componentes',
      label: 'Componentes de IA',
      icon: SECTION_ICON['ia-componentes'],
      children: iaComponents.map((e) => componentItem(e)),
    })
  }
  iaChildren.push({
    value: 'ia-a2ui',
    label: 'A2UI',
    icon: SECTION_ICON['ia-a2ui'],
    tag: a2uiVersion,
    children: A2UI_PAGES.map((g) => pageItem(g)),
  })

  const ia: VSidebarItem = {
    value: 'ia',
    label: 'IA',
    icon: SECTION_ICON.ia,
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
        icon: SECTION_ICON[c.id] ?? c.icon ?? 'folder',
        children: roots.map((e) =>
          componentItem(
            e,
            childrenOf(e.name).map((k) => componentItem(k)),
          ),
        ),
      }
    })
    .filter((g) => g.children.length)

  return [guides, ia, ...categories].map((item) => withRouteOpen(item, path))
})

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
      search-shortcut="⌘K"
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

/* A docs pinta `a` com a cor de destaque e sublinha no hover; o VSidebar
   precisa manter o visual nativo dos itens, da pill do chevron e das linhas. */
.docs-vsidebar :deep(.v-sidebar a),
.docs-vsidebar :deep(.v-sidebar a:hover) {
  text-decoration: none;
}

.docs-vsidebar :deep(.v-sidebar) {
  width: 100%;
  height: 100%;
  max-height: 100%;
}
</style>
