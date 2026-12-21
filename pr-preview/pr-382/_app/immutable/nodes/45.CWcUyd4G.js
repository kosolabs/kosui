import{$ as e,B as t,Dt as n,Et as r,F as i,R as a,U as o,_t as s,bt as c,dt as l,et as u,ht as d,it as f,mt as p,nt as m,tt as h,xt as g}from"../chunks/DaaopOMg.js";import{n as _}from"../chunks/Dtu5FW1l.js";import{n as v}from"../chunks/CF3dXhtk.js";import{t as y}from"../chunks/BrGI5ZQg.js";import{n as b,t as x}from"../chunks/C-mCa1BL.js";import{t as S}from"../chunks/C-RYQuh1.js";import{t as C}from"../chunks/CfNiNJYR.js";import{t as w}from"../chunks/x8r0TJ0T.js";var T=t(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),E=t(`<!> <!>`,1);function D(t,D){g(D,!0);let O={short:3e3,default:void 0,forever:1/0},k={short:`3000`,default:void 0,forever:`Infinity`},A=v(),j=d(!0),M=d(`default`),N=d(`Not shown yet`);async function P(){let e=await A.show({message:`Message archived`,action:f(j)?`Undo`:void 0,duration:O[f(M)]});p(N,e?`Undone`:`Dismissed`,!0)}let F=s(()=>[`message: "Message archived"`,f(j)&&`action: "Undo"`,k[f(M)]&&`duration: ${k[f(M)]}`].filter(Boolean)),I=s(()=>`<script lang="ts">
  import { Button, getToasts } from "kosui";

  const toasts = getToasts();

  async function archive() {
    const acted = await toasts.show({
${f(F).map(e=>`      ${e},`).join(`
`)}
    });
  }
<\/script>

<Button onclick={archive}>Archive</Button>`);x(t,{get docs(){return w},playground:t=>{b(t,{component:t=>{var s=T(),c=e(s);_(c,{variant:`filled`,onclick:P,children:(e,t)=>{r();var n=o(`Archive`);a(e,n)},$$slots:{default:!0}});var u=m(c,2),d=h(u,!0);n(s),l(()=>i(d,f(N))),a(t,s)},controls:e=>{var t=E(),n=u(t);S(n,{label:`Action`,get value(){return f(j)},set value(e){p(j,e,!0)}});var r=m(n,2);{let e=s(()=>Object.keys(O));C(r,{get options(){return f(e)},label:`Duration`,get value(){return f(M)},set value(e){p(M,e,!0)}})}a(e,t)},code:e=>{y(e,{get code(){return f(I)}})},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}}),c()}export{D as component};