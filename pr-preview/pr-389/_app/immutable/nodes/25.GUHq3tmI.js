import{$ as e,B as t,Dt as n,R as r,_t as i,et as a,ht as o,it as s,mt as c,nt as l}from"../chunks/DLTnKaJ4.js";import{t as u}from"../chunks/zneGjR6m.js";import{t as d}from"../chunks/D7sq1xkA.js";import{t as f}from"../chunks/BGWojrMs.js";import{n as p,t as m}from"../chunks/DvFB7PPk.js";import{t as h}from"../chunks/NKSlDQVe.js";import{t as g}from"../chunks/MoH2FQuf.js";var _=t(`<div class="grid w-full gap-6 md:grid-cols-2"><!> <!></div>`),v=t(`<!> <!>`,1);function y(t){let y=o(`# Weekly update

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

![An example avatar](/avatar-example.svg)`),b=o(!0),x=o(!1);m(t,{get docs(){return g},playground:t=>{p(t,{component:t=>{var i=_(),a=e(i);d(a,{"aria-label":`Markdown`,rows:20,class:`font-mono text-xs`,get value(){return s(y)},set value(e){c(y,e,!0)}});var o=l(a,2);u(o,{get value(){return s(y)},get gfm(){return s(b)},get breaks(){return s(x)}}),n(i),r(t,i)},controls:e=>{var t=v(),n=a(t);h(n,{label:`gfm`,get value(){return s(b)},set value(e){c(b,e,!0)}});var i=l(n,2);h(i,{label:`breaks`,get value(){return s(x)},set value(e){c(x,e,!0)}}),r(e,t)},code:e=>{{let t=i(()=>({gfm:s(b),breaks:s(x)}));f(e,{component:`Markdown`,defaults:{gfm:!0,breaks:!1},get values(){return s(t)},expressions:{value:`comment.body`}})}},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}})}export{y as component};