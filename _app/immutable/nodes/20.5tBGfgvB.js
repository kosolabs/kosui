import{B as e,H as t,Z as n,at as r,ct as i,dt as a,ot as o,pt as s,ut as c,xt as l}from"../chunks/CLlS_O9K.js";import{t as u}from"../chunks/D8OTIuCN.js";import{t as d}from"../chunks/ev_4WUQg.js";import{t as f}from"../chunks/O0jgAR7_.js";import{n as p,t as m}from"../chunks/CEnuPK4v.js";import{t as h}from"../chunks/WMAqyZg5.js";import{t as g}from"../chunks/DYd8xEsl.js";var _=t(`<div class="grid w-full gap-6 md:grid-cols-2"><!> <!></div>`),v=t(`<!> <!>`,1);function y(t){let y=a(`# Weekly update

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

![An example avatar](/avatar-example.svg)`),b=a(!0),x=a(!1);m(t,{get docs(){return g},playground:t=>{p(t,{component:t=>{var a=_(),o=r(a);d(o,{"aria-label":`Markdown`,rows:20,class:`font-mono text-xs`,get value(){return n(y)},set value(e){c(y,e,!0)}});var s=i(o,2);u(s,{get value(){return n(y)},get gfm(){return n(b)},get breaks(){return n(x)}}),l(a),e(t,a)},controls:t=>{var r=v(),a=o(r);h(a,{label:`gfm`,get value(){return n(b)},set value(e){c(b,e,!0)}});var s=i(a,2);h(s,{label:`breaks`,get value(){return n(x)},set value(e){c(x,e,!0)}}),e(t,r)},code:e=>{{let t=s(()=>({gfm:n(b),breaks:n(x)}));f(e,{component:`Markdown`,defaults:{gfm:!0,breaks:!1},get values(){return n(t)},expressions:{value:`comment.body`}})}},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}})}export{y as component};