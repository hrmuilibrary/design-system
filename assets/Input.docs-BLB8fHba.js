import{n as e}from"./rolldown-runtime-DaJ6WEGw.js";import{t}from"./iframe-CK66jlDk.js";import{i as n}from"./react-CY1h2qCQ.js";import{c as r,i,l as a,s as o,u as s}from"./blocks-ConaEeUI.js";import{t as c}from"./mdx-react-shim-DAvqXmzd.js";import{n as l,t as u}from"./Input.stories-DVhmU6uv.js";function d(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...n(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(o,{of:u}),`
`,(0,p.jsx)(t.h1,{id:`input`,children:`Input`}),`
`,(0,p.jsxs)(t.p,{children:[`A labeled text input with helper/error messaging, left/right icon slots, and
left/right addons. Styled with plain Tailwind utility classes resolved from a
`,(0,p.jsx)(t.code,{children:`size`}),` lookup table — no variant-authoring abstraction on top, so consumer
apps can override any part of it via `,(0,p.jsx)(t.code,{children:`className`}),` (merged with
`,(0,p.jsx)(t.code,{children:`tailwind-merge`}),`, last conflicting class wins) rather than fighting a
pre-hidden style layer.`]}),`
`,(0,p.jsx)(r,{}),`
`,(0,p.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,p.jsx)(i,{}),`
`,(0,p.jsx)(t.h2,{id:`variants`,children:`Variants`}),`
`,(0,p.jsx)(a,{}),`
`,(0,p.jsx)(t.h2,{id:`error-state`,children:`Error state`}),`
`,(0,p.jsxs)(t.p,{children:[`Set `,(0,p.jsx)(t.code,{children:`error`}),` to render the invalid style without a message, or pass
`,(0,p.jsx)(t.code,{children:`errorText`}),` to also render an inline error message below the field (it takes
over from `,(0,p.jsx)(t.code,{children:`helperText`}),` when both are set, and drives `,(0,p.jsx)(t.code,{children:`error`}),` to `,(0,p.jsx)(t.code,{children:`true`}),`
automatically). Either way, `,(0,p.jsx)(t.code,{children:`aria-invalid`}),` and `,(0,p.jsx)(t.code,{children:`aria-describedby`}),` are wired
up automatically:`]}),`
`,(0,p.jsx)(t.pre,{children:(0,p.jsx)(t.code,{className:`language-tsx`,children:`<Input label="Email address" error errorText="Please enter a valid email address." />
`})}),`
`,(0,p.jsx)(t.h2,{id:`input-mask`,children:`Input mask`}),`
`,(0,p.jsxs)(t.p,{children:[`Pass `,(0,p.jsx)(t.code,{children:`mask`}),` to restrict and format typing. `,(0,p.jsx)(t.code,{children:`9`}),` = digit, `,(0,p.jsx)(t.code,{children:`a`}),` = letter,
`,(0,p.jsx)(t.code,{children:`*`}),` = alphanumeric; every other character is a literal. No extra dependency
is needed — the field is still the plain native `,(0,p.jsx)(t.code,{children:`<input>`}),` (so `,(0,p.jsx)(t.code,{children:`ref`}),` and all
`,(0,p.jsx)(t.code,{children:`aria-*`}),` wiring are unchanged), and `,(0,p.jsx)(t.code,{children:`onChange`}),` receives a normal React change
event whose `,(0,p.jsx)(t.code,{children:`event.target.value`}),` is the `,(0,p.jsx)(t.strong,{children:`masked`}),` value:`]}),`
`,(0,p.jsx)(t.pre,{children:(0,p.jsx)(t.code,{className:`language-tsx`,children:`<Input mask="99h 99m" maskChar="_" label="Working time" />
// typing 0830 -> onChange fires with e.target.value === "08h 30m"
`})}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.code,{children:`maskChar`}),` — placeholder for unfilled slots (default `,(0,p.jsx)(t.code,{children:`"_"`}),`); `,(0,p.jsx)(t.code,{children:`null`}),` shows
only what was typed.`]}),`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.code,{children:`maskPlaceholder`}),` — optional per-slot placeholder aligned to `,(0,p.jsx)(t.code,{children:`mask`}),`
(e.g. `,(0,p.jsx)(t.code,{children:`"HHh MMm"`}),`); with `,(0,p.jsx)(t.code,{children:`maskChar={null}`}),` it becomes the native placeholder.`]}),`
`,(0,p.jsxs)(t.li,{children:[`A controlled `,(0,p.jsx)(t.code,{children:`value`}),` of `,(0,p.jsx)(t.code,{children:`""`}),`/`,(0,p.jsx)(t.code,{children:`undefined`}),` renders the empty mask
(`,(0,p.jsx)(t.code,{children:`"__h __m"`}),`), and a programmatic `,(0,p.jsx)(t.code,{children:`setValue(name, "__h __m")`}),` re-renders
it correctly. Use `,(0,p.jsx)(t.code,{children:`isMaskEmpty(value, mask)`}),` to treat `,(0,p.jsx)(t.code,{children:`"__h __m"`}),` as empty
in validation.`]}),`
`,(0,p.jsx)(t.li,{children:`Paste is masked, and backspace/delete step over literals.`}),`
`]}),`
`,(0,p.jsx)(t.h2,{id:`label-addons`,children:`Label addons`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`labelAddons`}),` renders content on the label row, to the right of the label
text and required marker — e.g. an info tooltip trigger. It's rendered as
a sibling of the `,(0,p.jsx)(t.code,{children:`<label>`}),` element, not a child, so an interactive addon
never steals focus into the field when clicked.`]}),`
`,(0,p.jsx)(t.h2,{id:`overriding-styles`,children:`Overriding styles`}),`
`,(0,p.jsxs)(t.p,{children:[`Because `,(0,p.jsx)(t.code,{children:`Input`}),` resolves its `,(0,p.jsx)(t.code,{children:`className`}),` prop through the same `,(0,p.jsx)(t.code,{children:`cn()`}),` merge
utility the rest of the library uses, an app-level override always wins over
the size defaults. The input's own wrapping layout (label, helper text,
overall width) can be targeted separately via `,(0,p.jsx)(t.code,{children:`wrapperClassName`}),`:`]}),`
`,(0,p.jsx)(t.pre,{children:(0,p.jsx)(t.code,{className:`language-tsx`,children:`<Input label="Email address" className="text-fg-brand" wrapperClassName="max-w-sm" />
`})}),`
`,(0,p.jsx)(t.h2,{id:`composition`,children:`Composition`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`Input`}),` forwards its ref to the native `,(0,p.jsx)(t.code,{children:`<input>`}),` element and spreads all
native `,(0,p.jsx)(t.code,{children:`<input>`}),` props (aside from `,(0,p.jsx)(t.code,{children:`size`}),`, which is repurposed for the
`,(0,p.jsx)(t.code,{children:`InputSize`}),` scale), so it composes with forms and validation libraries
without a separate "as child" API.`]})]})}function f(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;e((()=>{p=t(),c(),s(),l()}))();export{f as default};