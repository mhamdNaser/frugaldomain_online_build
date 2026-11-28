import{D as e,T as t,i as n,s as r,w as i}from"./index-BwGp4ABK.js";import{n as a}from"./hash-DstM2wHj.js";import{t as o}from"./download-3ZpJah8W.js";import{n as s,r as c,t as l}from"./kit-J_WuzbUT.js";var u=e(t(),1),d=1e6,f=e=>new TextEncoder().encode(e).length;function p(e,t,n){let r=/<html(\s[^>]*)?>/i;return r.test(e)?e.replace(r,(e,r=``)=>`<html${r.replace(/\sdir\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi,``).replace(/\sdata-theme\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi,``)} dir="${t}" data-theme="${n}">`):`<!doctype html><html dir="${t}" data-theme="${n}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body>${e}</body></html>`}function m(e,t){return f(e)>512e3?null:{type:`render`,html:e,dir:t}}function h(e,t){return e?(e.postMessage(t,`*`),!0):!1}var g=e=>e===``?0:e.split(`
`).length,_=`<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pricing cards</title>
<style>
  :root {
    --ink: #0f172a; --muted: #64748b; --line: #e2e8f0;
    --surface: #ffffff; --canvas: #f8fafc; --accent: #0ea5e9;
  }
  [data-theme="dark"] {
    --ink: #e2e8f0; --muted: #94a3b8; --line: #1e293b;
    --surface: #0f172a; --canvas: #020617; --accent: #38bdf8;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0; padding: 32px; background: var(--canvas); color: var(--ink);
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Arabic", sans-serif;
  }
  .grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
  .card {
    background: var(--surface); border: 1px solid var(--line); border-radius: 16px;
    padding: 24px; display: flex; flex-direction: column; gap: 12px;
  }
  .card[data-featured] { border-color: var(--accent); box-shadow: 0 12px 30px rgb(14 165 233 / .12); }
  .name { margin: 0; font-size: 13px; font-weight: 700; text-transform: uppercase; color: var(--muted); }
  .price { margin: 0; font-size: 34px; font-weight: 800; }
  .price span { font-size: 14px; font-weight: 500; color: var(--muted); }
  ul { margin: 0; padding-inline-start: 18px; color: var(--muted); font-size: 14px; line-height: 1.9; }
  button {
    margin-block-start: auto; padding: 10px 16px; border-radius: 10px; border: 1px solid var(--line);
    background: transparent; color: inherit; font: inherit; font-weight: 600; cursor: pointer;
  }
  .card[data-featured] button { background: var(--accent); border-color: var(--accent); color: #fff; }
</style>
</head>
<body>
  <div class="grid">
    <article class="card">
      <p class="name">Starter</p>
      <p class="price">$0 <span>/ month</span></p>
      <ul><li>One project</li><li>Community support</li></ul>
      <button type="button">Choose Starter</button>
    </article>
    <article class="card" data-featured>
      <p class="name">Team</p>
      <p class="price">$24 <span>/ month</span></p>
      <ul><li>Ten projects</li><li>Priority support</li><li>Usage reports</li></ul>
      <button type="button">Choose Team</button>
    </article>
    <article class="card">
      <p class="name">Scale</p>
      <p class="price">$96 <span>/ month</span></p>
      <ul><li>Unlimited projects</li><li>SSO and audit log</li></ul>
      <button type="button">Talk to sales</button>
    </article>
  </div>
</body>
</html>
`,v={en:{source:`Component source (one HTML file)`,openFile:`Open an .html file`,sample:`Load the sample`,download:`Download .html`,copySource:`Copy HTML source`,stats:`Lines: {lines} · {size}`,loading:`Loading the component from the library…`,loaded:`Loaded “{slug}” from the component library.`,loadFailed:`Could not load “{slug}” from the library. You can still paste markup below.`,fileTooBig:`That file is {size}. Open a file of up to 500 KB.`,fileType:`Choose an .html or .htm file.`,fileRead:`Could not read that file.`,tooBig:`The document is larger than 500 KB, so the preview is paused. Shorten it to update the preview.`,preview:`Preview`,width:`Width`,mobile:`Mobile`,tablet:`Tablet`,desktop:`Desktop`,direction:`Direction`,ltr:`LTR`,rtl:`RTL`,theme:`Theme`,light:`Light`,dark:`Dark`,themeHint:`Sets data-theme and the colour scheme. Library templates follow the colour scheme.`,frameTitle:`Live preview of your component`,sandboxNote:`The preview runs in an isolated sandbox with no network access: its scripts work, but they cannot reach this page, its storage, your cookies or other sites. External fonts, images and scripts do not load.`,libraryHint:`Start from a real template: pick one in the`,libraryLink:`component library`,libraryHintEnd:`and choose “Open in playground”.`},ar:{source:`كود المكوّن (ملف HTML واحد)`,openFile:`افتح ملف HTML`,sample:`حمّل المثال`,download:`نزّل ملف HTML`,copySource:`انسخ كود HTML`,stats:`الأسطر: {lines} · {size}`,loading:`جارٍ تحميل المكوّن من المكتبة…`,loaded:`حُمّل «{slug}» من مكتبة المكوّنات.`,loadFailed:`تعذّر تحميل «{slug}» من المكتبة. لا يزال بإمكانك لصق الكود في الأسفل.`,fileTooBig:`حجم هذا الملف {size}. افتح ملفًا لا يتجاوز 500 كيلوبايت.`,fileType:`اختر ملفًا بصيغة html أو htm.`,fileRead:`تعذّرت قراءة هذا الملف.`,tooBig:`المستند أكبر من 500 كيلوبايت، لذا توقفت المعاينة مؤقتًا. اختصره لتتحدّث المعاينة.`,preview:`المعاينة`,width:`العرض`,mobile:`هاتف`,tablet:`جهاز لوحي`,desktop:`سطح المكتب`,direction:`الاتجاه`,ltr:`LTR`,rtl:`RTL`,theme:`السمة`,light:`فاتح`,dark:`داكن`,themeHint:`يضبط data-theme ونظام الألوان. قوالب المكتبة تتبع نظام الألوان.`,frameTitle:`معاينة حيّة لمكوّنك`,sandboxNote:`تعمل المعاينة في صندوق معزول بلا وصول إلى الشبكة: تعمل سكربتاتها، لكنها لا تستطيع الوصول إلى هذه الصفحة ولا تخزينها ولا ملفات تعريف الارتباط لديك ولا إلى مواقع أخرى. الخطوط والصور والسكربتات الخارجية لا تُحمّل.`,libraryHint:`ابدأ من قالب حقيقي: اختر واحدًا من`,libraryLink:`مكتبة المكوّنات`,libraryHintEnd:`ثم اضغط «افتحه في الملعب».`}};function y(e,t,n={}){return v[e][t].replace(/\{(\w+)\}/g,(e,t)=>t in n?String(n[t]):e)}var b=i(),x=300;function S({locale:e}){let t=(0,u.useId)(),i=n(),v=a(),[S,C]=(0,u.useState)(_),[w,T]=(0,u.useState)(`desktop`),[E,D]=(0,u.useState)(`ltr`),[O,k]=(0,u.useState)(`light`),[A,j]=(0,u.useState)(null),[M,N]=(0,u.useState)(``),[P,F]=(0,u.useState)(0),I=(0,u.useMemo)(()=>p(S,E,O),[S,E,O]),L=(0,u.useMemo)(()=>m(I,E),[I,E]),R=(0,u.useRef)(L),z=(0,u.useRef)(null),B=(0,u.useRef)(-1),V=(0,u.useRef)(null);(0,u.useEffect)(()=>{R.current=L},[L]),(0,u.useEffect)(()=>{if(!L||L===z.current)return;let e=setTimeout(()=>{R.current!==z.current&&F(e=>e+1)},x);return()=>clearTimeout(e)},[L]);function H(){if(B.current===P)return;let e=R.current;e&&h(V.current?.contentWindow,e)&&(B.current=P,z.current=e)}(0,u.useEffect)(()=>{if(!v)return;let e=!1;return fetch(`/components/${v}/template.html`).then(e=>{if(!e.ok)throw Error(String(e.status));return e.text()}).then(t=>{e||(C(t.slice(0,d)),j({slug:v,ok:!0}))}).catch(()=>{e||j({slug:v,ok:!1})}),()=>{e=!0}},[v]);async function U(t){if(N(``),!/\.html?$/i.test(t.name)&&t.type!==`text/html`)return N(y(e,`fileType`));if(t.size>512e3)return N(y(e,`fileTooBig`,{size:r(e,t.size)}));try{C(await t.text())}catch{N(y(e,`fileRead`))}}function W(){o(new Blob([S],{type:`text/html;charset=utf-8`}),`${A?.ok?A.slug:`component`}.html`)}let G=v!==null&&A?.slug!==v?y(e,`loading`):A?.ok&&A.slug===v?y(e,`loaded`,{slug:A.slug}):``;return(0,b.jsxs)(`div`,{className:`tool-cols`,children:[(0,b.jsxs)(`div`,{children:[(0,b.jsxs)(`div`,{className:`field`,children:[(0,b.jsx)(`label`,{htmlFor:`${t}-src`,children:y(e,`source`)}),(0,b.jsx)(`textarea`,{id:`${t}-src`,className:`mono cp-editor`,dir:`ltr`,spellCheck:!1,autoCapitalize:`off`,autoCorrect:`off`,maxLength:d,value:S,onChange:e=>C(e.target.value)}),(0,b.jsx)(`p`,{className:`hint`,children:y(e,`stats`,{lines:g(S),size:r(e,f(S))})})]}),(0,b.jsx)(`p`,{className:`status`,"aria-live":`polite`,children:G}),A&&!A.ok&&A.slug===v&&(0,b.jsx)(`p`,{className:`error`,role:`alert`,children:y(e,`loadFailed`,{slug:A.slug})}),(0,b.jsxs)(`div`,{className:`tool-bar`,children:[(0,b.jsx)(l,{text:S,locale:e,label:y(e,`copySource`)}),(0,b.jsx)(`button`,{type:`button`,className:`button small`,onClick:W,children:y(e,`download`)}),(0,b.jsx)(`button`,{type:`button`,className:`button-outline small`,onClick:()=>C(_),children:y(e,`sample`)})]}),(0,b.jsx)(s,{locale:e,accept:`.html,.htm,text/html`,label:y(e,`openFile`),onFile:e=>void U(e)}),M&&(0,b.jsx)(`p`,{className:`error`,role:`alert`,children:M})]}),(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`h2`,{className:`cp-heading`,children:y(e,`preview`)}),(0,b.jsxs)(`div`,{className:`tool-bar`,children:[(0,b.jsx)(c,{legend:y(e,`width`),value:w,onChange:T,options:[{value:`mobile`,label:y(e,`mobile`)},{value:`tablet`,label:y(e,`tablet`)},{value:`desktop`,label:y(e,`desktop`)}]}),(0,b.jsx)(c,{legend:y(e,`direction`),value:E,onChange:D,options:[{value:`ltr`,label:y(e,`ltr`)},{value:`rtl`,label:y(e,`rtl`)}]}),(0,b.jsx)(c,{legend:y(e,`theme`),value:O,onChange:k,options:[{value:`light`,label:y(e,`light`)},{value:`dark`,label:y(e,`dark`)}]})]}),(0,b.jsx)(`p`,{className:`hint`,children:y(e,`themeHint`)}),!L&&(0,b.jsx)(`p`,{className:`error`,role:`alert`,children:y(e,`tooBig`)}),(0,b.jsx)(`div`,{className:`cl-stage`,children:i&&(0,b.jsx)(`iframe`,{ref:V,src:`/components/sandbox.html`,sandbox:`allow-scripts`,title:y(e,`frameTitle`),className:`preview-frame cp-frame cl-w-${w} cl-scheme-${O}`,onLoad:H},P)}),(0,b.jsx)(`p`,{className:`notice`,children:y(e,`sandboxNote`)}),(0,b.jsxs)(`p`,{className:`hint`,children:[y(e,`libraryHint`),` `,(0,b.jsx)(`a`,{href:`/${e}/tools/component-library`,children:y(e,`libraryLink`)}),` `,y(e,`libraryHintEnd`)]})]})]})}export{S as default};