import{F as e,K as t,Q as n,St as r,U as i,V as a,bt as o,ct as s,dt as c,ft as l,lt as u,mt as d,ot as f,rt as p,st as m,xt as h,yt as g}from"../chunks/DE1w6tlj.js";import{n as _}from"../chunks/CRQpPrUW.js";import{n as v}from"../chunks/DesR8fjG.js";import{t as y}from"../chunks/C3O4tboq.js";import{n as b,t as x}from"../chunks/DlzeV-uh.js";import{t as S}from"../chunks/17dCwh4P.js";import{t as C}from"../chunks/BsV3u7Xi.js";import{t as w}from"../chunks/xR1vXdLJ.js";var T=i(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),E=i(`<!> <!>`,1);function D(i,D){o(D,!0);let O={short:3e3,default:void 0,forever:1/0},k={short:`3000`,default:void 0,forever:`Infinity`},A=v(),j=l(!0),M=l(`default`),N=l(`Not shown yet`);async function P(){let e=await A.show({message:`Message archived`,action:n(j)?`Undo`:void 0,duration:O[n(M)]});c(N,e?`Undone`:`Dismissed`,!0)}let F=d(()=>[`message: "Message archived"`,n(j)&&`action: "Undo"`,k[n(M)]&&`duration: ${k[n(M)]}`].filter(Boolean)),I=d(()=>`<script lang="ts">
  import { Button, getToasts } from "kosui";

  const toasts = getToasts();

  async function archive() {
    const acted = await toasts.show({
${n(F).map(e=>`      ${e},`).join(`
`)}
    });
  }
<\/script>

<Button onclick={archive}>Archive</Button>`);x(i,{get docs(){return w},playground:i=>{b(i,{component:i=>{var o=T(),c=f(o);_(c,{variant:`filled`,onclick:P,children:(e,n)=>{h();var r=t(`Archive`);a(e,r)},$$slots:{default:!0}});var l=u(c,2),d=s(l,!0);r(o),p(()=>e(d,n(N))),a(i,o)},controls:e=>{var t=E(),r=m(t);S(r,{label:`Action`,get value(){return n(j)},set value(e){c(j,e,!0)}});var i=u(r,2);{let e=d(()=>Object.keys(O));C(i,{get options(){return n(e)},label:`Duration`,get value(){return n(M)},set value(e){c(M,e,!0)}})}a(e,t)},code:e=>{y(e,{get code(){return n(I)}})},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}}),g()}export{D as component};