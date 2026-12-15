import{n as e,r as t}from"./rolldown-runtime-DaJ6WEGw.js";import{t as n}from"./iframe-DMM3_b0W.js";import{t as r}from"./Input-DTpxZdTV.js";import{t as i}from"./Input-CQPb32LT.js";import{a,n as o,o as s,r as c,s as l,t as u}from"./FormField-D1xGfeSp.js";import{t as d}from"./FormContainer-CX3jL9kE.js";var f=t({CustomFieldWithSetFieldValue:()=>v,Primary:()=>g,ValidationError:()=>_,__namedExportsOrder:()=>y,default:()=>h}),p,m,h,g,_,v,y,b=e((()=>{l(),o(),d(),i(),p=n(),m=a({firstName:s().required(`First name is required`),lastName:s().required(`Last name is required`)}),h={title:`Components/FormField`,component:u,parameters:{layout:`centered`}},g={render:()=>(0,p.jsx)(`div`,{className:`flex w-96 flex-col gap-4`,children:(0,p.jsxs)(c,{validationSchema:m,defaultValues:{firstName:``,lastName:``},onSubmit:()=>{},children:[(0,p.jsx)(u,{name:`firstName`,render:e=>(0,p.jsx)(r,{...e,label:`First name`})}),(0,p.jsx)(u,{name:`lastName`,render:e=>(0,p.jsx)(r,{...e,label:`Last name`})})]})})},_={name:`Submitted with an empty required field`,render:()=>(0,p.jsx)(`div`,{className:`flex w-96 flex-col gap-4`,children:(0,p.jsxs)(c,{validationSchema:m,defaultValues:{firstName:``,lastName:``},onSubmit:()=>{},buttons:[{children:`Submit`,type:`submit`,variant:`primary`}],mode:`onSubmit`,children:[(0,p.jsx)(u,{name:`firstName`,render:e=>(0,p.jsx)(r,{...e,label:`First name`})}),(0,p.jsx)(u,{name:`lastName`,render:e=>(0,p.jsx)(r,{...e,label:`Last name`})})]})})},v={name:`Custom field using setFieldValue`,render:()=>(0,p.jsx)(`div`,{className:`flex w-96 flex-col gap-4`,children:(0,p.jsx)(c,{validationSchema:m,defaultValues:{firstName:``,lastName:``},onSubmit:()=>{},children:(0,p.jsx)(u,{name:`firstName`,render:({value:e,setFieldValue:t,isValid:n,errorText:r})=>(0,p.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,p.jsx)(`input`,{className:`rounded-lg border border-border-default px-3 py-2`,value:e??``,onChange:e=>t(e.target.value)}),n&&(0,p.jsx)(`span`,{className:`text-p-sm text-green-700`,children:`Looks good`}),r&&(0,p.jsx)(`span`,{className:`text-p-sm text-red-700`,children:r})]})})})})},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex w-96 flex-col gap-4">
      <FormContainer validationSchema={schema} defaultValues={{
      firstName: '',
      lastName: ''
    }} onSubmit={() => {}}>
        <FormField name="firstName" render={props => <Input {...props} label="First name" />} />
        <FormField name="lastName" render={props => <Input {...props} label="Last name" />} />
      </FormContainer>
    </div>
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Submitted with an empty required field',
  render: () => <div className="flex w-96 flex-col gap-4">
      <FormContainer validationSchema={schema} defaultValues={{
      firstName: '',
      lastName: ''
    }} onSubmit={() => {}} buttons={[{
      children: 'Submit',
      type: 'submit',
      variant: 'primary'
    }]} mode="onSubmit">
        <FormField name="firstName" render={props => <Input {...props} label="First name" />} />
        <FormField name="lastName" render={props => <Input {...props} label="Last name" />} />
      </FormContainer>
    </div>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Custom field using setFieldValue',
  render: () => <div className="flex w-96 flex-col gap-4">
      <FormContainer validationSchema={schema} defaultValues={{
      firstName: '',
      lastName: ''
    }} onSubmit={() => {}}>
        <FormField name="firstName" render={({
        value,
        setFieldValue,
        isValid,
        errorText
      }) => <div className="flex flex-col gap-1">
              <input className="rounded-lg border border-border-default px-3 py-2" value={value ?? ''} onChange={e => setFieldValue(e.target.value)} />
              {isValid && <span className="text-p-sm text-green-700">Looks good</span>}
              {errorText && <span className="text-p-sm text-red-700">{errorText}</span>}
            </div>} />
      </FormContainer>
    </div>
}`,...v.parameters?.docs?.source}}},y=[`Primary`,`ValidationError`,`CustomFieldWithSetFieldValue`]}));b();export{v as CustomFieldWithSetFieldValue,g as Primary,_ as ValidationError,y as __namedExportsOrder,h as default,b as n,f as t};