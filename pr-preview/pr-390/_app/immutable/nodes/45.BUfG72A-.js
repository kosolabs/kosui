import{$ as e,Dt as y,Et as _,H as r,L as i,P,Q as o,_t as s,bt as c,et as l,mt as u,pt as d,rt as f,tt as p,ut as m,xt as h,z as g}from"../chunks/Cbzvd-rd.js";import{n}from"../chunks/B8bGonwP.js";import{n as v}from"../chunks/Caix-zxm.js";import{t}from"../chunks/DuyZiiQ9.js";import{n as b,t as x}from"../chunks/DQ3S1bs_.js";import{t as S}from"../chunks/DNc3GYY2.js";import{t as C}from"../chunks/CF759hEC.js";import{t as w}from"../chunks/DngCvYcY.js";var T=g(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),E=g(`<!> <!>`,1);function D(g,D){h(D,!0);let O={short:3e3,default:void 0,forever:1/0},k={short:`3000`,default:void 0,forever:`Infinity`},A=v(),j=u(!0),M=u(`default`),N=u(`Not shown yet`);async function a(){let e=await A.show({message:`Message archived`,action:f(j)?`Undo`:void 0,duration:O[f(M)]});d(N,e?`Undone`:`Dismissed`,!0)}let F=s(()=>[`message: "Message archived"`,f(j)&&`action: "Undo"`,k[f(M)]&&`duration: ${k[f(M)]}`].filter(Boolean)),I=s(()=>`<script lang="ts">
  import { Button, getToasts } from "kosui";

  const toasts = getToasts();

  async function archive() {
    const acted = await toasts.show({
${f(F).map(e=>`      ${e},`).join(`
`)}
    });
  }
<\/script>

<Button onclick={archive}>Archive</Button>`);x(g,{get docs(){return w},playground:c=>{b(c,{component:e=>{var s=T(),c=o(s);n(c,{variant:`filled`,onclick:a,children:(e,y)=>{_();var P=r(`Archive`);i(e,P)},$$slots:{default:!0}});var u=p(c,2),d=l(u,!0);y(s),m(()=>P(d,f(N))),i(e,s)},controls:y=>{var _=E(),r=e(_);S(r,{label:`Action`,get value(){return f(j)},set value(e){d(j,e,!0)}});var P=p(r,2);{let e=s(()=>Object.keys(O));C(P,{get options(){return f(e)},label:`Duration`,get value(){return f(M)},set value(e){d(M,e,!0)}})}i(y,_)},code:e=>{t(e,{get code(){return f(I)}})},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}}),c()}export{D as component};