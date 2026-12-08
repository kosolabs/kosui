import{$ as e,B as t,Et as n,F as r,R as i,Tt as a,U as o,bt as s,dt as c,et as l,gt as u,it as d,mt as f,nt as p,pt as m,tt as h,yt as g}from"../chunks/CC0BzYSy.js";import{n as _}from"../chunks/4pSatGAh.js";import{n as v}from"../chunks/Dio31Myl.js";import{t as y}from"../chunks/TiWKpguR.js";import{n as b,t as x}from"../chunks/D6zItjay.js";import{t as S}from"../chunks/BDWJ-Jfd.js";import{t as C}from"../chunks/v1gkbf3y.js";import{t as w}from"../chunks/DUNKvlHU.js";var T=t(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),E=t(`<!> <!>`,1);function D(t,D){s(D,!0);let O={short:3e3,default:void 0,forever:1/0},k={short:`3000`,default:void 0,forever:`Infinity`},A=v(),j=f(!0),M=f(`default`),N=f(`Not shown yet`);async function P(){let e=await A.show({message:`Message archived`,action:d(j)?`Undo`:void 0,duration:O[d(M)]});m(N,e?`Undone`:`Dismissed`,!0)}let F=u(()=>[`message: "Message archived"`,d(j)&&`action: "Undo"`,k[d(M)]&&`duration: ${k[d(M)]}`].filter(Boolean)),I=u(()=>`<script lang="ts">
  import { Button, getToasts } from "kosui";

  const toasts = getToasts();

  async function archive() {
    const acted = await toasts.show({
${d(F).map(e=>`      ${e},`).join(`
`)}
    });
  }
<\/script>

<Button onclick={archive}>Archive</Button>`);x(t,{get docs(){return w},playground:t=>{b(t,{component:t=>{var s=T(),l=e(s);_(l,{variant:`filled`,onclick:P,children:(e,t)=>{a();var n=o(`Archive`);i(e,n)},$$slots:{default:!0}});var u=p(l,2),f=h(u,!0);n(s),c(()=>r(f,d(N))),i(t,s)},controls:e=>{var t=E(),n=l(t);S(n,{label:`Action`,get value(){return d(j)},set value(e){m(j,e,!0)}});var r=p(n,2);{let e=u(()=>Object.keys(O));C(r,{get options(){return d(e)},label:`Duration`,get value(){return d(M)},set value(e){m(M,e,!0)}})}i(e,t)},code:e=>{y(e,{get code(){return d(I)}})},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}}),g()}export{D as component};