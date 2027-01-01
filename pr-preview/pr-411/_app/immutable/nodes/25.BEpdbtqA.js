import{$ as e,B as u,R as p,et as r,ht as i,it as a,kt as o,mt as s,nt as c,vt as l}from"../chunks/DJf6i8BK.js";import{t}from"../chunks/RPo_I9yO.js";import{t as d}from"../chunks/Cyu-4zOa.js";import{t as f}from"../chunks/DLs_O_zo.js";import{n,t as m}from"../chunks/BXkFiz9_.js";import{t as h}from"../chunks/CAH0-SVB.js";import{t as g}from"../chunks/WjOaGjDD.js";var _=u(`<div class="grid w-full gap-6 md:grid-cols-2"><!> <!></div>`),v=u(`<!> <!>`,1);function y(u){let y=i(`# Weekly update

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

![An example avatar](/avatar-example.svg)`),b=i(!0),x=i(!1);m(u,{get docs(){return g},playground:u=>{n(u,{component:u=>{var r=_(),i=e(r);d(i,{"aria-label":`Markdown`,rows:20,class:`font-mono text-xs`,get value(){return a(y)},set value(e){s(y,e,!0)}});var l=c(i,2);t(l,{get value(){return a(y)},get gfm(){return a(b)},get breaks(){return a(x)}}),o(r),p(u,r)},controls:e=>{var u=v(),i=r(u);h(i,{label:`gfm`,get value(){return a(b)},set value(e){s(b,e,!0)}});var o=c(i,2);h(o,{label:`breaks`,get value(){return a(x)},set value(e){s(x,e,!0)}}),p(e,u)},code:e=>{{let u=l(()=>({gfm:a(b),breaks:a(x)}));f(e,{component:`Markdown`,defaults:{gfm:!0,breaks:!1},get values(){return a(u)},expressions:{value:`comment.body`}})}},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}})}export{y as component};