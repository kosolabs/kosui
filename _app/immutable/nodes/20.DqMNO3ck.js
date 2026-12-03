import{Q as e,St as t,U as n,V as r,dt as i,ft as a,lt as o,mt as s,ot as c,st as l}from"../chunks/DE1w6tlj.js";import{t as u}from"../chunks/BmRuMube.js";import{t as d}from"../chunks/BLjVdt-O.js";import{t as f}from"../chunks/9Mo-OWsO.js";import{n as p,t as m}from"../chunks/D6MO36zC.js";import{t as h}from"../chunks/BeOFyMpp.js";import{t as g}from"../chunks/B4MfJ8Lw.js";var _=n(`<div class="grid w-full gap-6 md:grid-cols-2"><!> <!></div>`),v=n(`<!> <!>`,1);function y(n){let y=a(`# Weekly update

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

![An example avatar](/avatar-example.svg)`),b=a(!0),x=a(!1);m(n,{get docs(){return g},playground:n=>{p(n,{component:n=>{var a=_(),s=c(a);d(s,{"aria-label":`Markdown`,rows:20,class:`font-mono text-xs`,get value(){return e(y)},set value(e){i(y,e,!0)}});var l=o(s,2);u(l,{get value(){return e(y)},get gfm(){return e(b)},get breaks(){return e(x)}}),t(a),r(n,a)},controls:t=>{var n=v(),a=l(n);h(a,{label:`gfm`,get value(){return e(b)},set value(e){i(b,e,!0)}});var s=o(a,2);h(s,{label:`breaks`,get value(){return e(x)},set value(e){i(x,e,!0)}}),r(t,n)},code:t=>{{let n=s(()=>({gfm:e(b),breaks:e(x)}));f(t,{component:`Markdown`,defaults:{gfm:!0,breaks:!1},get values(){return e(n)},expressions:{value:`comment.body`}})}},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}})}export{y as component};