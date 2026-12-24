import{a as e,n as t,r as n}from"./rolldown-runtime-DaJ6WEGw.js";import{f as r,t as i}from"./iframe-B70b517C.js";import{A as a,ft as o,it as s,t as c}from"./lucide-react-C4tVlT_X.js";import{i as l,n as u,r as d,t as f}from"./Input-Bd7oVo2S.js";import{t as p}from"./Tooltip-BALBrAM0.js";import{t as m}from"./Tooltip-CZqYqEQE.js";import{a as h,o as g,r as _,s as v,t as y}from"./FormField-DepIFOZ9.js";import{t as b}from"./FormField-itskmN7i.js";import{t as x}from"./FormContainer-DdU-ve9y.js";var S=n({AllSizes:()=>R,CustomClassName:()=>I,Disabled:()=>j,MaskDisabled:()=>U,MaskInFormField:()=>G,MaskPhone:()=>V,MaskTime_:()=>B,MaskWithError:()=>H,Primary:()=>E,Required:()=>O,WithAddons:()=>P,WithError:()=>A,WithHelperText:()=>k,WithLabel:()=>D,WithLabelAddons:()=>F,WithLeftIcon:()=>M,WithRightIcon:()=>N,__namedExportsOrder:()=>K,default:()=>T}),C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q=t((()=>{c(),C=e(r(),1),v(),u(),x(),b(),d(),m(),w=i(),T={title:`Components/Input`,component:f,parameters:{layout:`centered`},argTypes:{size:{control:`select`,options:[`lg`,`md`,`sm`]}},args:{placeholder:`Enter a value`,size:`md`,disabled:!1,required:!1,error:!1},decorators:[e=>(0,w.jsx)(`div`,{className:`w-80`,children:(0,w.jsx)(e,{})})]},E={},D={args:{label:`Email address`}},O={args:{label:`Email address`,required:!0}},k={args:{label:`Email address`,helperText:`We'll never share your email.`}},A={args:{label:`Email address`,error:!0,errorText:`Please enter a valid email address.`,defaultValue:`not-an-email`}},j={args:{label:`Email address`,disabled:!0,defaultValue:`disabled@example.com`}},M={args:{label:`Search`,leftIcon:(0,w.jsx)(a,{className:`h-4 w-4`}),placeholder:`Search...`}},N={args:{label:`Email address`,rightIcon:(0,w.jsx)(s,{className:`h-4 w-4`})}},P={args:{label:`Website`,leftAddon:`https://`,rightAddon:`.com`,placeholder:`example`}},F={name:`With label addons`,args:{label:`API key`,labelAddons:(0,w.jsx)(p,{content:`Found in Settings → Developer → API keys.`,children:(0,w.jsx)(`button`,{type:`button`,"aria-label":`More info`,className:`text-fg-tertiary hover:text-fg-default`,children:(0,w.jsx)(o,{className:`h-3.5 w-3.5`})})})}},I={name:`Overriding classes via className`,args:{label:`Email address`,className:`text-fg-brand`}},L=[`sm`,`md`,`lg`],R={render:e=>(0,w.jsx)(`div`,{className:`flex flex-col gap-4`,children:L.map(t=>(0,w.jsx)(f,{...e,size:t,label:`Size: ${t}`},t))})},z=e=>{let[t,n]=(0,C.useState)(``);return(0,w.jsx)(f,{...e,value:t,onChange:e=>n(e.target.value),helperText:`value: "${t||`(empty)`}"`})},B={name:`Mask – time (99h 99m)`,args:{mask:`99h 99m`,maskChar:`_`,label:`Working time`,placeholder:void 0},render:e=>(0,w.jsx)(z,{...e})},V={name:`Mask – phone`,args:{mask:`(999) 999-9999`,maskChar:null,label:`Phone`,maskPlaceholder:`(555) 555-5555`},render:e=>(0,w.jsx)(z,{...e})},H={name:`Mask + error`,args:{mask:`99h 99m`,maskChar:`_`,label:`Working time`,errorText:`Working time is required.`},render:e=>(0,w.jsx)(z,{...e,helperText:void 0})},U={name:`Mask + disabled`,args:{mask:`99h 99m`,maskChar:`_`,label:`Working time`,disabled:!0,value:`08h 30m`}},W=h({workingTime:g().test(`filled`,`Working time is required`,e=>!l(e,`99h 99m`)).test(`complete`,`Enter hours and minutes`,e=>!e||!e.includes(`_`))}),G={name:`Mask in react-hook-form FormField`,render:()=>(0,w.jsx)(_,{validationSchema:W,defaultValues:{workingTime:``},onSubmit:()=>{},buttons:[{children:`Submit`,type:`submit`,variant:`primary`}],mode:`onSubmit`,children:(0,w.jsx)(y,{name:`workingTime`,render:e=>(0,w.jsx)(f,{...e,mask:`99h 99m`,maskChar:`_`,label:`Working time`})})})},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Email address'
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Email address',
    required: true
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Email address',
    helperText: "We'll never share your email."
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Email address',
    error: true,
    errorText: 'Please enter a valid email address.',
    defaultValue: 'not-an-email'
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Email address',
    disabled: true,
    defaultValue: 'disabled@example.com'
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Search',
    leftIcon: <Search className="h-4 w-4" />,
    placeholder: 'Search...'
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Email address',
    rightIcon: <Mail className="h-4 w-4" />
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Website',
    leftAddon: 'https://',
    rightAddon: '.com',
    placeholder: 'example'
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'With label addons',
  args: {
    label: 'API key',
    labelAddons: <Tooltip content="Found in Settings → Developer → API keys.">
        <button type="button" aria-label="More info" className="text-fg-tertiary hover:text-fg-default">
          <Info className="h-3.5 w-3.5" />
        </button>
      </Tooltip>
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Overriding classes via className',
  args: {
    label: 'Email address',
    className: 'text-fg-brand'
  }
}`,...I.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: args => <div className="flex flex-col gap-4">
      {SIZES.map(size => <Input key={size} {...args} size={size} label={\`Size: \${size}\`} />)}
    </div>
}`,...R.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Mask – time (99h 99m)',
  args: {
    mask: '99h 99m',
    maskChar: '_',
    label: 'Working time',
    placeholder: undefined
  },
  render: args => <MaskTime {...args} />
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Mask – phone',
  args: {
    mask: '(999) 999-9999',
    maskChar: null,
    label: 'Phone',
    maskPlaceholder: '(555) 555-5555'
  },
  render: args => <MaskTime {...args} />
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Mask + error',
  args: {
    mask: '99h 99m',
    maskChar: '_',
    label: 'Working time',
    errorText: 'Working time is required.'
  },
  render: args => <MaskTime {...args} helperText={undefined} />
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Mask + disabled',
  args: {
    mask: '99h 99m',
    maskChar: '_',
    label: 'Working time',
    disabled: true,
    value: '08h 30m'
  }
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Mask in react-hook-form FormField',
  render: () => <FormContainer validationSchema={maskSchema} defaultValues={{
    workingTime: ''
  }} onSubmit={() => {}} buttons={[{
    children: 'Submit',
    type: 'submit',
    variant: 'primary'
  }]} mode="onSubmit">
      <FormField name="workingTime" render={props => <Input {...props} mask="99h 99m" maskChar="_" label="Working time" />} />
    </FormContainer>
}`,...G.parameters?.docs?.source}}},K=[`Primary`,`WithLabel`,`Required`,`WithHelperText`,`WithError`,`Disabled`,`WithLeftIcon`,`WithRightIcon`,`WithAddons`,`WithLabelAddons`,`CustomClassName`,`AllSizes`,`MaskTime_`,`MaskPhone`,`MaskWithError`,`MaskDisabled`,`MaskInFormField`]}));q();export{R as AllSizes,I as CustomClassName,j as Disabled,U as MaskDisabled,G as MaskInFormField,V as MaskPhone,B as MaskTime_,H as MaskWithError,E as Primary,O as Required,P as WithAddons,A as WithError,k as WithHelperText,D as WithLabel,F as WithLabelAddons,M as WithLeftIcon,N as WithRightIcon,K as __namedExportsOrder,T as default,q as n,S as t};