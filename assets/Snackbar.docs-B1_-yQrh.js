import{n as e}from"./rolldown-runtime-DaJ6WEGw.js";import{t}from"./iframe-B70b517C.js";import{i as n}from"./react-CAQuwNL3.js";import{c as r,i,l as a,s as o,u as s}from"./blocks-Ds-AGqmN.js";import{t as c}from"./mdx-react-shim-91QUZpMs.js";import{n as l,t as u}from"./Snackbar.stories-BR4x3GDa.js";function d(e){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...n(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(o,{of:u}),`
`,(0,p.jsx)(t.h1,{id:`snackbar`,children:`Snackbar`}),`
`,(0,p.jsxs)(t.p,{children:[`A toast-notification system built as a context-provider + hook pair
instead of a plain presentational component. `,(0,p.jsx)(t.code,{children:`SnackbarProvider`}),` mounts a
portalled toast stack (rendered into `,(0,p.jsx)(t.code,{children:`document.body`}),`) alongside its
`,(0,p.jsx)(t.code,{children:`children`}),`, and `,(0,p.jsx)(t.code,{children:`useSnackbar()`}),` gives any descendant an imperative
`,(0,p.jsx)(t.code,{children:`show`}),`/`,(0,p.jsx)(t.code,{children:`dismiss`}),` API — there's no `,(0,p.jsx)(t.code,{children:`<Snackbar />`}),` element to place inline.`]}),`
`,(0,p.jsx)(r,{}),`
`,(0,p.jsx)(t.h2,{id:`setup`,children:`Setup`}),`
`,(0,p.jsxs)(t.p,{children:[`Mount one `,(0,p.jsx)(t.code,{children:`SnackbarProvider`}),` near the root of the app (or the root of a
Storybook decorator, as in these stories):`]}),`
`,(0,p.jsx)(t.pre,{children:(0,p.jsx)(t.code,{className:`language-tsx`,children:`import { SnackbarProvider } from '@ps-tools/ui';

function App() {
  return (
    <SnackbarProvider>
      <YourApp />
    </SnackbarProvider>
  );
}
`})}),`
`,(0,p.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,p.jsxs)(t.p,{children:[`Call `,(0,p.jsx)(t.code,{children:`useSnackbar()`}),` from any component under the provider:`]}),`
`,(0,p.jsx)(t.pre,{children:(0,p.jsx)(t.code,{className:`language-tsx`,children:`import { useSnackbar } from '@ps-tools/ui';

function SaveButton() {
  const { show } = useSnackbar();

  return (
    <button onClick={() => show({ message: 'Changes saved', variant: 'success' })}>Save</button>
  );
}
`})}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`show`}),` returns the toast's `,(0,p.jsx)(t.code,{children:`id`}),` (either the one you pass in, or an
auto-generated one), which you can hold onto to `,(0,p.jsx)(t.code,{children:`dismiss()`}),` it early —
see the "Persistent" story, which shows a toast with `,(0,p.jsx)(t.code,{children:`duration: 0`}),` and
dismisses it manually.`]}),`
`,(0,p.jsxs)(t.p,{children:[`Calling `,(0,p.jsx)(t.code,{children:`useSnackbar()`}),` outside a `,(0,p.jsx)(t.code,{children:`SnackbarProvider`}),` throws
(`,(0,p.jsx)(t.code,{children:`"useSnackbar must be used inside <SnackbarProvider>"`}),`), matching the
source implementation's fail-fast behavior rather than silently
no-op-ing.`]}),`
`,(0,p.jsx)(t.h2,{id:`failed-requests`,children:`Failed requests`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`checkAuthorization(statusCode)`}),` shows its own error snackbar for 400, 403
and 500 responses, through the most recently mounted `,(0,p.jsx)(t.code,{children:`SnackbarProvider`}),`.
The app only needs the provider; a message raised before it mounts is
shown once it does. `,(0,p.jsxs)(t.em,{children:[`Changelog (1.25.0): replaces the `,(0,p.jsx)(t.code,{children:`onError`}),` option.`]})]}),`
`,(0,p.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,p.jsx)(i,{}),`
`,(0,p.jsx)(t.h2,{id:`variants`,children:`Variants`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`variant`}),` selects the toast's icon and icon color: `,(0,p.jsx)(t.code,{children:`success`}),`, `,(0,p.jsx)(t.code,{children:`warning`}),`,
`,(0,p.jsx)(t.code,{children:`danger`}),`, `,(0,p.jsx)(t.code,{children:`info`}),`, or `,(0,p.jsx)(t.code,{children:`neutral`}),` (the default). All variants currently
share the same dark container styling (`,(0,p.jsx)(t.code,{children:`bg-gray-900`}),` / `,(0,p.jsx)(t.code,{children:`dark:bg-gray-700`}),`)
— only the icon and its color change, mirroring the source design
system exactly.`]}),`
`,(0,p.jsx)(a,{}),`
`,(0,p.jsx)(t.h2,{id:`auto-dismiss`,children:`Auto-dismiss`}),`
`,(0,p.jsxs)(t.p,{children:[`Toasts auto-dismiss after `,(0,p.jsx)(t.code,{children:`duration`}),` milliseconds (default `,(0,p.jsx)(t.code,{children:`5000`}),`). Pass
`,(0,p.jsx)(t.code,{children:`duration: 0`}),` to keep a toast on screen until `,(0,p.jsx)(t.code,{children:`dismiss(id)`}),` is called
explicitly.`]}),`
`,(0,p.jsx)(t.h2,{id:`action-button`,children:`Action button`}),`
`,(0,p.jsxs)(t.p,{children:[`Pass `,(0,p.jsx)(t.code,{children:`action`}),` to render a trailing text button. Clicking it fires
`,(0,p.jsx)(t.code,{children:`action.onClick()`}),` and then dismisses the toast:`]}),`
`,(0,p.jsx)(t.pre,{children:(0,p.jsx)(t.code,{className:`language-tsx`,children:`show({
  message: 'Conversation archived',
  action: { label: 'Undo', onClick: () => restoreConversation() },
});
`})}),`
`,(0,p.jsx)(t.h2,{id:`qa-hooks`,children:`QA hooks`}),`
`,(0,p.jsxs)(t.p,{children:[`Because there's no `,(0,p.jsx)(t.code,{children:`<Snackbar />`}),` JSX element for a consumer to attach
`,(0,p.jsx)(t.code,{children:`dataTestId`}),` to, the QA hook surfaces in two places instead:`]}),`
`,(0,p.jsxs)(t.ul,{children:[`
`,(0,p.jsxs)(t.li,{children:[(0,p.jsx)(t.code,{children:`SnackbarProvider`}),`'s own `,(0,p.jsx)(t.code,{children:`dataTestId`}),` prop renders as `,(0,p.jsx)(t.code,{children:`data-test-id`}),` on
the portalled toast-stack container.`]}),`
`,(0,p.jsxs)(t.li,{children:[`Each `,(0,p.jsx)(t.code,{children:`show()`}),` call accepts an optional `,(0,p.jsx)(t.code,{children:`dataTestId`}),` (part of
`,(0,p.jsx)(t.code,{children:`SnackbarItem`}),`), rendered as `,(0,p.jsx)(t.code,{children:`data-test-id`}),` on that specific toast's
root element — see the "Tagging a toast with dataTestId" story.`]}),`
`]}),`
`,(0,p.jsxs)(t.p,{children:[`Every toast root also renders `,(0,p.jsx)(t.code,{children:`data-type`}),` with its variant (`,(0,p.jsx)(t.code,{children:`success`}),`,
`,(0,p.jsx)(t.code,{children:`danger`}),`, `,(0,p.jsx)(t.code,{children:`warning`}),`, `,(0,p.jsx)(t.code,{children:`info`}),`, `,(0,p.jsx)(t.code,{children:`neutral`}),`) — always present, independent of
`,(0,p.jsx)(t.code,{children:`dataTestId`}),` — so QA can tell a success notice from an error one without
relying on text or colour. `,(0,p.jsxs)(t.em,{children:[`Changelog (1.21.0): added `,(0,p.jsx)(t.code,{children:`data-type`}),`.`]})]}),`
`,(0,p.jsx)(t.h2,{id:`position`,children:`Position`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`SnackbarProvider`}),` takes a `,(0,p.jsx)(t.code,{children:`position`}),` prop (`,(0,p.jsx)(t.code,{children:`top-left`}),`, `,(0,p.jsx)(t.code,{children:`top-center`}),`,
`,(0,p.jsx)(t.code,{children:`top-right`}),`, `,(0,p.jsx)(t.code,{children:`bottom-left`}),`, `,(0,p.jsx)(t.code,{children:`bottom-center`}),`, `,(0,p.jsx)(t.code,{children:`bottom-right`}),`; default
`,(0,p.jsx)(t.code,{children:`bottom-center`}),`) that sets the default for every toast. A single `,(0,p.jsx)(t.code,{children:`show()`}),`
call can override it with its own `,(0,p.jsx)(t.code,{children:`position`}),`, so toasts in different
corners can be on screen at once — one stack per corner, each stacking
newest-last. See the "Multiple Corners" story.`]}),`
`,(0,p.jsx)(t.h2,{id:`composition`,children:`Composition`}),`
`,(0,p.jsxs)(t.p,{children:[(0,p.jsx)(t.code,{children:`SnackbarProvider`}),` renders its `,(0,p.jsx)(t.code,{children:`children`}),` in place and portals the toast
stack into `,(0,p.jsx)(t.code,{children:`document.body`}),`, so it composes with routers, layout
providers, and any other component in this library without affecting
document flow.`]})]})}function f(e={}){let{wrapper:t}={...n(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;e((()=>{p=t(),c(),s(),l()}))();export{f as default};