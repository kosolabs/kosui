import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,J as i,P as a,W as o,Z as s,at as c,bt as l,ct as u,dt as d,ft as f,g as p,n as m,nt as h,ot as g,p as _,pt as v,r as y,st as b,ut as x,vt as ee,xt as S,yt as te}from"./CLlS_O9K.js";import{n as C,t as w}from"./BIzRhQvY.js";import{n as T}from"./D8OTIuCN.js";import{n as E}from"./C5FeLgoE.js";import{n as D,t as O}from"./Cjhw6iU-.js";var k={name:`monitor`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`}]]};k.node;var A=new Set([`$$slots`,`$$events`,`$$legacy`]);function j(e,t){let n=m(t,A);T(e,y(()=>n,{get icon(){return k}}))}var M={name:`text-align-center`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M17 12H7`}],[`path`,{d:`M19 19H5`}]],aliases:[`align-center`]};M.node;var N=new Set([`$$slots`,`$$events`,`$$legacy`]);function P(e,t){let n=m(t,N);T(e,y(()=>n,{get icon(){return M}}))}var F={name:`text-align-end`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M21 12H9`}],[`path`,{d:`M21 19H7`}]],aliases:[`align-right`]};F.node;var I=new Set([`$$slots`,`$$events`,`$$legacy`]);function L(e,t){let n=m(t,I);T(e,y(()=>n,{get icon(){return F}}))}var R={name:`text-align-start`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M15 12H3`}],[`path`,{d:`M17 19H3`}]],aliases:[`text`,`align-left`]};R.node;var z=new Set([`$$slots`,`$$events`,`$$legacy`]);function B(e,t){let n=m(t,z);T(e,y(()=>n,{get icon(){return R}}))}var V=r(`<!> <!> <!>`,1),H=r(`<div class="flex flex-col items-center gap-3"><!> <p class="w-64 text-sm">Kosui's components speak one design language.</p></div>`);function U(e){let n=d(`left`);var r=H(),i=c(r);w(i,{"aria-label":`Text alignment`,color:`plain`,shape:`sm`,get value(){return s(n)},set value(e){x(n,e,!0)},children:(e,n)=>{var r=V(),i=g(r);C(i,{value:`left`,"aria-label":`Align left`,title:`Align left`,children:(e,t)=>{B(e,{size:16})},$$slots:{default:!0}});var a=u(i,2);C(a,{value:`center`,"aria-label":`Center`,title:`Center`,children:(e,t)=>{P(e,{size:16})},$$slots:{default:!0}});var o=u(a,2);C(o,{value:`right`,"aria-label":`Align right`,title:`Align right`,children:(e,t)=>{L(e,{size:16})},$$slots:{default:!0}}),t(e,r)},$$slots:{default:!0}});var a=u(i,2);let o;S(r),h(()=>o=p(a,``,o,{"text-align":s(n)})),t(e,r)}var W=r(`<!> <!> <!>`,1),G=r(`<!> <!> <!> <!>`,1),K=r(`<div class="flex w-full max-w-md flex-col items-start gap-4"><!> <!></div>`);function q(e){let r=d(`medium`),i=d(`week`);var a=K(),o=c(a);w(o,{"aria-label":`Priority`,class:`inline-grid auto-cols-fr grid-flow-col`,get value(){return s(r)},set value(e){x(r,e,!0)},children:(e,r)=>{var i=W(),a=g(i);C(a,{value:`low`,children:(e,r)=>{l();var i=n(`Low`);t(e,i)},$$slots:{default:!0}});var o=u(a,2);C(o,{value:`medium`,children:(e,r)=>{l();var i=n(`Medium`);t(e,i)},$$slots:{default:!0}});var s=u(o,2);C(s,{value:`high`,children:(e,r)=>{l();var i=n(`High`);t(e,i)},$$slots:{default:!0}}),t(e,i)},$$slots:{default:!0}});var f=u(o,2);w(f,{"aria-label":`Period`,class:`grid w-full auto-cols-fr grid-flow-col`,get value(){return s(i)},set value(e){x(i,e,!0)},children:(e,r)=>{var i=G(),a=g(i);C(a,{value:`day`,children:(e,r)=>{l();var i=n(`Day`);t(e,i)},$$slots:{default:!0}});var o=u(a,2);C(o,{value:`week`,children:(e,r)=>{l();var i=n(`Week`);t(e,i)},$$slots:{default:!0}});var s=u(o,2);C(s,{value:`month`,children:(e,r)=>{l();var i=n(`Month`);t(e,i)},$$slots:{default:!0}});var c=u(s,2);C(c,{value:`year`,children:(e,r)=>{l();var i=n(`Year`);t(e,i)},$$slots:{default:!0}}),t(e,i)},$$slots:{default:!0}}),S(a),t(e,a)}var J=r(`<!> <!>`,1),Y=r(`<form class="flex w-full max-w-sm flex-col items-start gap-3"><span class="text-sm font-medium">Billing</span> <!> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function X(e,r){let f=o();te(r,!0);let p=d(void 0);var m=Y(),v=c(m),y=u(v,2);w(y,{name:`billing`,value:`monthly`,get"aria-labelledby"(){return`${f}-billing`},children:(e,r)=>{var i=J(),a=g(i);C(a,{value:`monthly`,children:(e,r)=>{l();var i=n(`Monthly`);t(e,i)},$$slots:{default:!0}});var o=u(a,2);C(o,{value:`yearly`,children:(e,r)=>{l();var i=n(`Yearly`);t(e,i)},$$slots:{default:!0}}),t(e,i)},$$slots:{default:!0}});var T=u(y,2);E(T,{type:`submit`,variant:`filled`,children:(e,r)=>{l();var i=n(`Continue`);t(e,i)},$$slots:{default:!0}});var D=u(T,2),O=b(D,!0);S(m),h(()=>{_(v,`id`,`${f}-billing`),a(O,s(p)?`Submitted billing=${s(p)}`:`Not submitted yet`)}),i(`submit`,m,e=>{e.preventDefault(),x(p,new FormData(e.currentTarget).get(`billing`)?.toString(),!0)}),t(e,m),ee()}var Z=r(`<!> Light`,1),ne=r(`<!> Dark`,1),re=r(`<!> System`,1),ie=r(`<!> <!> <!>`,1),ae=r(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm"> </p></div>`);function oe(e){let n=d(`system`),r=d(0),i=v(()=>`Theme: ${s(n)} (${s(r)} ${s(r)===1?`change`:`changes`})`);var o=ae(),p=c(o);w(p,{onChange:()=>f(r),"aria-label":`Theme`,color:`secondary`,get value(){return s(n)},set value(e){x(n,e,!0)},children:(e,n)=>{var r=ie(),i=g(r);C(i,{value:`light`,children:(e,n)=>{var r=Z(),i=g(r);O(i,{size:16}),l(),t(e,r)},$$slots:{default:!0}});var a=u(i,2);C(a,{value:`dark`,children:(e,n)=>{var r=ne(),i=g(r);D(i,{size:16}),l(),t(e,r)},$$slots:{default:!0}});var o=u(a,2);C(o,{value:`system`,children:(e,n)=>{var r=re();j(g(r),{size:16}),l(),t(e,r)},$$slots:{default:!0}}),t(e,r)},$$slots:{default:!0}});var m=u(p,2),_=b(m,!0);S(o),h(()=>a(_,s(i))),t(e,o)}var se=`<script lang="ts">
  import { ToggleButton, ToggleGroup } from "#lib/index.js";
  import { AlignCenter, AlignLeft, AlignRight } from "@lucide/svelte";

  let alignment = $state("left");
<\/script>

<div class="flex flex-col items-center gap-3">
  <ToggleGroup
    bind:value={alignment}
    aria-label="Text alignment"
    color="plain"
    shape="sm"
  >
    <ToggleButton value="left" aria-label="Align left" title="Align left">
      <AlignLeft size={16} />
    </ToggleButton>
    <ToggleButton value="center" aria-label="Center" title="Center">
      <AlignCenter size={16} />
    </ToggleButton>
    <ToggleButton value="right" aria-label="Align right" title="Align right">
      <AlignRight size={16} />
    </ToggleButton>
  </ToggleGroup>
  <p class="w-64 text-sm" style:text-align={alignment}>
    Kosui's components speak one design language.
  </p>
</div>
`,Q=`<script lang="ts">
  import { ToggleButton, ToggleGroup } from "#lib/index.js";

  let priority = $state("medium");
  let period = $state("week");
<\/script>

<div class="flex w-full max-w-md flex-col items-start gap-4">
  <ToggleGroup
    bind:value={priority}
    aria-label="Priority"
    class="inline-grid auto-cols-fr grid-flow-col"
  >
    <ToggleButton value="low">Low</ToggleButton>
    <ToggleButton value="medium">Medium</ToggleButton>
    <ToggleButton value="high">High</ToggleButton>
  </ToggleGroup>

  <ToggleGroup
    bind:value={period}
    aria-label="Period"
    class="grid w-full auto-cols-fr grid-flow-col"
  >
    <ToggleButton value="day">Day</ToggleButton>
    <ToggleButton value="week">Week</ToggleButton>
    <ToggleButton value="month">Month</ToggleButton>
    <ToggleButton value="year">Year</ToggleButton>
  </ToggleGroup>
</div>
`,ce=`<script lang="ts">
  import { Button, ToggleButton, ToggleGroup } from "#lib/index.js";

  const id = $props.id();
  let submitted: string | undefined = $state();
<\/script>

<form
  class="flex w-full max-w-sm flex-col items-start gap-3"
  onsubmit={(event) => {
    event.preventDefault();
    submitted = new FormData(event.currentTarget).get("billing")?.toString();
  }}
>
  <span id="{id}-billing" class="text-sm font-medium">Billing</span>
  <ToggleGroup name="billing" value="monthly" aria-labelledby="{id}-billing">
    <ToggleButton value="monthly">Monthly</ToggleButton>
    <ToggleButton value="yearly">Yearly</ToggleButton>
  </ToggleGroup>
  <Button type="submit" variant="filled">Continue</Button>
  <p class="text-sm" aria-live="polite">
    {submitted ? \`Submitted billing=\${submitted}\` : "Not submitted yet"}
  </p>
</form>
`,le=`<script lang="ts">
  import { ToggleButton, ToggleGroup } from "#lib/index.js";
  import { Monitor, Moon, Sun } from "@lucide/svelte";

  let theme = $state("system");
  let changes = $state(0);
  let summary = $derived(
    \`Theme: \${theme} (\${changes} \${changes === 1 ? "change" : "changes"})\`,
  );
<\/script>

<div class="flex flex-col items-center gap-3">
  <ToggleGroup
    bind:value={theme}
    onChange={() => changes++}
    aria-label="Theme"
    color="secondary"
  >
    <ToggleButton value="light"><Sun size={16} /> Light</ToggleButton>
    <ToggleButton value="dark"><Moon size={16} /> Dark</ToggleButton>
    <ToggleButton value="system"><Monitor size={16} /> System</ToggleButton>
  </ToggleGroup>
  <p class="text-sm">{summary}</p>
</div>
`,ue=e({docs:()=>$}),$={intro:`Toggle groups let people pick one of a few options, like a view or a mode, from a row of connected buttons, and the choice takes effect right away. For a choice in a form, or options with longer labels or explanations, use a [Radio Group](/radio-group). To switch between sections of different content, use [Tabs](/tabs).`,examples:[{title:`Icons and labels`,description:"Buttons take any content. Name the group with `aria-label`, and use `onChange` to act on a choice as it's made.",source:le,component:oe},{title:`Icons only`,description:"Without visible text, name each button with `aria-label`; a `title` adds a hover hint.",source:se,component:U},{title:`Equal widths`,description:"Buttons are as wide as their content. To make them all as wide as the widest, give the group `inline-grid auto-cols-fr grid-flow-col`; with `grid` and a width instead, they share the width equally.",source:Q,component:q},{title:`In a form`,description:"With a `name`, the group submits its value with a form, like radio buttons.",source:ce,component:X}],accessibility:["A toggle group is a `radiogroup` of native radio buttons. Tab moves into the group once, onto the chosen button, and the arrow keys move between buttons and choose them.","Name the group with `aria-label` or `aria-labelledby`. A button is named by its content, or by its own `aria-label` when it shows only an icon.",`The chosen button fills with the group's color. In plain and inherit, it's tinted and outlined with a thicker edge in the neutral or surrounding text color.`,`Focus draws a 2-pixel outline in the group's color, above the neighboring buttons.`],api:[{name:`ToggleGroup`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen button's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a button.`},{name:`name`,type:`string`,description:`The name the value submits under in a form. Without it, the group has a generated name.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the edges, the chosen button and focus.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The row height: 28, 36, 44, 52 or 60 pixels, the same as a Button of that size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding at the group's two ends.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The group's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the group.`}],note:"Every other attribute, event handler and attachment passes through to the group's `<div>`."},{name:`ToggleButton`,rows:[{name:`value`,type:`T`,description:`The value the group takes when this button is chosen.`},{name:`children`,type:`Snippet`,description:`The button's content.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The button's radio `<input>`."},{name:`class`,type:`ClassValue`,description:"Classes for the visible button, a `<label>` around the radio. Your classes override the button's."}],note:"Every other attribute, event handler and attachment passes through to the radio `<input>`, including `disabled`, `aria-label` and `title`."}]};export{ue as n,j as r,$ as t};