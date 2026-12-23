import{n as e}from"./rolldown-runtime-DaJ6WEGw.js";import{t}from"./iframe-BT99Qo7G.js";import{i as n}from"./react-BW6SxG3f.js";import{s as r,u as i}from"./blocks-3tNhvaa1.js";import{t as a}from"./mdx-react-shim-0LezDdgL.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Hooks/useDispatchEventOnScroll`}),`
`,(0,c.jsx)(t.h1,{id:`usedispatcheventonscroll`,children:`useDispatchEventOnScroll`}),`
`,(0,c.jsx)(t.p,{children:`Returns a function that tells the rest of the page a container has
scrolled, so that open menus elsewhere can close themselves.`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { useDispatchEventOnScroll } from '@dinofront/design_system';

function ScrollArea({ children }: { children: React.ReactNode }) {
  const dispatchScroll = useDispatchEventOnScroll();

  return <div onScroll={dispatchScroll}>{children}</div>;
}
`})}),`
`,(0,c.jsx)(t.h2,{id:`api`,children:`API`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`function useDispatchEventOnScroll(): () => void;
`})}),`
`,(0,c.jsxs)(t.p,{children:[`Dispatches a `,(0,c.jsx)(t.code,{children:`CustomEvent`}),` on `,(0,c.jsx)(t.code,{children:`document`}),`, named `,(0,c.jsx)(t.code,{children:`CUSTOM_SCROLL_NAME`}),`, with
`,(0,c.jsx)(t.code,{children:`CUSTOM_SCROLL_MESSAGE`}),` as its `,(0,c.jsx)(t.code,{children:`detail`}),`. Both constants are exported from
the package for the listening side.`]})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;e((()=>{c=t(),a(),i()}))();export{s as default};