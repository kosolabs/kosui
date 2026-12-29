import{$ as e,Et as t,H as n,L as r,P as i,Q as a,Tt as o,bt as s,et as c,gt as l,mt as u,pt as d,rt as f,tt as p,ut as m,yt as h,z as g}from"../chunks/ItJrAwJh.js";import{n as _}from"../chunks/axD4XGDC.js";import{n as v}from"../chunks/CudJLDIV.js";import{t as y}from"../chunks/C0hJaHKj.js";import{n as b,t as x}from"../chunks/CykccdcH.js";import{t as S}from"../chunks/DVix0nGI.js";import{t as C}from"../chunks/DGuvAQ-R.js";import{t as w}from"../chunks/BSSfIxVC.js";var T=g(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),E=g(`<!> <!>`,1);function D(g,D){s(D,!0);let O={short:3e3,default:void 0,forever:1/0},k={short:`3000`,default:void 0,forever:`Infinity`},A=v(),j=u(!0),M=u(`default`),N=u(`Not shown yet`);async function P(){let e=await A.show({message:`Message archived`,action:f(j)?`Undo`:void 0,duration:O[f(M)]});d(N,e?`Undone`:`Dismissed`,!0)}let F=l(()=>[`message: "Message archived"`,f(j)&&`action: "Undo"`,k[f(M)]&&`duration: ${k[f(M)]}`].filter(Boolean)),I=l(()=>`<script lang="ts">
  import { Button, getToasts } from "kosui";

  const toasts = getToasts();

  async function archive() {
    const acted = await toasts.show({
${f(F).map(e=>`      ${e},`).join(`
`)}
    });
  }
<\/script>

<Button onclick={archive}>Archive</Button>`);x(g,{get docs(){return w},playground:s=>{b(s,{component:e=>{var s=T(),l=a(s);_(l,{variant:`filled`,onclick:P,children:(e,t)=>{o();var i=n(`Archive`);r(e,i)},$$slots:{default:!0}});var u=p(l,2),d=c(u,!0);t(s),m(()=>i(d,f(N))),r(e,s)},controls:t=>{var n=E(),i=e(n);S(i,{label:`Action`,get value(){return f(j)},set value(e){d(j,e,!0)}});var a=p(i,2);{let e=l(()=>Object.keys(O));C(a,{get options(){return f(e)},label:`Duration`,get value(){return f(M)},set value(e){d(M,e,!0)}})}r(t,n)},code:e=>{y(e,{get code(){return f(I)}})},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}}),h()}export{D as component};