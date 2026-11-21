/**
 * Amostras da galeria: um payload mínimo e realista para CADA componente do catálogo.
 * Usadas por scripts/gen-gallery.mjs (catalog/gallery.a2ui.json), pelos testes do pacote
 * (um teste por componente) e pela página de galeria da doc. Um componente sem amostra quebra o gerador.
 *
 * Formato: Nome → { components: [...], data?: {...} }. O componente raiz tem id "root".
 */
const T = (id, text, extra = {}) => ({ id, component: 'Text', text, ...extra })
const ev = (name, context) => ({ event: { name, ...(context ? { context } : {}) } })
const img = (seed, w = 480, h = 320) => `https://picsum.photos/seed/${seed}/${w}/${h}`

export const SAMPLES = {
  // ---------------------------------------------------------------- primitivos
  Text: { components: [T('root', 'Texto com **negrito**, *itálico* e `código`.', { variant: 'body' })] },
  Row: { components: [{ id: 'root', component: 'Row', gap: '3', children: ['a', 'b'] }, { id: 'a', component: 'Badge', text: 'Linha' }, { id: 'b', component: 'Badge', text: 'Horizontal', variant: 'subtle' }] },
  Column: { components: [{ id: 'root', component: 'Column', gap: '2', children: ['a', 'b'] }, T('a', 'Primeira linha'), T('b', 'Segunda linha', { tone: 'muted' })] },
  List: {
    components: [{ id: 'root', component: 'List', dividers: true, children: { componentId: 'item', path: '/itens' } }, T('item', { '@path': 'nome' })],
    data: { itens: [{ nome: 'Item 1' }, { nome: 'Item 2' }, { nome: 'Item 3' }] },
  },
  Divider: { components: [{ id: 'root', component: 'Column', children: ['a', 'd', 'b'] }, T('a', 'Acima'), { id: 'd', component: 'Divider' }, T('b', 'Abaixo')] },
  Image: { components: [{ id: 'root', component: 'Image', url: img('ui-nova'), alt: 'Paisagem de exemplo', radius: '12', aspectRatio: '16:9' }] },

  // ---------------------------------------------------------------- fundamentos e ações
  Icon: { components: [{ id: 'root', component: 'Icon', icon: 'check' }] },
  Kbd: { components: [{ id: 'root', component: 'Kbd', keys: ['Ctrl', 'K'] }] },
  Badge: { components: [{ id: 'root', component: 'Badge', text: 'Novo', variant: 'subtle' }] },
  Tag: { components: [{ id: 'root', component: 'Tag', text: 'Design', action: ev('tag.clicar') }] },
  Button: { components: [{ id: 'root', component: 'Button', variant: 'primary', child: 'txt', action: ev('botao.clicar') }, T('txt', 'Salvar')] },
  ActionList: {
    components: [{
      id: 'root', component: 'ActionList', selectAction: ev('acao.escolher'),
      sections: [{ id: 'conta', label: 'Conta', items: [{ value: 'perfil', label: 'Perfil', icon: 'user' }, { value: 'sair', label: 'Sair' }] }],
    }],
  },
  DropdownMenu: {
    components: [{ id: 'root', component: 'DropdownMenu', label: 'Ações', value: { '@path': '/escolha' }, selectAction: ev('menu.escolher'), items: [{ value: 'editar', label: 'Editar' }, { value: 'duplicar', label: 'Duplicar' }, { value: 'excluir', label: 'Excluir', destructive: true }] }],
    data: { escolha: '' },
  },

  // ---------------------------------------------------------------- formulários
  TextInput: { components: [{ id: 'root', component: 'TextInput', label: 'Nome', placeholder: 'Seu nome', value: { '@path': '/nome' } }], data: { nome: 'Ana' } },
  Textarea: { components: [{ id: 'root', component: 'Textarea', label: 'Descrição', value: { '@path': '/texto' } }], data: { texto: 'Linha de exemplo.' } },
  NumberInput: { components: [{ id: 'root', component: 'NumberInput', label: 'Quantidade', value: { '@path': '/qtd' } }], data: { qtd: 3 } },
  SearchField: {
    components: [{ id: 'root', component: 'SearchField', label: 'Buscar', placeholder: 'Buscar clientes', value: { '@path': '/busca' }, searchAction: ev('busca.enviar', { termo: { '@path': '/busca' } }) }],
    data: { busca: '' },
  },
  TagInput: { components: [{ id: 'root', component: 'TagInput', placeholder: 'Adicionar tag', value: { '@path': '/tags' } }], data: { tags: ['vue', 'a2ui'] } },
  PasswordInput: { components: [{ id: 'root', component: 'PasswordInput', label: 'Senha', value: { '@path': '/senha' } }], data: { senha: '' }, sensitive: true },
  OtpInput: { components: [{ id: 'root', component: 'OtpInput', length: 6, value: { '@path': '/codigo' } }], data: { codigo: '' }, sensitive: true },
  Select: {
    components: [{ id: 'root', component: 'Select', label: 'Categoria', value: { '@path': '/cat' }, options: [{ value: 'acesso', label: 'Acesso' }, { value: 'cobranca', label: 'Cobrança' }] }],
    data: { cat: 'acesso' },
  },
  RadioGroup: {
    components: [{ id: 'root', component: 'RadioGroup', label: 'Plano', value: { '@path': '/plano' }, options: [{ value: 'mensal', label: 'Mensal' }, { value: 'anual', label: 'Anual', description: '2 meses grátis' }] }],
    data: { plano: 'anual' },
  },
  Checkbox: { components: [{ id: 'root', component: 'Checkbox', label: 'Aceito os termos', value: { '@path': '/ok' } }], data: { ok: true } },
  Switch: { components: [{ id: 'root', component: 'Switch', label: 'Notificações', value: { '@path': '/on' } }], data: { on: true } },
  Slider: { components: [{ id: 'root', component: 'Slider', value: { '@path': '/vol' }, min: 0, max: 100, '@accessibility': { label: 'Volume' } }], data: { vol: 40 } },
  DatePicker: { components: [{ id: 'root', component: 'DatePicker', label: 'Data', value: { '@path': '/data' } }], data: { data: '2026-11-15' } },
  DateRangePicker: { components: [{ id: 'root', component: 'DateRangePicker', label: 'Período', value: { '@path': '/periodo' } }], data: { periodo: { start: '2026-11-01', end: '2026-11-15' } } },
  TimeRange: { components: [{ id: 'root', component: 'TimeRange', start: { '@path': '/ini' }, end: { '@path': '/fim' } }], data: { ini: '09:00', fim: '10:30' } },
  ColorPicker: { components: [{ id: 'root', component: 'ColorPicker', label: 'Cor do tema', value: { '@path': '/cor' } }], data: { cor: '#6d5efc' } },
  SegmentedControl: {
    components: [{ id: 'root', component: 'SegmentedControl', value: { '@path': '/vis' }, options: [{ value: 'lista', label: 'Lista' }, { value: 'grade', label: 'Grade' }] }],
    data: { vis: 'lista' },
  },

  // ---------------------------------------------------------------- navegação
  Tabs: {
    components: [{ id: 'root', component: 'Tabs', value: { '@path': '/aba' }, tabs: [{ value: 'a', label: 'Resumo', child: 'ta' }, { value: 'b', label: 'Detalhes', child: 'tb' }] }, T('ta', 'Conteúdo do resumo.'), T('tb', 'Conteúdo dos detalhes.')],
    data: { aba: 'a' },
  },
  Stepper: {
    components: [{ id: 'root', component: 'Stepper', value: { '@path': '/passo' }, steps: [{ value: 'dados', label: 'Dados' }, { value: 'pagamento', label: 'Pagamento' }, { value: 'fim', label: 'Concluir' }] }],
    data: { passo: 'pagamento' },
  },
  Breadcrumb: { components: [{ id: 'root', component: 'Breadcrumb', navigateAction: ev('nav.ir'), items: [{ label: 'Início' }, { label: 'Clientes' }, { label: 'Atlas Logística' }] }] },
  Pagination: { components: [{ id: 'root', component: 'Pagination', total: 120, value: { '@path': '/pagina' }, pageSize: { '@path': '/tamanho' } }], data: { pagina: 2, tamanho: 10 } },
  TreeNavigation: {
    components: [{
      id: 'root', component: 'TreeNavigation', value: { '@path': '/ativo' }, expanded: { '@path': '/abertos' }, selectAction: ev('arvore.escolher'),
      items: [{ key: 'src', label: 'src', children: [{ key: 'app', label: 'App.vue' }, { key: 'main', label: 'main.ts' }] }, { key: 'pkg', label: 'package.json' }],
    }],
    data: { ativo: 'app', abertos: ['src'] },
  },

  // ---------------------------------------------------------------- superfícies e layout
  Card: { components: [{ id: 'root', component: 'Card', title: 'Plano Pro', description: 'Tudo do básico e mais.', child: 'c' }, T('c', 'R$ 49/mês')] },
  Section: { components: [{ id: 'root', component: 'Section', title: 'Seção', description: 'Agrupa conteúdo relacionado.', child: 'c' }, T('c', 'Conteúdo da seção.')] },
  Panel: { components: [{ id: 'root', component: 'Panel', title: 'Painel', expanded: { '@path': '/aberto' }, child: 'c' }, T('c', 'Conteúdo do painel.')], data: { aberto: true } },
  CardGrid: { components: [{ id: 'root', component: 'CardGrid', children: ['c1', 'c2'] }, { id: 'c1', component: 'Card', title: 'Um', child: 't1' }, { id: 'c2', component: 'Card', title: 'Dois', child: 't2' }, T('t1', 'Primeiro'), T('t2', 'Segundo')] },
  AutoLayoutGrid: { components: [{ id: 'root', component: 'AutoLayoutGrid', minItemWidth: 120, children: ['i1', 'i2', 'i3'] }, { id: 'i1', component: 'AutoLayoutGridItem', child: 't1' }, { id: 'i2', component: 'AutoLayoutGridItem', child: 't2' }, { id: 'i3', component: 'AutoLayoutGridItem', child: 't3' }, T('t1', 'A'), T('t2', 'B'), T('t3', 'C')] },
  AutoLayoutGridItem: { components: [{ id: 'root', component: 'AutoLayoutGrid', children: ['i1'] }, { id: 'i1', component: 'AutoLayoutGridItem', child: 't1', action: ev('grade.item') }, T('t1', 'Item da grade')] },
  MasonryGrid: { components: [{ id: 'root', component: 'MasonryGrid', children: ['m1', 'm2'] }, { id: 'm1', component: 'MasonryItem', title: 'Montanha', category: 'Natureza', child: 'i1' }, { id: 'm2', component: 'MasonryItem', title: 'Cidade', category: 'Urbano', child: 'i2' }, { id: 'i1', component: 'Image', url: img('montanha', 320, 400), alt: 'Montanha' }, { id: 'i2', component: 'Image', url: img('cidade', 320, 220), alt: 'Cidade' }] },
  MasonryItem: { components: [{ id: 'root', component: 'MasonryGrid', children: ['m1'] }, { id: 'm1', component: 'MasonryItem', title: 'Praia', category: 'Viagem', child: 'i1', action: ev('galeria.abrir') }, { id: 'i1', component: 'Image', url: img('praia', 320, 240), alt: 'Praia' }] },
  DashboardRow: {
    components: [
      { id: 'root', component: 'DashboardRow', variant: 'split', title: 'Análise do produto', subtitle: 'Últimos 30 dias', wrap: true, divider: true, actions: ['filtros', 'exportar'] },
      { id: 'filtros', component: 'Button', variant: 'secondary', size: 'sm', child: 'tf', action: ev('dashboard.filtrar') },
      { id: 'exportar', component: 'Button', size: 'sm', child: 'te', action: ev('dashboard.exportar') },
      T('tf', 'Filtros'),
      T('te', 'Exportar'),
    ],
  },
  DashboardColumn: {
    components: [
      { id: 'root', component: 'DashboardColumn', title: 'Visão geral', variant: 'collapsible', collapsed: { '@path': '/recolhida' }, menu: true, menuAction: ev('coluna.menu'), children: ['k1', 'k2'] },
      { id: 'k1', component: 'StatCard', label: 'Usuários', value: '12.486', delta: '+12%', size: 'sm' },
      { id: 'k2', component: 'StatCard', label: 'Sessões', value: '8.421', delta: '+8%', size: 'sm' },
    ],
    data: { recolhida: false },
  },
  WidgetCell: {
    components: [
      { id: 'root', component: 'Row', gap: '4', wrap: true, children: ['w1', 'w2'] },
      { id: 'w1', component: 'WidgetCell', title: 'Receita total', subtitle: 'Este mês', icon: 'wallet', value: 'R$ 24.780', delta: '+12%', deltaCaption: 'vs. mês passado', size: 'small', menu: true, menuAction: ev('widget.menu'), footerLabel: 'Ver detalhes', footerAction: ev('widget.detalhes'), updatedLabel: 'Atualizado há 2 min' },
      { id: 'w2', component: 'WidgetCell', variant: 'list', title: 'Mais vendidos', size: 'small', items: [{ label: 'VueUI Pro', value: 482 }, { label: 'Nova Icons', value: 320 }, { label: 'UI Templates', value: 287 }] },
    ],
  },
  ThumbnailGrid: {
    components: [{
      id: 'root', component: 'ThumbnailGrid', selection: 'multiple', selected: { '@path': '/escolhidos' }, actions: true, action: ev('arquivo.abrir'), itemAction: ev('arquivo.acao'),
      items: [
        { id: 'montanhas', label: 'montanhas.jpg', meta: '2,4 MB', src: img('montanhas', 240, 240), alt: 'Montanhas' },
        { id: 'praia', label: 'praia.jpg', meta: '1,8 MB', src: img('praia', 240, 240), alt: 'Praia' },
        { id: 'guia', label: 'guia-da-marca.pdf', meta: '4,2 MB', fileType: 'pdf' },
        { id: 'planilha', label: 'orcamento.xlsx', meta: '1,3 MB' },
      ],
    }],
    data: { escolhidos: ['praia'] },
  },
  Accordion: { components: [{ id: 'root', component: 'Accordion', value: { '@path': '/abertos' }, children: ['q1', 'q2'] }, { id: 'q1', component: 'AccordionItem', value: 'q1', title: 'Como funciona?', child: 'a1' }, { id: 'q2', component: 'AccordionItem', value: 'q2', title: 'Quanto custa?', child: 'a2' }, T('a1', 'O agente envia JSON; a surface renderiza.'), T('a2', 'Nada além da lib.')], data: { abertos: ['q1'] } },
  AccordionItem: { components: [{ id: 'root', component: 'Accordion', children: ['q1'] }, { id: 'q1', component: 'AccordionItem', value: 'q1', title: 'Pergunta', child: 'a1' }, T('a1', 'Resposta.')] },
  Modal: { components: [{ id: 'root', component: 'Modal', title: 'Confirmar', open: { '@path': '/aberto' }, confirmText: 'Confirmar', cancelText: 'Cancelar', child: 'c', confirmAction: ev('modal.confirmar') }, T('c', 'Deseja continuar?')], data: { aberto: false } },
  Sheet: { components: [{ id: 'root', component: 'Sheet', title: 'Filtros', open: { '@path': '/aberto' }, child: 'c', closeAction: ev('sheet.fechar') }, T('c', 'Conteúdo lateral.')], data: { aberto: false } },
  Drawer: { components: [{ id: 'root', component: 'Drawer', title: 'Detalhes', open: { '@path': '/aberto' }, child: 'c', closeAction: ev('drawer.fechar') }, T('c', 'Conteúdo da gaveta.')], data: { aberto: false } },
  Tooltip: { components: [{ id: 'root', component: 'Tooltip', content: 'Copia o link', child: 'b' }, { id: 'b', component: 'Button', variant: 'secondary', child: 'bt', action: ev('link.copiar') }, T('bt', 'Copiar')] },

  // ---------------------------------------------------------------- feedback e status
  Alert: { components: [{ id: 'root', component: 'Alert', variant: 'success', title: 'Salvo', description: 'As alterações foram salvas.' }] },
  Banner: { components: [{ id: 'root', component: 'Banner', title: 'Manutenção hoje às 22h', description: 'O sistema fica fora do ar por 10 minutos.', open: { '@path': '/aberto' }, closable: true, closeAction: ev('banner.fechar') }], data: { aberto: true } },
  Toast: { components: [{ id: 'root', component: 'Toast', message: 'Link copiado', variant: 'success', duration: 0, open: { '@path': '/aberto' } }], data: { aberto: true } },
  NotificationItem: { components: [{ id: 'root', component: 'NotificationItem', title: 'Novo comentário', preview: 'Ana comentou no chamado SUP-20931.', time: 'há 2 min', unread: { '@path': '/naoLida' }, action: ev('notificacao.abrir') }], data: { naoLida: true } },
  Progress: { components: [{ id: 'root', component: 'Progress', value: 64, label: 'Importando' }] },
  Spinner: { components: [{ id: 'root', component: 'Spinner' }] },
  Skeleton: { components: [{ id: 'root', component: 'Skeleton' }] },
  EmptyState: { components: [{ id: 'root', component: 'EmptyState', title: 'Nada por aqui', description: 'Crie o primeiro item para começar.' }] },
  StatusMark: { components: [{ id: 'root', component: 'StatusMark', state: 'success', label: 'Operacional' }] },
  AgentChip: { components: [{ id: 'root', component: 'AgentChip', label: 'Pesquisando', status: 'pending' }] },
  ThoughtLine: { components: [{ id: 'root', component: 'ThoughtLine', steps: [{ id: 's1', label: 'Lendo o pedido' }, { id: 's2', label: 'Consultando o catálogo' }] }] },

  // ---------------------------------------------------------------- dados e gráficos
  StatCard: { components: [{ id: 'root', component: 'StatCard', stats: [{ label: 'Mês', value: 'R$ 1,8 mi', color: 'success' }, { label: 'Meta', value: 'R$ 2 mi' }] }] },
  DescriptionList: { components: [{ id: 'root', component: 'DescriptionList', items: [{ label: 'Cliente', value: 'Atlas Logística' }, { label: 'Plano', value: 'Pro' }] }] },
  Timeline: { components: [{ id: 'root', component: 'Timeline', items: [{ id: 't1', title: 'Pedido criado', time: '09:12', state: 'complete' }, { id: 't2', title: 'Em análise', time: '09:40', state: 'current' }] }] },
  BarList: { components: [{ id: 'root', component: 'BarList', items: [{ label: 'Orgânico', value: 420 }, { label: 'Pago', value: 280 }, { label: 'Indicação', value: 90 }] }] },
  BarChart: { components: [{ id: 'root', component: 'BarChart', data: [{ label: 'Jan', value: 12 }, { label: 'Fev', value: 18 }, { label: 'Mar', value: 9 }] }] },
  FunnelChart: { components: [{ id: 'root', component: 'FunnelChart', stages: [{ label: 'Visitas', value: 1000 }, { label: 'Cadastros', value: 320 }, { label: 'Compras', value: 80 }] }] },
  DiffStat: { components: [{ id: 'root', component: 'DiffStat', additions: 120, deletions: 34 }] },
  DateTile: { components: [{ id: 'root', component: 'DateTile', date: '2026-11-15' }] },
  FlowPath: { components: [{ id: 'root', component: 'FlowPath', nodes: [{ id: 'a', title: 'Pedido' }, { id: 'b', title: 'Pagamento' }, { id: 'c', title: 'Entrega' }], edges: [{ label: '98%', status: 'success' }, { label: '91%', status: 'warning' }] }] },
  Table: {
    components: [{ id: 'root', component: 'Table', columns: [{ key: 'nome', label: 'Cliente' }, { key: 'plano', label: 'Plano' }], rows: [{ id: 'r1', nome: 'Atlas Logística', plano: 'Pro' }, { id: 'r2', nome: 'Beta Foods', plano: 'Básico' }], rowAction: ev('linha.abrir') }],
  },

  // ---------------------------------------------------------------- mídia e pessoas
  Avatar: { components: [{ id: 'root', component: 'Avatar', initials: 'AS', alt: 'Ana Souza' }] },
  GroupAvatar: { components: [{ id: 'root', component: 'GroupAvatar', members: [{ initials: 'AS', alt: 'Ana' }, { initials: 'BR', alt: 'Bruno' }, { initials: 'CL', alt: 'Clara' }] }] },
  ImageGallery: {
    components: [{ id: 'root', component: 'ImageGallery', selected: { '@path': '/sel' }, images: [{ src: img('g1', 320, 240), alt: 'Foto 1' }, { src: img('g2', 320, 240), alt: 'Foto 2' }, { src: img('g3', 320, 240), alt: 'Foto 3' }] }],
    data: { sel: [] },
  },
}
