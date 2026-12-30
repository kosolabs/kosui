import{$ as e,Dt as u,L as p,Q as r,_t as i,mt as a,pt as o,rt as s,tt as c,z as l}from"../chunks/BfAz6tnD.js";import{t}from"../chunks/BE41KDeC.js";import{t as d}from"../chunks/Cch1CiSs.js";import{t as f}from"../chunks/CL93QzO4.js";import{n,t as m}from"../chunks/CI7ReCQR.js";import{t as h}from"../chunks/CxsNy4Oj.js";import{t as g}from"../chunks/DkWzKQUU.js";var _=l(`<div class="grid w-full gap-6 md:grid-cols-2"><!> <!></div>`),v=l(`<!> <!>`,1);function y(l){let y=a(`# Weekly update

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

![An example avatar](/avatar-example.svg)`),b=a(!0),x=a(!1);m(l,{get docs(){return g},playground:a=>{n(a,{component:e=>{var i=_(),a=r(i);d(a,{"aria-label":`Markdown`,rows:20,class:`font-mono text-xs`,get value(){return s(y)},set value(e){o(y,e,!0)}});var l=c(a,2);t(l,{get value(){return s(y)},get gfm(){return s(b)},get breaks(){return s(x)}}),u(i),p(e,i)},controls:u=>{var r=v(),i=e(r);h(i,{label:`gfm`,get value(){return s(b)},set value(e){o(b,e,!0)}});var a=c(i,2);h(a,{label:`breaks`,get value(){return s(x)},set value(e){o(x,e,!0)}}),p(u,r)},code:e=>{{let u=i(()=>({gfm:s(b),breaks:s(x)}));f(e,{component:`Markdown`,defaults:{gfm:!0,breaks:!1},get values(){return s(u)},expressions:{value:`comment.body`}})}},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}})}export{y as component};