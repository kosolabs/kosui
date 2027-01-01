import{$ as e,B as y,Ct as _,Ot as r,P,R as a,St as o,U as s,dt as c,et as l,ht as u,it as d,kt as f,mt as p,nt as m,tt as h,vt as g}from"../chunks/DJf6i8BK.js";import{n}from"../chunks/_iRIJbyT.js";import{n as v}from"../chunks/BMz1inwZ.js";import{t}from"../chunks/DX8hhTNO.js";import{n as b,t as x}from"../chunks/BXkFiz9_.js";import{t as S}from"../chunks/CAH0-SVB.js";import{t as C}from"../chunks/1AIfn0CT.js";import{t as w}from"../chunks/Blho-wea.js";var T=y(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div>`),E=y(`<!> <!>`,1);function D(y,D){_(D,!0);let O={short:3e3,default:void 0,forever:1/0},k={short:`3000`,default:void 0,forever:`Infinity`},A=v(),j=u(!0),M=u(`default`),N=u(`Not shown yet`);async function i(){let e=await A.show({message:`Message archived`,action:d(j)?`Undo`:void 0,duration:O[d(M)]});p(N,e===void 0?`Timed out`:e?`Undone`:`Dismissed`,!0)}let F=g(()=>[`message: "Message archived"`,d(j)&&`action: "Undo"`,k[d(M)]&&`duration: ${k[d(M)]}`].filter(Boolean)),I=g(()=>`<script lang="ts">
  import { Button, getToasts } from "kosui";

  const toasts = getToasts();

  async function archive() {
    const acted = await toasts.show({
${d(F).map(e=>`      ${e},`).join(`
`)}
    });
  }
<\/script>

<Button onclick={archive}>Archive</Button>`);x(y,{get docs(){return w},playground:y=>{b(y,{component:y=>{var _=T(),o=e(_);n(o,{variant:`filled`,onclick:i,children:(e,y)=>{r();var _=s(`Archive`);a(e,_)},$$slots:{default:!0}});var l=m(o,2),u=h(l,!0);f(_),c(()=>P(u,d(N))),a(y,_)},controls:e=>{var y=E(),_=l(y);S(_,{label:`Action`,get value(){return d(j)},set value(e){p(j,e,!0)}});var r=m(_,2);{let e=g(()=>Object.keys(O));C(r,{get options(){return d(e)},label:`Duration`,get value(){return d(M)},set value(e){p(M,e,!0)}})}a(e,y)},code:e=>{t(e,{get code(){return d(I)}})},$$slots:{component:!0,controls:!0,code:!0}})},$$slots:{playground:!0}}),o()}export{D as component};