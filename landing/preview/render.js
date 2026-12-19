/* Templates pré-compilados (fonte: src/*.html). Gerado por build.mjs; não edite à mão. */
window.__tpl = {};

window.__tpl.landing = function (Vue) {
const _Vue = Vue
const { createVNode: _createVNode, createElementVNode: _createElementVNode, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = {
  ref: "landing",
  class: "landing"
}
const _hoisted_2 = { class: "announce" }
const _hoisted_3 = { id: "conteudo" }
const _hoisted_4 = {
  class: "hero",
  "aria-labelledby": "hero-title",
  "data-pointer": ""
}
const _hoisted_5 = { class: "hero__copy site-wrap" }
const _hoisted_6 = {
  id: "hero-title",
  class: "hero__title"
}
const _hoisted_7 = { class: "word" }
const _hoisted_8 = {
  class: "hero__ctas up",
  style: {"--d":"480ms"}
}
const _hoisted_9 = {
  class: "chip up",
  style: {"--d":"540ms"}
}
const _hoisted_10 = ["aria-label", "onClick"]
const _hoisted_11 = {
  class: "float__card",
  "data-hover-pause": ""
}
const _hoisted_12 = {
  class: "float f-deploy",
  style: {"--rot":"1.5deg","--i":"2","--depth":"5","--fx":"-32px"},
  "data-ambient": "deploy"
}
const _hoisted_13 = {
  class: "float__card",
  "data-hover-pause": ""
}
const _hoisted_14 = { class: "f-deploy__head" }
const _hoisted_15 = { class: "f-deploy__status" }
const _hoisted_16 = {
  class: "float__card",
  "data-hover-pause": ""
}
const _hoisted_17 = { class: "f-tags__row" }
const _hoisted_18 = { class: "f-tags__row" }
const _hoisted_19 = {
  class: "float__card",
  "data-hover-pause": ""
}
const _hoisted_20 = { class: "f-tabs__body" }
const _hoisted_21 = {
  class: "float__card",
  "data-hover-pause": ""
}
const _hoisted_22 = { class: "f-chart__head" }
const _hoisted_23 = { class: "f-chart__value" }
const _hoisted_24 = {
  class: "float__card",
  "data-hover-pause": ""
}
const _hoisted_25 = { class: "f-quota__head" }
const _hoisted_26 = { class: "f-quota__value" }
const _hoisted_27 = { class: "f-quota__note" }
const _hoisted_28 = ["aria-pressed", "onClick"]
const _hoisted_29 = {
  key: 0,
  viewBox: "0 0 24 24",
  width: "14",
  height: "14",
  "aria-hidden": "true"
}
const _hoisted_30 = {
  key: 1,
  viewBox: "0 0 24 24",
  width: "14",
  height: "14",
  "aria-hidden": "true"
}
const _hoisted_31 = {
  class: "specs site-wrap",
  "aria-label": "A biblioteca em números",
  "data-reveal": "stats"
}
const _hoisted_32 = { class: "specs__grid" }
const _hoisted_33 = {
  class: "features site-wrap",
  "aria-labelledby": "features-title"
}
const _hoisted_34 = {
  class: "feat",
  "data-reveal": "motion",
  "data-ambient": "motion"
}
const _hoisted_35 = { class: "feat__grid" }
const _hoisted_36 = { class: "feat__text" }
const _hoisted_37 = { class: "feat__demo" }
const _hoisted_38 = { class: "demo-card" }
const _hoisted_39 = { class: "demo-card__head" }
const _hoisted_40 = { class: "lane__name" }
const _hoisted_41 = { class: "lane__track" }
const _hoisted_42 = { class: "lane__ms" }
const _hoisted_43 = { class: "demo-card__meta" }
const _hoisted_44 = { class: "demo-card__row" }
const _hoisted_45 = {
  class: "feat feat--rev",
  "data-reveal": "themes"
}
const _hoisted_46 = { class: "feat__grid" }
const _hoisted_47 = { class: "feat__text" }
const _hoisted_48 = { class: "feat__demo" }
const _hoisted_49 = ["data-theme", "inert", "aria-hidden"]
const _hoisted_50 = { class: "split__head" }
const _hoisted_51 = { class: "split__attr" }
const _hoisted_52 = { class: "split__actions" }
const _hoisted_53 = ["aria-valuenow", "aria-valuetext", "onPointerdown", "onPointermove", "onPointerup", "onPointercancel", "onKeydown"]
const _hoisted_54 = {
  class: "feat",
  "data-reveal": "a11y",
  "data-ambient": "a11y"
}
const _hoisted_55 = { class: "feat__grid" }
const _hoisted_56 = { class: "feat__text" }
const _hoisted_57 = { class: "feat__demo" }
const _hoisted_58 = {
  class: "demo-card",
  "data-hover-pause": ""
}
const _hoisted_59 = { class: "demo-card__note" }
const _hoisted_60 = { key: "teclado" }
const _hoisted_61 = { key: "leitor" }
const _hoisted_62 = { key: "motion" }
const _hoisted_63 = {
  class: "feat feat--rev",
  "data-reveal": "nav",
  "data-ambient": "nav"
}
const _hoisted_64 = { class: "feat__grid" }
const _hoisted_65 = { class: "feat__text" }
const _hoisted_66 = { class: "feat__demo" }
const _hoisted_67 = {
  class: "nav-demo",
  "data-hover-pause": ""
}
const _hoisted_68 = {
  class: "install site-wrap",
  "aria-labelledby": "install-title",
  "data-reveal": "install"
}
const _hoisted_69 = { class: "install__grid" }
const _hoisted_70 = { class: "install__copy" }
const _hoisted_71 = { class: "install__ctas" }
const _hoisted_72 = { class: "install__code" }
const _hoisted_73 = { class: "foot" }
const _hoisted_74 = { class: "site-wrap foot__inner" }
const _hoisted_75 = { class: "foot__brand" }
const _hoisted_76 = {
  class: "foot__cols",
  "aria-label": "Rodapé"
}
const _hoisted_77 = { class: "site-wrap foot__base" }
const _hoisted_78 = {
  class: "lab",
  role: "group",
  "aria-label": "Controles da prévia"
}
const _hoisted_79 = ["onClick"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, createTextVNode: _createTextVNode, resolveComponent: _resolveComponent, withCtx: _withCtx, createVNode: _createVNode, renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, normalizeStyle: _normalizeStyle, normalizeClass: _normalizeClass, Transition: _Transition, createCommentVNode: _createCommentVNode, vShow: _vShow, withDirectives: _withDirectives } = _Vue

    const _component_DocLink = _resolveComponent("DocLink")
    const _component_SiteHeader = _resolveComponent("SiteHeader")
    const _component_VButton = _resolveComponent("VButton")
    const _component_VSelect = _resolveComponent("VSelect")
    const _component_VTimeline = _resolveComponent("VTimeline")
    const _component_VBadge = _resolveComponent("VBadge")
    const _component_VTag = _resolveComponent("VTag")
    const _component_VTabs = _resolveComponent("VTabs")
    const _component_VSegmentedControl = _resolveComponent("VSegmentedControl")
    const _component_VBarChart = _resolveComponent("VBarChart")
    const _component_VProgress = _resolveComponent("VProgress")
    const _component_VSwitch = _resolveComponent("VSwitch")
    const _component_VKbd = _resolveComponent("VKbd")
    const _component_VSidebar = _resolveComponent("VSidebar")
    const _component_CodeBlock = _resolveComponent("CodeBlock")
    const _component_SiteLogo = _resolveComponent("SiteLogo")

    return (_openBlock(), _createElementBlock("div", _hoisted_1, [
      _cache[74] || (_cache[74] = _createElementVNode("a", {
        class: "skip",
        href: "#conteudo"
      }, "Pular para o conteúdo", -1)),
      _createElementVNode("div", _hoisted_2, [_createElementVNode("span", null, "vueui-nova-kit " + _toDisplayString(version) + " · " + _toDisplayString(componentTotal) + " componentes e " + _toDisplayString(moduleTotal) + " composables", 1), _createVNode(_component_DocLink, {
        to: "/docs/ia",
        class: "announce__link"
      }, {
        default: _withCtx(() => [...(_cache[0] || (_cache[0] = [_createTextVNode("Seção de IA e A2UI", -1)]))]),
        _: 1
      })]),
      _createVNode(_component_SiteHeader),
      _createElementVNode("main", _hoisted_3, [
        _createElementVNode("section", _hoisted_4, [_createElementVNode("div", _hoisted_5, [
          _cache[6] || (_cache[6] = _createElementVNode("p", {
            class: "hero__kicker up",
            style: {"--d":"0ms"}
          }, "Biblioteca de componentes para Vue 3", -1)),
          _createElementVNode("h1", _hoisted_6, [_cache[1] || (_cache[1] = _createElementVNode("span", { class: "visually-hidden" }, "Componentes Vue 3 com motion de fábrica.", -1)), (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(titleLines, (line, l) => {
            return (_openBlock(), _createElementBlock("span", {
              key: l,
              class: _normalizeClass(["hero__line", { 'hero__line--accent': l === 1 }]),
              "aria-hidden": "true"
            }, [(_openBlock(true), _createElementBlock(_Fragment, null, _renderList(line, (word, w) => {
              return (_openBlock(), _createElementBlock(_Fragment, { key: word }, [_createElementVNode("span", _hoisted_7, [_createElementVNode("span", {
                class: "word__in",
                style: _normalizeStyle({ '--i': l * 3 + w })
              }, _toDisplayString(word), 5)]), _createTextVNode(_toDisplayString(' '), 1)], 64))
            }), 128))], 2))
          }), 128))]),
          _cache[7] || (_cache[7] = _createElementVNode("p", {
            class: "hero__sub up",
            style: {"--d":"420ms"}
          }, " Seletores, abas, gráficos e outros 100 componentes com teclado, tema claro e escuro e durações em tokens. Para Nuxt e Vite. ", -1)),
          _createElementVNode("div", _hoisted_8, [_createVNode(_component_VButton, {
            variant: "primary",
            size: "lg",
            shape: "pill",
            onClick: $event => (go('/docs/instalacao'))
          }, {
            default: _withCtx(() => [...(_cache[2] || (_cache[2] = [_createTextVNode("Começar", -1)]))]),
            _: 1
          }, 8, ["onClick"]), _createVNode(_component_VButton, {
            variant: "outline",
            size: "lg",
            shape: "pill",
            onClick: $event => (go('/docs/components/vbutton'))
          }, {
            default: _withCtx(() => [...(_cache[3] || (_cache[3] = [_createTextVNode("Ver componentes", -1)]))]),
            _: 1
          }, 8, ["onClick"])]),
          _createElementVNode("div", _hoisted_9, [_cache[5] || (_cache[5] = _createElementVNode("span", {
            class: "chip__prompt",
            "aria-hidden": "true"
          }, "$", -1)), _createElementVNode("code", null, _toDisplayString(installCode), 1), _createElementVNode("button", {
            type: "button",
            class: _normalizeClass(["chip__copy", { 'is-done': copied }]),
            "aria-label": copied ? 'Comando copiado' : 'Copiar comando de instalação',
            onClick: copyInstall
          }, [...(_cache[4] || (_cache[4] = [_createElementVNode("svg", {
            class: "chip__ico chip__ico--copy",
            viewBox: "0 0 24 24",
            width: "15",
            height: "15",
            "aria-hidden": "true"
          }, [_createElementVNode("rect", {
            x: "9",
            y: "9",
            width: "11",
            height: "11",
            rx: "3",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2"
          }), _createElementVNode("path", {
            d: "M5 15V6a2 2 0 0 1 2-2h8",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2",
            "stroke-linecap": "round"
          })], -1), _createElementVNode("svg", {
            class: "chip__ico chip__ico--ok",
            viewBox: "0 0 24 24",
            width: "15",
            height: "15",
            "aria-hidden": "true"
          }, [_createElementVNode("path", {
            d: "M5 12.5l4.5 4.5L19 7.5",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2.4",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })], -1)]))], 10, _hoisted_10)])
        ]), _createElementVNode("div", {
          class: _normalizeClass(["stage site-wrap", { 'is-paused': paused }]),
          "data-ambient": "stage"
        }, [
          _createElementVNode("div", {
            class: _normalizeClass(["float f-select", { 'is-live': live === 'select' }]),
            style: {"--rot":"-2deg","--i":"0","--depth":"8","--fx":"-32px"}
          }, [_createElementVNode("div", _hoisted_11, [_cache[8] || (_cache[8] = _createElementVNode("p", { class: "float__title" }, "Plano", -1)), _createElementVNode("div", {
            ref: "selectWrap",
            class: _normalizeClass(["f-select__wrap", { 'is-open': selectOpen }])
          }, [_createVNode(_component_VSelect, {
            modelValue: plan,
            "onUpdate:modelValue": $event => ((plan) = $event),
            options: planOptions,
            label: "Escolha o plano",
            teleport: false,
            size: "md"
          }, null, 8, ["modelValue", "onUpdate:modelValue", "options", "teleport"])], 2)])], 2),
          _createElementVNode("div", _hoisted_12, [_createElementVNode("div", _hoisted_13, [_createElementVNode("div", _hoisted_14, [_cache[9] || (_cache[9] = _createElementVNode("p", { class: "float__title" }, "Publicação", -1)), _createElementVNode("span", _hoisted_15, _toDisplayString(deployStatus), 1)]), _createVNode(_component_VTimeline, {
            items: deployItems,
            running: deployRunning,
            progress: deployRunning ? deployProgress : undefined,
            mono: "",
            size: "sm",
            "aria-label": "Etapas da publicação"
          }, null, 8, ["items", "running", "progress"])])]),
          _createElementVNode("div", {
            class: _normalizeClass(["float f-tags", { 'is-live': live === 'tags' }]),
            style: {"--rot":"-1deg","--i":"3","--depth":"10","--fx":"32px"}
          }, [_createElementVNode("div", _hoisted_16, [_createElementVNode("div", _hoisted_17, [_createVNode(_component_VBadge, { variant: "primary" }, {
            default: _withCtx(() => [...(_cache[10] || (_cache[10] = [_createTextVNode("Novo", -1)]))]),
            _: 1
          }), _createVNode(_component_VBadge, { variant: "success" }, {
            default: _withCtx(() => [...(_cache[11] || (_cache[11] = [_createTextVNode("Estável", -1)]))]),
            _: 1
          }), _createVNode(_component_VBadge, {
            variant: "count",
            count: inbox
          }, {
            default: _withCtx(() => [...(_cache[12] || (_cache[12] = [_createTextVNode("Avisos", -1)]))]),
            _: 1
          }, 8, ["count"])]), _createElementVNode("div", _hoisted_18, [_createVNode(_component_VTag, { variant: "soft" }, {
            default: _withCtx(() => [...(_cache[13] || (_cache[13] = [_createTextVNode("motion", -1)]))]),
            _: 1
          }), _createVNode(_component_VTag, { variant: "outline" }, {
            default: _withCtx(() => [...(_cache[14] || (_cache[14] = [_createTextVNode("a11y", -1)]))]),
            _: 1
          }), _createVNode(_component_VTag, null, {
            default: _withCtx(() => [...(_cache[15] || (_cache[15] = [_createTextVNode("tokens", -1)]))]),
            _: 1
          })])])], 2),
          _createElementVNode("div", {
            class: _normalizeClass(["float f-tabs", { 'is-live': live === 'tabs' }]),
            style: {"--rot":"1.25deg","--i":"1","--depth":"7","--fx":"32px"}
          }, [_createElementVNode("div", _hoisted_19, [_createVNode(_component_VTabs, {
            modelValue: tab,
            "onUpdate:modelValue": $event => ((tab) = $event),
            items: tabItems,
            variant: "pill",
            size: "sm",
            "aria-label": "Seções da conta"
          }, {
            default: _withCtx(() => [_createElementVNode("div", _hoisted_20, [_createVNode(_Transition, {
              name: "swap",
              mode: "out-in"
            }, {
              default: _withCtx(() => [(_openBlock(), _createElementBlock("p", { key: tab }, _toDisplayString(tabNote[tab]), 1))]),
              _: 1
            })])]),
            _: 1
          }, 8, ["modelValue", "onUpdate:modelValue", "items"])])], 2),
          _createElementVNode("div", {
            class: _normalizeClass(["float f-chart", { 'is-live': live === 'chart' }]),
            style: {"--rot":"0deg","--i":"4","--depth":"3","--fy":"28px"}
          }, [_createElementVNode("div", _hoisted_21, [_createElementVNode("div", _hoisted_22, [_createElementVNode("div", null, [_cache[16] || (_cache[16] = _createElementVNode("p", { class: "float__title" }, "Instalações", -1)), _createElementVNode("p", _hoisted_23, _toDisplayString(installsLabel), 1)]), _createVNode(_component_VSegmentedControl, {
            modelValue: period,
            "onUpdate:modelValue": $event => ((period) = $event),
            options: periodOptions,
            size: "sm",
            "aria-label": "Período"
          }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])]), _createVNode(_component_VBarChart, {
            active: chartActive,
            "onUpdate:active": $event => ((chartActive) = $event),
            data: chartData,
            height: 120,
            variant: "pill",
            tone: "primary",
            "show-value": "active",
            interactive: "",
            threshold: 60,
            "threshold-label": "Meta 60k",
            "aria-label": "Instalações por dia"
          }, null, 8, ["active", "onUpdate:active", "data", "height", "threshold"])])], 2),
          _createElementVNode("div", {
            class: _normalizeClass(["float f-quota", { 'is-live': live === 'quota' }]),
            style: {"--rot":"2deg","--i":"5","--depth":"6","--fx":"32px"}
          }, [_createElementVNode("div", _hoisted_24, [_createElementVNode("div", _hoisted_25, [_cache[17] || (_cache[17] = _createElementVNode("p", { class: "float__title" }, "Cota de builds", -1)), _createElementVNode("span", _hoisted_26, _toDisplayString(quota) + "%", 1)]), _createVNode(_component_VProgress, {
            variant: "linear",
            segments: 12,
            value: quota,
            state: "determinate",
            label: false,
            "aria-label": "Cota de builds usada"
          }, null, 8, ["segments", "value", "label"]), _createElementVNode("p", _hoisted_27, _toDisplayString(quota * 5) + " de 500 builds neste mês", 1)])], 2),
          _withDirectives(_createElementVNode("button", {
            type: "button",
            class: "stage__pause",
            "aria-pressed": paused,
            onClick: $event => (paused = !paused)
          }, [(!paused)
            ? (_openBlock(), _createElementBlock("svg", _hoisted_29, [...(_cache[18] || (_cache[18] = [_createElementVNode("path", {
                d: "M8 5v14M16 5v14",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2.6",
                "stroke-linecap": "round"
              }, null, -1)]))]))
            : (_openBlock(), _createElementBlock("svg", _hoisted_30, [...(_cache[19] || (_cache[19] = [_createElementVNode("path", {
                d: "M8 5.5v13l11-6.5z",
                fill: "currentColor"
              }, null, -1)]))])), _createTextVNode(" " + _toDisplayString(paused ? 'Retomar demonstração' : 'Pausar demonstração'), 1)], 8, _hoisted_28), [[_vShow, !reduced]])
        ], 2)]),
        _createElementVNode("section", _hoisted_31, [_cache[20] || (_cache[20] = _createElementVNode("span", {
          class: "rule",
          "aria-hidden": "true"
        }, null, -1)), _createElementVNode("dl", _hoisted_32, [(_openBlock(true), _createElementBlock(_Fragment, null, _renderList(stats, (s) => {
          return (_openBlock(), _createElementBlock("div", {
            key: s.label,
            class: "spec"
          }, [_createElementVNode("dt", null, _toDisplayString(s.label), 1), _createElementVNode("dd", null, _toDisplayString(int(s.value)), 1)]))
        }), 128))])]),
        _createElementVNode("section", _hoisted_33, [
          _cache[54] || (_cache[54] = _createElementVNode("header", { class: "section-head" }, [_createElementVNode("h2", {
            id: "features-title",
            class: "display"
          }, "O que já vem resolvido"), _createElementVNode("p", null, "Quatro coisas que você não precisa escrever de novo a cada projeto.")], -1)),
          _createElementVNode("div", _hoisted_34, [_cache[28] || (_cache[28] = _createElementVNode("span", {
            class: "rule",
            "aria-hidden": "true"
          }, null, -1)), _createElementVNode("div", _hoisted_35, [_createElementVNode("div", _hoisted_36, [
            _cache[22] || (_cache[22] = _createElementVNode("p", { class: "feat__label" }, "Motion", -1)),
            _cache[23] || (_cache[23] = _createElementVNode("h3", { class: "display" }, "Durações e curvas vêm de tokens.", -1)),
            _cache[24] || (_cache[24] = _createElementVNode("p", null, [
              _createTextVNode(" Entrada, pressão e foco de cada componente usam "),
              _createElementVNode("code", null, "--v-motion-*"),
              _createTextVNode(" e "),
              _createElementVNode("code", null, "--v-ease-*"),
              _createTextVNode(". A prop "),
              _createElementVNode("code", null, "motion"),
              _createTextVNode(" escolhe entre "),
              _createElementVNode("em", null, "default"),
              _createTextVNode(", "),
              _createElementVNode("em", null, "expressive"),
              _createTextVNode(" e "),
              _createElementVNode("em", null, "none"),
              _createTextVNode(". ")
            ], -1)),
            _createVNode(_component_DocLink, {
              to: "/docs/customizacao#motion",
              class: "more"
            }, {
              default: _withCtx(() => [...(_cache[21] || (_cache[21] = [_createTextVNode("Tokens de motion", -1)]))]),
              _: 1
            })
          ]), _createElementVNode("div", _hoisted_37, [_createElementVNode("div", _hoisted_38, [
            _createElementVNode("div", _hoisted_39, [_cache[25] || (_cache[25] = _createElementVNode("p", { class: "demo-card__title" }, "Durações da lib", -1)), _createVNode(_component_VSegmentedControl, {
              modelValue: curve,
              "onUpdate:modelValue": $event => ((curve) = $event),
              options: curveOptions,
              size: "sm",
              "aria-label": "Curva"
            }, null, 8, ["modelValue", "onUpdate:modelValue", "options"])]),
            _createElementVNode("div", {
              class: _normalizeClass(["lanes", { 'is-end': laneEnd }]),
              style: _normalizeStyle({ '--ease': `var(--v-ease-${curve})` }),
              "aria-hidden": "true"
            }, [(_openBlock(true), _createElementBlock(_Fragment, null, _renderList(lanes, (lane) => {
              return (_openBlock(), _createElementBlock("div", {
                key: lane.name,
                class: "lane"
              }, [_createElementVNode("span", _hoisted_40, _toDisplayString(lane.name), 1), _createElementVNode("span", _hoisted_41, [_createElementVNode("span", {
                class: "lane__run",
                style: _normalizeStyle({ '--dur': `var(--v-motion-${lane.name})` })
              }, [...(_cache[26] || (_cache[26] = [_createElementVNode("span", { class: "lane__dot" }, null, -1)]))], 4)]), _createElementVNode("span", _hoisted_42, _toDisplayString(lane.ms), 1)]))
            }), 128))], 6),
            _createElementVNode("p", _hoisted_43, [_cache[27] || (_cache[27] = _createTextVNode("Curva: ", -1)), _createElementVNode("code", null, "--v-ease-" + _toDisplayString(curve), 1)]),
            _createElementVNode("div", _hoisted_44, [_createVNode(_component_VButton, {
              variant: "primary",
              motion: "expressive",
              onClick: $event => (motionPress++)
            }, {
              default: _withCtx(() => [_createTextVNode("Pressione (" + _toDisplayString(motionPress) + ")", 1)]),
              _: 1
            }, 8, ["onClick"]), _createVNode(_component_VSwitch, {
              modelValue: spring,
              "onUpdate:modelValue": $event => ((spring) = $event),
              motion: "expressive",
              label: "Spring"
            }, null, 8, ["modelValue", "onUpdate:modelValue"])])
          ])])])]),
          _createElementVNode("div", _hoisted_45, [_cache[37] || (_cache[37] = _createElementVNode("span", {
            class: "rule",
            "aria-hidden": "true"
          }, null, -1)), _createElementVNode("div", _hoisted_46, [_createElementVNode("div", _hoisted_47, [
            _cache[30] || (_cache[30] = _createElementVNode("p", { class: "feat__label" }, "Temas", -1)),
            _cache[31] || (_cache[31] = _createElementVNode("h3", { class: "display" }, "Claro e escuro com um atributo.", -1)),
            _cache[32] || (_cache[32] = _createElementVNode("p", null, [
              _createTextVNode(" Todos os valores vêm de tokens "),
              _createElementVNode("code", null, "--v-*"),
              _createTextVNode(". Troque "),
              _createElementVNode("code", null, "data-theme"),
              _createTextVNode(" em qualquer elemento e só aquela subárvore muda, sem re-render. ")
            ], -1)),
            _createVNode(_component_DocLink, {
              to: "/docs/tema",
              class: "more"
            }, {
              default: _withCtx(() => [...(_cache[29] || (_cache[29] = [_createTextVNode("Configurar tema", -1)]))]),
              _: 1
            })
          ]), _createElementVNode("div", _hoisted_48, [_createElementVNode("div", {
            ref: "splitEl",
            class: _normalizeClass(["split", { 'is-dragging': dragging }]),
            style: _normalizeStyle({ '--split': split + '%' })
          }, [(_openBlock(true), _createElementBlock(_Fragment, null, _renderList(['light', 'dark'], (pane) => {
            return (_openBlock(), _createElementBlock("div", {
              key: pane,
              class: _normalizeClass(["split__pane", { 'split__pane--top': pane === 'dark' }]),
              "data-theme": pane,
              inert: pane === 'dark',
              "aria-hidden": pane === 'dark' ? 'true' : undefined
            }, [
              _createElementVNode("div", _hoisted_50, [_createVNode(_component_VBadge, { variant: "primary" }, {
                default: _withCtx(() => [_createTextVNode(_toDisplayString(pane), 1)]),
                _: 2
              }, 1024), _createElementVNode("span", _hoisted_51, "data-theme=\"" + _toDisplayString(pane) + "\"", 1)]),
              _createVNode(_component_VSwitch, {
                modelValue: themeOn,
                "onUpdate:modelValue": $event => ((themeOn) = $event),
                label: "Seguir o sistema",
                description: "Usa o tema do aparelho"
              }, null, 8, ["modelValue", "onUpdate:modelValue"]),
              _createVNode(_component_VProgress, {
                variant: "linear",
                value: themeOn ? themeQuota : 28,
                state: "determinate",
                "aria-label": "Cota de builds"
              }, null, 8, ["value"]),
              _createElementVNode("div", _hoisted_52, [_createVNode(_component_VButton, {
                size: "sm",
                variant: "primary"
              }, {
                default: _withCtx(() => [...(_cache[33] || (_cache[33] = [_createTextVNode("Salvar", -1)]))]),
                _: 2
              }, 1024), _createVNode(_component_VButton, {
                size: "sm",
                variant: "outline"
              }, {
                default: _withCtx(() => [...(_cache[34] || (_cache[34] = [_createTextVNode("Cancelar", -1)]))]),
                _: 2
              }, 1024)])
            ], 10, _hoisted_49))
          }), 128)), _createElementVNode("div", {
            class: "split__handle",
            role: "slider",
            tabindex: "0",
            "aria-label": "Divisor entre o tema claro e o escuro",
            "aria-valuemin": "6",
            "aria-valuemax": "94",
            "aria-valuenow": Math.round(split),
            "aria-valuetext": `${Math.round(split)}% em tema claro`,
            onPointerdown: startSplit,
            onPointermove: dragSplit,
            onPointerup: endSplit,
            onPointercancel: endSplit,
            onKeydown: keySplit
          }, [...(_cache[35] || (_cache[35] = [_createElementVNode("span", {
            class: "split__grip",
            "aria-hidden": "true"
          }, [_createElementVNode("svg", {
            viewBox: "0 0 24 24",
            width: "14",
            height: "14"
          }, [_createElementVNode("path", {
            d: "M9 7l-5 5 5 5M15 7l5 5-5 5",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2.4",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })])], -1)]))], 40, _hoisted_53)], 6), _cache[36] || (_cache[36] = _createElementVNode("p", { class: "feat__hint" }, "Arraste o divisor ou use as setas do teclado.", -1))])])]),
          _createElementVNode("div", _hoisted_54, [_cache[46] || (_cache[46] = _createElementVNode("span", {
            class: "rule",
            "aria-hidden": "true"
          }, null, -1)), _createElementVNode("div", _hoisted_55, [_createElementVNode("div", _hoisted_56, [
            _cache[39] || (_cache[39] = _createElementVNode("p", { class: "feat__label" }, "Acessibilidade", -1)),
            _cache[40] || (_cache[40] = _createElementVNode("h3", { class: "display" }, "Teclado, leitor de tela e foco visível.", -1)),
            _cache[41] || (_cache[41] = _createElementVNode("p", null, [_createTextVNode(" Papéis ARIA corretos, navegação por setas, foco sempre visível e respeito a "), _createElementVNode("code", null, "prefers-reduced-motion"), _createTextVNode(". Cada página documenta o comportamento de teclado. ")], -1)),
            _createVNode(_component_DocLink, {
              to: "/docs/components/vselect#acessibilidade",
              class: "more"
            }, {
              default: _withCtx(() => [...(_cache[38] || (_cache[38] = [_createTextVNode("Exemplo: VSelect", -1)]))]),
              _: 1
            })
          ]), _createElementVNode("div", _hoisted_57, [_createElementVNode("div", _hoisted_58, [_createVNode(_component_VSegmentedControl, {
            modelValue: a11ySeg,
            "onUpdate:modelValue": $event => ((a11ySeg) = $event),
            options: a11yOptions,
            "aria-label": "Recurso"
          }, null, 8, ["modelValue", "onUpdate:modelValue", "options"]), _createElementVNode("div", _hoisted_59, [_createVNode(_Transition, {
            name: "swap",
            mode: "out-in"
          }, {
            default: _withCtx(() => [(a11ySeg === 'teclado')
              ? (_openBlock(), _createElementBlock("p", _hoisted_60, [
                  _cache[42] || (_cache[42] = _createTextVNode("Use ", -1)),
                  _createVNode(_component_VKbd, {
                    keys: ['←', '→'],
                    size: "sm"
                  }, null, 8, ["keys"]),
                  _cache[43] || (_cache[43] = _createTextVNode(" para mudar e ", -1)),
                  _createVNode(_component_VKbd, {
                    keys: ['Tab'],
                    size: "sm"
                  }, null, 8, ["keys"]),
                  _cache[44] || (_cache[44] = _createTextVNode(" para sair.", -1))
                ]))
              : (a11ySeg === 'leitor')
                ? (_openBlock(), _createElementBlock("p", _hoisted_61, [...(_cache[45] || (_cache[45] = [_createTextVNode("Rótulos, estados e mudanças anunciados via ", -1), _createElementVNode("code", null, "aria-*", -1), _createTextVNode(".", -1)]))]))
                : (_openBlock(), _createElementBlock("p", _hoisted_62, "Durações vão a zero quando o sistema pede menos movimento."))]),
            _: 1
          })])])])])]),
          _createElementVNode("div", _hoisted_63, [_cache[53] || (_cache[53] = _createElementVNode("span", {
            class: "rule",
            "aria-hidden": "true"
          }, null, -1)), _createElementVNode("div", _hoisted_64, [_createElementVNode("div", _hoisted_65, [
            _cache[48] || (_cache[48] = _createElementVNode("p", { class: "feat__label" }, "Navegação", -1)),
            _cache[49] || (_cache[49] = _createElementVNode("h3", { class: "display" }, "Sidebar com ação principal, contagens e atalhos.", -1)),
            _cache[50] || (_cache[50] = _createElementVNode("p", null, [_createTextVNode(" O "), _createElementVNode("code", null, "VSidebar"), _createTextVNode(" já traz busca, grupos que abrem e fecham, conectores nos filhos e um trilho de 56 px quando recolhe. O botão de ação, o dado no fim da linha e o atalho são props. ")], -1)),
            _createVNode(_component_DocLink, {
              to: "/docs/components/vsidebar",
              class: "more"
            }, {
              default: _withCtx(() => [...(_cache[47] || (_cache[47] = [_createTextVNode("Ver o VSidebar", -1)]))]),
              _: 1
            })
          ]), _createElementVNode("div", _hoisted_66, [_createElementVNode("div", _hoisted_67, [_createVNode(_component_VSidebar, {
            collapsed: navCollapsed,
            "onUpdate:collapsed": $event => ((navCollapsed) = $event),
            "active-item": navActive,
            "onUpdate:activeItem": $event => ((navActive) = $event),
            "expanded-sections": navOpen,
            "onUpdate:expandedSections": $event => ((navOpen) = $event),
            items: navItems,
            accordion: false,
            "brand-name": "Nova",
            "action-label": "Novo projeto",
            "action-shortcut": "⌘ N",
            "user-name": "Ana Lima",
            "user-email": "Time de produto",
            "user-avatar": "AL",
            "aria-label": "Exemplo de navegação"
          }, null, 8, ["collapsed", "onUpdate:collapsed", "active-item", "onUpdate:activeItem", "expanded-sections", "onUpdate:expandedSections", "items", "accordion"]), _cache[51] || (_cache[51] = _createElementVNode("div", {
            class: "nav-demo__page",
            "aria-hidden": "true"
          }, null, -1))]), _cache[52] || (_cache[52] = _createElementVNode("p", { class: "feat__hint" }, "Recolhe e abre sozinho. A seta do topo faz o mesmo.", -1))])])])
        ]),
        _createElementVNode("section", _hoisted_68, [_cache[59] || (_cache[59] = _createElementVNode("span", {
          class: "rule",
          "aria-hidden": "true"
        }, null, -1)), _createElementVNode("div", _hoisted_69, [_createElementVNode("div", _hoisted_70, [_cache[57] || (_cache[57] = _createElementVNode("h2", {
          id: "install-title",
          class: "display"
        }, "Instale com um comando", -1)), _cache[58] || (_cache[58] = _createElementVNode("p", null, "Depois importe a folha de estilos uma vez e use os componentes onde quiser. Funciona com Nuxt e com Vite.", -1)), _createElementVNode("div", _hoisted_71, [_createVNode(_component_VButton, {
          variant: "primary",
          shape: "pill",
          onClick: $event => (go('/docs/instalacao'))
        }, {
          default: _withCtx(() => [...(_cache[55] || (_cache[55] = [_createTextVNode("Guia de instalação", -1)]))]),
          _: 1
        }, 8, ["onClick"]), _createVNode(_component_DocLink, {
          to: "/docs/customizacao",
          class: "more"
        }, {
          default: _withCtx(() => [...(_cache[56] || (_cache[56] = [_createTextVNode("Personalizar tokens", -1)]))]),
          _: 1
        })])]), _createElementVNode("div", _hoisted_72, [_createVNode(_component_CodeBlock, {
          code: installCode,
          lang: "bash",
          title: "Terminal"
        }, null, 8, ["code"]), _createVNode(_component_CodeBlock, {
          code: usageCode,
          lang: "vue",
          title: "App.vue"
        }, null, 8, ["code"])])])])
      ]),
      _createElementVNode("footer", _hoisted_73, [_createElementVNode("div", _hoisted_74, [_createElementVNode("div", _hoisted_75, [_createVNode(_component_SiteLogo), _cache[60] || (_cache[60] = _createElementVNode("p", null, "Componentes Vue 3 com motion, temas e acessibilidade.", -1))]), _createElementVNode("nav", _hoisted_76, [_createElementVNode("div", null, [
        _cache[65] || (_cache[65] = _createElementVNode("p", null, "Guia", -1)),
        _createVNode(_component_DocLink, { to: "/docs" }, {
          default: _withCtx(() => [...(_cache[61] || (_cache[61] = [_createTextVNode("Introdução", -1)]))]),
          _: 1
        }),
        _createVNode(_component_DocLink, { to: "/docs/instalacao" }, {
          default: _withCtx(() => [...(_cache[62] || (_cache[62] = [_createTextVNode("Instalação", -1)]))]),
          _: 1
        }),
        _createVNode(_component_DocLink, { to: "/docs/tema" }, {
          default: _withCtx(() => [...(_cache[63] || (_cache[63] = [_createTextVNode("Tema", -1)]))]),
          _: 1
        }),
        _createVNode(_component_DocLink, { to: "/docs/customizacao" }, {
          default: _withCtx(() => [...(_cache[64] || (_cache[64] = [_createTextVNode("Customização", -1)]))]),
          _: 1
        })
      ]), _createElementVNode("div", null, [
        _cache[70] || (_cache[70] = _createElementVNode("p", null, "Componentes", -1)),
        _createVNode(_component_DocLink, { to: "/docs/components/vbutton" }, {
          default: _withCtx(() => [...(_cache[66] || (_cache[66] = [_createTextVNode("VButton", -1)]))]),
          _: 1
        }),
        _createVNode(_component_DocLink, { to: "/docs/components/vselect" }, {
          default: _withCtx(() => [...(_cache[67] || (_cache[67] = [_createTextVNode("VSelect", -1)]))]),
          _: 1
        }),
        _createVNode(_component_DocLink, { to: "/docs/components/vtabs" }, {
          default: _withCtx(() => [...(_cache[68] || (_cache[68] = [_createTextVNode("VTabs", -1)]))]),
          _: 1
        }),
        _createVNode(_component_DocLink, { to: "/docs/components/vbarchart" }, {
          default: _withCtx(() => [...(_cache[69] || (_cache[69] = [_createTextVNode("VBarChart", -1)]))]),
          _: 1
        })
      ])])]), _createElementVNode("div", _hoisted_77, [_createElementVNode("span", null, "vueui-nova-kit " + _toDisplayString(version), 1), _cache[71] || (_cache[71] = _createElementVNode("span", null, "Documentação gerada a partir do código-fonte.", -1))])]),
      _createElementVNode("div", _hoisted_78, [_cache[73] || (_cache[73] = _createElementVNode("span", { class: "lab__label" }, "Títulos", -1)), _createVNode(_component_VSegmentedControl, {
        modelValue: display,
        "onUpdate:modelValue": $event => ((display) = $event),
        options: displayOptions,
        size: "sm",
        "aria-label": "Fonte dos títulos"
      }, null, 8, ["modelValue", "onUpdate:modelValue", "options"]), _createElementVNode("button", {
        type: "button",
        class: "lab__btn",
        onClick: replay
      }, [...(_cache[72] || (_cache[72] = [_createElementVNode("svg", {
        viewBox: "0 0 24 24",
        width: "14",
        height: "14",
        "aria-hidden": "true"
      }, [_createElementVNode("path", {
        d: "M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": "2.2",
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
      })], -1), _createTextVNode(" Repetir entrada ", -1)]))], 8, _hoisted_79)])
    ], 512))
  }
}
};

window.__tpl.header = function (Vue) {
const _Vue = Vue
const { createVNode: _createVNode, createElementVNode: _createElementVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = { class: "hdr__inner site-wrap" }
const _hoisted_2 = ["onPointerover", "onPointerleave", "onFocusin", "onFocusout"]
const _hoisted_3 = { class: "hdr__actions" }
const _hoisted_4 = ["onClick"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { resolveComponent: _resolveComponent, createVNode: _createVNode, normalizeClass: _normalizeClass, normalizeStyle: _normalizeStyle, createElementVNode: _createElementVNode, renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, toDisplayString: _toDisplayString, createTextVNode: _createTextVNode, withCtx: _withCtx, createBlock: _createBlock } = _Vue

    const _component_SiteLogo = _resolveComponent("SiteLogo")
    const _component_DocLink = _resolveComponent("DocLink")
    const _component_VIcon = _resolveComponent("VIcon")
    const _component_VKbd = _resolveComponent("VKbd")
    const _component_ThemeToggle = _resolveComponent("ThemeToggle")
    const _component_VButton = _resolveComponent("VButton")

    return (_openBlock(), _createElementBlock("header", { class: _normalizeClass(["hdr", { 'is-scrolled': scrolled }]) }, [_createElementVNode("div", _hoisted_1, [_createVNode(_component_SiteLogo), _createElementVNode("nav", {
      ref: "nav",
      class: "hdr__nav",
      "aria-label": "Principal",
      onPointerover: trackLink,
      onPointerleave: releaseLink,
      onFocusin: trackLink,
      onFocusout: releaseLink
    }, [_createElementVNode("span", {
      class: _normalizeClass(["hdr__hover", { 'is-on': hover.on }]),
      style: _normalizeStyle({ '--x': hover.x + 'px', '--w': hover.w + 'px' }),
      "aria-hidden": "true"
    }, null, 6), (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(links, (l) => {
      return (_openBlock(), _createBlock(_component_DocLink, {
        key: l.to,
        to: l.to,
        class: "hdr__link"
      }, {
        default: _withCtx(() => [_createTextVNode(_toDisplayString(l.label), 1)]),
        _: 2
      }, 1032, ["to"]))
    }), 128))], 40, _hoisted_2), _createElementVNode("div", _hoisted_3, [_createElementVNode("button", {
      type: "button",
      class: "hdr__search",
      "aria-label": "Buscar na documentação",
      onClick: $event => (go('/docs'))
    }, [_createVNode(_component_VIcon, {
      icon: icons.search,
      size: "md"
    }, null, 8, ["icon"]), _cache[0] || (_cache[0] = _createElementVNode("span", { class: "hdr__search-text" }, "Buscar…", -1)), _createVNode(_component_VKbd, {
      keys: isMac ? ['⌘', 'K'] : ['Ctrl', 'K'],
      size: "sm"
    }, null, 8, ["keys"])], 8, _hoisted_4), _createVNode(_component_ThemeToggle), _createVNode(_component_VButton, {
      class: "hdr__cta",
      size: "sm",
      shape: "pill",
      variant: "primary",
      onClick: $event => (go('/docs/instalacao'))
    }, {
      default: _withCtx(() => [...(_cache[1] || (_cache[1] = [_createTextVNode("Começar", -1)]))]),
      _: 1
    }, 8, ["onClick"])])])], 2))
  }
}
};

window.__tpl.logo = function (Vue) {
const _Vue = Vue
const { createElementVNode: _createElementVNode, createTextVNode: _createTextVNode } = _Vue

const _hoisted_1 = {
  href: "#conteudo",
  class: "logo",
  "aria-label": "Nova UI, início"
}

return function render(_ctx, _cache) {
  with (_ctx) {
    const { createElementVNode: _createElementVNode, createTextVNode: _createTextVNode, openBlock: _openBlock, createElementBlock: _createElementBlock } = _Vue

    return (_openBlock(), _createElementBlock("a", _hoisted_1, [...(_cache[0] || (_cache[0] = [_createElementVNode("span", {
      class: "logo__mark",
      "aria-hidden": "true"
    }, [_createElementVNode("svg", {
      viewBox: "0 0 32 32",
      width: "28",
      height: "28"
    }, [_createElementVNode("rect", {
      width: "32",
      height: "32",
      rx: "9",
      fill: "currentColor"
    }), _createElementVNode("path", {
      d: "M10 22V10l12 12V10",
      fill: "none",
      style: {"stroke":"var(--v-color-on-primary)"},
      "stroke-width": "2.6",
      "stroke-linecap": "round",
      "stroke-linejoin": "round"
    })])], -1), _createElementVNode("span", { class: "logo__word" }, [_createTextVNode("Nova"), _createElementVNode("span", null, "UI")], -1)]))]))
  }
}
};

window.__tpl.toggle = function (Vue) {
const _Vue = Vue
const { createVNode: _createVNode } = _Vue

const _hoisted_1 = ["aria-label", "title", "onClick"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { resolveComponent: _resolveComponent, createVNode: _createVNode, openBlock: _openBlock, createElementBlock: _createElementBlock } = _Vue

    const _component_VIcon = _resolveComponent("VIcon")

    return (_openBlock(), _createElementBlock("button", {
      type: "button",
      class: "tt site-theme-toggle",
      "aria-label": label,
      title: label,
      onClick: toggle
    }, [_createVNode(_component_VIcon, {
      class: "tt__sun",
      icon: icons.sun,
      size: "md"
    }, null, 8, ["icon"]), _createVNode(_component_VIcon, {
      class: "tt__moon",
      icon: icons.moon,
      size: "md"
    }, null, 8, ["icon"])], 8, _hoisted_1))
  }
}
};

window.__tpl.code = function (Vue) {
const _Vue = Vue
const { createElementVNode: _createElementVNode } = _Vue

const _hoisted_1 = { class: "code" }
const _hoisted_2 = { class: "code__bar" }
const _hoisted_3 = { class: "code__title" }
const _hoisted_4 = ["aria-label", "onClick"]
const _hoisted_5 = { class: "code__pre" }
const _hoisted_6 = ["innerHTML"]

return function render(_ctx, _cache) {
  with (_ctx) {
    const { toDisplayString: _toDisplayString, createElementVNode: _createElementVNode, openBlock: _openBlock, createElementBlock: _createElementBlock } = _Vue

    return (_openBlock(), _createElementBlock("div", _hoisted_1, [_createElementVNode("div", _hoisted_2, [_createElementVNode("span", _hoisted_3, _toDisplayString(title || lang), 1), _createElementVNode("button", {
      type: "button",
      class: "code__copy",
      "aria-label": copied ? 'Copiado' : 'Copiar código',
      onClick: copy
    }, [_createElementVNode("span", null, _toDisplayString(copied ? 'Copiado' : 'Copiar'), 1)], 8, _hoisted_4)]), _createElementVNode("pre", _hoisted_5, [_createElementVNode("code", { innerHTML: html }, null, 8, _hoisted_6)])]))
  }
}
};
