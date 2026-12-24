import{a as e,n as t,r as n}from"./rolldown-runtime-DaJ6WEGw.js";import{f as r,t as i}from"./iframe-B70b517C.js";import{t as a}from"./Button-CU1Jmi_y.js";import{t as o}from"./Button-DZ7Kg9MN.js";import{t as s}from"./Input-Bd7oVo2S.js";import{t as c}from"./Input-CrHuJ3lM.js";import{a as l,i as u,o as d,r as f,s as p,t as m}from"./FormField-DepIFOZ9.js";import{t as h}from"./FormField-itskmN7i.js";var g=n({RevalidateOnLocaleChange:()=>w,SignIn:()=>C,__namedExportsOrder:()=>T,default:()=>S}),_,v,y,b,x,S,C,w,T,E=t((()=>{_=e(r(),1),p(),u(),h(),c(),o(),v=i(),y=l({email:d().email(`Enter a valid email address`).required(`Email is required`),password:d().min(8,`Must be at least 8 characters`).required(`Password is required`)}),b=l({email:d().email(`Enter a valid email`).required(`Email is required`)}),x=l({email:d().email(`Introduce un correo válido`).required(`El correo es obligatorio`)}),S={title:`Components/FormContainer`,component:f,parameters:{layout:`centered`}},C={render:()=>(0,v.jsx)(`div`,{className:`w-80`,children:(0,v.jsxs)(f,{validationSchema:y,defaultValues:{email:``,password:``},onSubmit:e=>alert(JSON.stringify(e)),buttons:[{children:`Sign in`,type:`submit`,variant:`primary`,fullWidth:!0}],children:[(0,v.jsx)(m,{name:`email`,render:e=>(0,v.jsx)(s,{...e,label:`Email`,type:`email`,placeholder:`you@example.com`})}),(0,v.jsx)(m,{name:`password`,render:e=>(0,v.jsx)(s,{...e,label:`Password`,type:`password`})})]})})},w={name:`Revalidate on locale change`,render:()=>{function e(){let[e,t]=(0,_.useState)(`en`);return(0,v.jsxs)(`div`,{className:`flex w-80 flex-col gap-3`,children:[(0,v.jsxs)(`div`,{className:`flex gap-2`,children:[(0,v.jsx)(a,{size:`sm`,variant:e===`en`?`primary`:`secondary`,onClick:()=>t(`en`),children:`EN`}),(0,v.jsx)(a,{size:`sm`,variant:e===`es`?`primary`:`secondary`,onClick:()=>t(`es`),children:`ES`})]}),(0,v.jsx)(f,{validationSchema:e===`en`?b:x,defaultValues:{email:``},revalidateKey:e,onSubmit:()=>{},buttons:[{children:`Submit`,type:`submit`,variant:`primary`}],children:(0,v.jsx)(m,{name:`email`,render:e=>(0,v.jsx)(s,{...e,label:`Email`})})})]})}return(0,v.jsx)(e,{})}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <div className="w-80">
      <FormContainer validationSchema={signInSchema} defaultValues={{
      email: '',
      password: ''
    }} onSubmit={data => alert(JSON.stringify(data))} buttons={[{
      children: 'Sign in',
      type: 'submit',
      variant: 'primary',
      fullWidth: true
    }]}>
        <FormField name="email" render={props => <Input {...props} label="Email" type="email" placeholder="you@example.com" />} />
        <FormField name="password" render={props => <Input {...props} label="Password" type="password" />} />
      </FormContainer>
    </div>
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Revalidate on locale change',
  render: () => {
    function LocaleDemo() {
      const [locale, setLocale] = useState<'en' | 'es'>('en');
      return <div className="flex w-80 flex-col gap-3">
          <div className="flex gap-2">
            <Button size="sm" variant={locale === 'en' ? 'primary' : 'secondary'} onClick={() => setLocale('en')}>
              EN
            </Button>
            <Button size="sm" variant={locale === 'es' ? 'primary' : 'secondary'} onClick={() => setLocale('es')}>
              ES
            </Button>
          </div>
          <FormContainer validationSchema={locale === 'en' ? emailSchemaEn : emailSchemaEs} defaultValues={{
          email: ''
        }} revalidateKey={locale} onSubmit={() => {}} buttons={[{
          children: 'Submit',
          type: 'submit',
          variant: 'primary'
        }]}>
            <FormField name="email" render={props => <Input {...props} label="Email" />} />
          </FormContainer>
        </div>;
    }
    return <LocaleDemo />;
  }
}`,...w.parameters?.docs?.source}}},T=[`SignIn`,`RevalidateOnLocaleChange`]}));E();export{w as RevalidateOnLocaleChange,C as SignIn,T as __namedExportsOrder,S as default,E as n,g as t};