import{Et as e,I as u,Q as p,R as r,Z as i,et as a,ft as o,gt as s,nt as c,pt as l}from"../chunks/5qOUCoW0.js";import{t}from"../chunks/ZJUhpwdn.js";import{t as d}from"../chunks/BCQ-vACG.js";import{t as f}from"../chunks/Caw2Bupi.js";import{n,t as m}from"../chunks/BIwnDQsn.js";import{t as h}from"../chunks/CkNNW_Gy.js";import{t as g}from"../chunks/3SaeKDCc.js";var _=r(`<div class="grid w-full gap-6 md:grid-cols-2"><!> <!></div>`),v=r(`<!> <!>`,1);function y(r){let y=l(`# Weekly update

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

![An example avatar](/avatar-example.svg)`),b=l(!0),x=l(!1);m(r,{get docs(){return g},playground:r=>{n(r,{component:p=>{var r=_(),s=i(r);d(s,{"aria-label":`Markdown`,rows:20,class:`font-mono text-xs`,get value(){return c(y)},set value(e){o(y,e,!0)}});var l=a(s,2);t(l,{get value(){return c(y)},get gfm(){return c(b)},get breaks(){return c(x)}}),e(r),u(p,r)},controls:e=>{var r=v(),i=p(r);h(i,{label:`gfm`,get value(){return c(b)},set value(e){o(b,e,!0)}});var s=a(i,2);h(s,{label:`breaks`,get value(){return c(x)},set value(e){o(x,e,!0)}}),u(e,r)},code:e=>{{let u=s(()=>({gfm:c(b),breaks:c(x)}));f(e,{component:`Markdown`,defaults:{gfm:!0,breaks:!1},get values(){return c(u)},expressions:{value:`comment.body`}})}},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}})}export{y as component};