import{$ as e,B as t,Et as n,R as r,et as i,gt as a,it as o,mt as s,nt as c,pt as l}from"../chunks/CC0BzYSy.js";import{t as u}from"../chunks/D-zmofJF.js";import{t as d}from"../chunks/B9jDHjb8.js";import{t as f}from"../chunks/DmU-dARL.js";import{n as p,t as m}from"../chunks/B0-2BVka.js";import{t as h}from"../chunks/BfIXdGbv.js";import{t as g}from"../chunks/JWMFCCHi.js";var _=t(`<div class="grid w-full gap-6 md:grid-cols-2"><!> <!></div>`),v=t(`<!> <!>`,1);function y(t){let y=s(`# Weekly update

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

![An example avatar](/avatar-example.svg)`),b=s(!0),x=s(!1);m(t,{get docs(){return g},playground:t=>{p(t,{component:t=>{var i=_(),a=e(i);d(a,{"aria-label":`Markdown`,rows:20,class:`font-mono text-xs`,get value(){return o(y)},set value(e){l(y,e,!0)}});var s=c(a,2);u(s,{get value(){return o(y)},get gfm(){return o(b)},get breaks(){return o(x)}}),n(i),r(t,i)},controls:e=>{var t=v(),n=i(t);h(n,{label:`gfm`,get value(){return o(b)},set value(e){l(b,e,!0)}});var a=c(n,2);h(a,{label:`breaks`,get value(){return o(x)},set value(e){l(x,e,!0)}}),r(e,t)},code:e=>{{let t=a(()=>({gfm:o(b),breaks:o(x)}));f(e,{component:`Markdown`,defaults:{gfm:!0,breaks:!1},get values(){return o(t)},expressions:{value:`comment.body`}})}},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}})}export{y as component};