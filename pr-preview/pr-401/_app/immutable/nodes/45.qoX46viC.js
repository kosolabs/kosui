import{$ as e,Et as y,I,N,Q as i,R as a,Tt as o,V as s,Z as c,bt as l,et as u,ft as d,gt as f,lt as p,nt as m,pt as h,yt as g}from"../chunks/5qOUCoW0.js";import{n}from"../chunks/CDzUtwvK.js";import{n as v}from"../chunks/-vkIuZPy.js";import{t}from"../chunks/DPx-4Bga.js";import{n as b,t as x}from"../chunks/BIwnDQsn.js";import{t as S}from"../chunks/CkNNW_Gy.js";import{t as C}from"../chunks/BycYik0t.js";import{t as w}from"../chunks/QbXumz0d.js";var T=a(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),E=a(`<!> <!>`,1);function D(a,D){l(D,!0);let O={short:3e3,default:void 0,forever:1/0},k={short:`3000`,default:void 0,forever:`Infinity`},A=v(),j=h(!0),M=h(`default`),r=h(`Not shown yet`);async function P(){let e=await A.show({message:`Message archived`,action:m(j)?`Undo`:void 0,duration:O[m(M)]});d(r,e?`Undone`:`Dismissed`,!0)}let F=f(()=>[`message: "Message archived"`,m(j)&&`action: "Undo"`,k[m(M)]&&`duration: ${k[m(M)]}`].filter(Boolean)),_=f(()=>`<script lang="ts">
  import { Button, getToasts } from "kosui";

  const toasts = getToasts();

  async function archive() {
    const acted = await toasts.show({
${m(F).map(e=>`      ${e},`).join(`
`)}
    });
  }
<\/script>

<Button onclick={archive}>Archive</Button>`);x(a,{get docs(){return w},playground:a=>{b(a,{component:i=>{var a=T(),l=c(a);n(l,{variant:`filled`,onclick:P,children:(e,y)=>{o();var N=s(`Archive`);I(e,N)},$$slots:{default:!0}});var d=u(l,2),f=e(d,!0);y(a),p(()=>N(f,m(r))),I(i,a)},controls:e=>{var y=E(),N=i(y);S(N,{label:`Action`,get value(){return m(j)},set value(e){d(j,e,!0)}});var a=u(N,2);{let e=f(()=>Object.keys(O));C(a,{get options(){return m(e)},label:`Duration`,get value(){return m(M)},set value(e){d(M,e,!0)}})}I(e,y)},code:e=>{t(e,{get code(){return m(_)}})},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}}),g()}export{D as component};