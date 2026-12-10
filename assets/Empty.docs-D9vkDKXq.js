import{n as e}from"./rolldown-runtime-DaJ6WEGw.js";import{t}from"./iframe-KaVN2siO.js";import{i as n}from"./react-BXaDC6w1.js";import{c as r,i,l as a,s as o,u as s}from"./blocks-LFKtOG4D.js";import{t as c}from"./mdx-react-shim-NiEmWS8y.js";import{n as l,t as u}from"./Empty.stories-B5oCxrhY.js";function d(e){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,p:`p`,...n(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(o,{of:u}),`
`,(0,p.jsx)(t.h1,{id:`empty`,children:`Empty`}),`
`,(0,p.jsx)(t.p,{children:`An empty/no-results state — illustration, title, description, and an
optional call-to-action. Use it for "no search results", "nothing here
yet", or similar placeholder states.`}),`
`,(0,p.jsx)(r,{}),`
`,(0,p.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,p.jsx)(i,{}),`
`,(0,p.jsx)(t.h2,{id:`variants`,children:`Variants`}),`
`,(0,p.jsx)(a,{}),`
`,(0,p.jsx)(t.h2,{id:`illustration`,children:`Illustration`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`illustration`}),` defaults to a `,(0,p.jsx)(t.code,{children:`SearchX`}),` icon inside an `,(0,p.jsx)(t.code,{children:`IconTile`}),` circle —
not a bundled image asset, so it always tracks the current theme (no
dark-mode-specific artwork to maintain) and adds no build-pipeline
dependency. Pass your own `,(0,p.jsx)(t.code,{children:`ReactNode`}),` (an `,(0,p.jsx)(t.code,{children:`IconTile`}),` with a different
icon, an SVG, anything) to override it.`]}),`
`,(0,p.jsx)(t.h2,{id:`action`,children:`Action`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`action`}),` is a plain `,(0,p.jsx)(t.code,{children:`ReactNode`}),` slot rather than a structured button-props
bag — render your own `,(0,p.jsx)(t.code,{children:`<Button>`}),` (or anything else) in it, same
convention as `,(0,p.jsx)(t.code,{children:`Card`}),`'s `,(0,p.jsx)(t.code,{children:`header`}),`/`,(0,p.jsx)(t.code,{children:`footer`}),` and `,(0,p.jsx)(t.code,{children:`Modal`}),`'s `,(0,p.jsx)(t.code,{children:`footer`}),`.`]}),`
`,(0,p.jsx)(t.h2,{id:`composition`,children:`Composition`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`Empty`}),` forwards its ref to the root `,(0,p.jsx)(t.code,{children:`<div>`}),` and spreads all native
`,(0,p.jsx)(t.code,{children:`<div>`}),` attributes, so it composes with the rest of the library without a
separate "as child" API.`]}),`
`,(0,p.jsx)(t.h2,{id:`qa-hooks`,children:`QA hooks`}),`
`,(0,p.jsxs)(t.p,{children:[`When `,(0,p.jsx)(t.code,{children:`dataTestId`}),` is set, the title and description render as
`,(0,p.jsx)(t.code,{children:"${dataTestId}-title"}),` and `,(0,p.jsx)(t.code,{children:"${dataTestId}-description"}),`. Nothing extra is
rendered without it. `,(0,p.jsx)(t.em,{children:`Changelog (1.21.0): added the derived title/description ids.`})]})]})}function f(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;e((()=>{p=t(),c(),s(),l()}))();export{f as default};