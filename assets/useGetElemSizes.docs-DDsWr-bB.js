import{n as e}from"./rolldown-runtime-DaJ6WEGw.js";import{t}from"./iframe-CK66jlDk.js";import{i as n}from"./react-CY1h2qCQ.js";import{s as r,u as i}from"./blocks-ConaEeUI.js";import{t as a}from"./mdx-react-shim-DAvqXmzd.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...n(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Hooks/useGetElemSizes`}),`
`,(0,c.jsx)(t.h1,{id:`usegetelemsizes`,children:`useGetElemSizes`}),`
`,(0,c.jsx)(t.p,{children:`Reads the current size of an element, or zeros while there is no element.`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { useState } from 'react';
import { useGetElemSizes } from '@dinofront/design_system';

function Panel() {
  const [element, setElement] = useState<HTMLDivElement | null>(null);
  const { height, scrollHeight } = useGetElemSizes(element);

  return <div ref={setElement}>{scrollHeight > height ? 'Scrollable' : 'Fits'}</div>;
}
`})}),`
`,(0,c.jsx)(t.h2,{id:`api`,children:`API`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-ts`,children:`function useGetElemSizes(element: HTMLElement | null): {
  width: number;
  height: number;
  scrollHeight: number;
};
`})}),`
`,(0,c.jsx)(t.p,{children:`Pass the element itself, not a ref object. The size is read on each render;
the hook does not watch for size changes.`})]})}function s(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;e((()=>{c=t(),a(),i()}))();export{s as default};