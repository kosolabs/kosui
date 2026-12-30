import{B as e,R as l,et as u,ht as c,it as i,mt as a,nt as o,vt as s}from"../chunks/DJf6i8BK.js";import{r,t}from"../chunks/CRhvpGVw.js";import{f,m}from"../chunks/_iRIJbyT.js";import{n}from"../chunks/Cg0KRjx8.js";import{t as p}from"../chunks/DLs_O_zo.js";import{n as d,t as h}from"../chunks/BXkFiz9_.js";import{t as g}from"../chunks/CAH0-SVB.js";import{t as _}from"../chunks/1AIfn0CT.js";var v=e(`<!> <!> <!> <!> <!> <!>`,1);function y(e){let y=c(`# Weekly update

The new editor shipped with **bold**, *italic*, ~~strikethrough~~ and \`inline code\`.

> Keep messages short and link to the details.

## Next steps

1. Review the [design notes](https://svelte.dev)
2. Ship the beta

- Write release notes
- Tell the team

- [x] Fix the menu focus bug
- [ ] Update the docs

| Task     | Owner | Points |
| :------- | :---: | -----: |
| Editor   |  Ana  |      5 |
| Settings |  Raj  |     13 |

\`\`\`ts
const greeting = "hello";
\`\`\`

---

![An example avatar](/avatar-example.svg)`),b=c(`outlined`),x=c(`primary`),S=c(`xs`),C=c(!0),w=c(!1),T=c(!1);h(e,{get docs(){return t},playground:e=>{d(e,{component:e=>{r(e,{get variant(){return i(b)},get color(){return i(x)},get shape(){return i(S)},get preview(){return i(C)},get readonly(){return i(w)},get disabled(){return i(T)},"aria-label":`Update`,placeholder:`What happened this week?`,class:`h-120 w-full max-w-2xl`,get value(){return i(y)},set value(e){a(y,e,!0)}})},controls:e=>{var c=v(),r=u(c);{let e=s(()=>[...n]);_(r,{get options(){return i(e)},label:`Variant`,get value(){return i(b)},set value(e){a(b,e,!0)}})}var t=o(r,2);{let e=s(()=>[...f]);_(t,{get options(){return i(e)},label:`Color`,get value(){return i(x)},set value(e){a(x,e,!0)}})}var p=o(t,2);{let e=s(()=>[...m]);_(p,{get options(){return i(e)},label:`Shape`,get value(){return i(S)},set value(e){a(S,e,!0)}})}var d=o(p,2);g(d,{label:`Preview`,get value(){return i(C)},set value(e){a(C,e,!0)}});var h=o(d,2);g(h,{label:`Read-only`,get value(){return i(w)},set value(e){a(w,e,!0)}});var y=o(h,2);g(y,{label:`Disabled`,get value(){return i(T)},set value(e){a(T,e,!0)}}),l(e,c)},code:e=>{{let l=s(()=>({variant:i(b),color:i(x),shape:i(S),preview:i(C),readonly:i(w),disabled:i(T),"aria-label":`Update`,placeholder:`What happened this week?`}));p(e,{component:`MarkdownEditor`,bindables:{value:``},defaults:{variant:`outlined`,color:`primary`,shape:`xs`,preview:!0,readonly:!1,disabled:!1},get values(){return i(l)}})}},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}})}export{y as component};