import{B as e,H as t,St as n,Z as r,dt as i,ft as a,lt as o,mt as s,ot as c,st as l}from"../chunks/D64341MQ.js";import{t as u}from"../chunks/CZBaCoS3.js";import{t as d}from"../chunks/mw8pqVX3.js";import{t as f}from"../chunks/em1_pbfE.js";import{n as p,t as m}from"../chunks/BLL0CnQT.js";import{t as h}from"../chunks/zPVq88YE.js";import{t as g}from"../chunks/BNM1A6Vs.js";var _=t(`<div class="grid w-full gap-6 md:grid-cols-2"><!> <!></div>`),v=t(`<!> <!>`,1);function y(t){let y=a(`# Weekly update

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

![An example avatar](/avatar-example.svg)`),b=a(!0),x=a(!1);m(t,{get docs(){return g},playground:t=>{p(t,{component:t=>{var a=_(),s=c(a);d(s,{"aria-label":`Markdown`,rows:20,class:`font-mono text-xs`,get value(){return r(y)},set value(e){i(y,e,!0)}});var l=o(s,2);u(l,{get value(){return r(y)},get gfm(){return r(b)},get breaks(){return r(x)}}),n(a),e(t,a)},controls:t=>{var n=v(),a=l(n);h(a,{label:`gfm`,get value(){return r(b)},set value(e){i(b,e,!0)}});var s=o(a,2);h(s,{label:`breaks`,get value(){return r(x)},set value(e){i(x,e,!0)}}),e(t,n)},code:e=>{{let t=s(()=>({gfm:r(b),breaks:r(x)}));f(e,{component:`Markdown`,defaults:{gfm:!0,breaks:!1},get values(){return r(t)},expressions:{value:`comment.body`}})}},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}})}export{y as component};