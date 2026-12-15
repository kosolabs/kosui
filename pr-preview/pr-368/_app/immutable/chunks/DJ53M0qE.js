import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,F as i,H as a,K as o,R as s,Tt as c,U as l,bt as u,dt as d,et as f,g as p,gt as m,ht as h,it as g,mt as _,n as v,nt as y,p as ee,pt as b,r as x,tt as S,yt as te}from"./nvnO7XxV.js";import{n as C,t as w}from"./Bb3vivzs.js";import{t as T}from"./3D_zod2d.js";import{n as E}from"./a1xfvnRv.js";import{t as D}from"./DYYBUwwH.js";import{t as O}from"./dt-eAurA.js";var k={name:`monitor`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`}]]};k.node;var A=new Set([`$$slots`,`$$events`,`$$legacy`]);function j(e,t){let n=v(t,A);T(e,x(()=>n,{get icon(){return k}}))}var M={name:`text-align-center`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M17 12H7`}],[`path`,{d:`M19 19H5`}]],aliases:[`align-center`]};M.node;var N=new Set([`$$slots`,`$$events`,`$$legacy`]);function P(e,t){let n=v(t,N);T(e,x(()=>n,{get icon(){return M}}))}var F={name:`text-align-end`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M21 12H9`}],[`path`,{d:`M21 19H7`}]],aliases:[`align-right`]};F.node;var I=new Set([`$$slots`,`$$events`,`$$legacy`]);function L(e,t){let n=v(t,I);T(e,x(()=>n,{get icon(){return F}}))}var R={name:`text-align-start`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M15 12H3`}],[`path`,{d:`M17 19H3`}]],aliases:[`text`,`align-left`]};R.node;var z=new Set([`$$slots`,`$$events`,`$$legacy`]);function B(e,t){let n=v(t,z);T(e,x(()=>n,{get icon(){return R}}))}var V=n(`<!> <!> <!>`,1),H=n(`<div class="flex flex-col items-center gap-3"><!> <p class="w-64 text-sm">Kosui's components speak one design language.</p></div>`);function U(e){let n=_(`left`);var i=H(),a=t(i);C(a,{"aria-label":`Text alignment`,shape:`sm`,get value(){return g(n)},set value(e){b(n,e,!0)},children:(e,t)=>{var n=V(),r=f(n);w(r,{value:`left`,"aria-label":`Align left`,title:`Align left`,children:(e,t)=>{B(e,{size:20})},$$slots:{default:!0}});var i=y(r,2);w(i,{value:`center`,"aria-label":`Center`,title:`Center`,children:(e,t)=>{P(e,{size:20})},$$slots:{default:!0}});var a=y(i,2);w(a,{value:`right`,"aria-label":`Align right`,title:`Align right`,children:(e,t)=>{L(e,{size:20})},$$slots:{default:!0}}),s(e,n)},$$slots:{default:!0}});var o=y(a,2);let c;r(i),d(()=>c=p(o,``,c,{"text-align":g(n)})),s(e,i)}var W=n(`<!> <!> <!>`,1),G=n(`<!> <!> <!> <!>`,1),K=n(`<div class="flex w-full max-w-md flex-col items-start gap-4"><!> <!></div>`);function q(e){let n=_(`medium`),i=_(`week`);var a=K(),o=t(a);C(o,{"aria-label":`Priority`,class:`inline-grid auto-cols-fr grid-flow-col`,get value(){return g(n)},set value(e){b(n,e,!0)},children:(e,t)=>{var n=W(),r=f(n);w(r,{value:`low`,children:(e,t)=>{c();var n=l(`Low`);s(e,n)},$$slots:{default:!0}});var i=y(r,2);w(i,{value:`medium`,children:(e,t)=>{c();var n=l(`Medium`);s(e,n)},$$slots:{default:!0}});var a=y(i,2);w(a,{value:`high`,children:(e,t)=>{c();var n=l(`High`);s(e,n)},$$slots:{default:!0}}),s(e,n)},$$slots:{default:!0}});var u=y(o,2);C(u,{"aria-label":`Period`,class:`grid w-full auto-cols-fr grid-flow-col`,get value(){return g(i)},set value(e){b(i,e,!0)},children:(e,t)=>{var n=G(),r=f(n);w(r,{value:`day`,children:(e,t)=>{c();var n=l(`Day`);s(e,n)},$$slots:{default:!0}});var i=y(r,2);w(i,{value:`week`,children:(e,t)=>{c();var n=l(`Week`);s(e,n)},$$slots:{default:!0}});var a=y(i,2);w(a,{value:`month`,children:(e,t)=>{c();var n=l(`Month`);s(e,n)},$$slots:{default:!0}});var o=y(a,2);w(o,{value:`year`,children:(e,t)=>{c();var n=l(`Year`);s(e,n)},$$slots:{default:!0}}),s(e,n)},$$slots:{default:!0}}),r(a),s(e,a)}var J=n(`<!> <!>`,1),Y=n(`<form class="flex w-full max-w-sm flex-col items-start gap-3"><span class="text-sm font-medium">Billing</span> <!> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function X(e,n){let p=a();u(n,!0);let m=_(void 0);var h=Y(),v=t(h),x=y(v,2);C(x,{name:`billing`,value:`monthly`,get"aria-labelledby"(){return`${p}-billing`},children:(e,t)=>{var n=J(),r=f(n);w(r,{value:`monthly`,children:(e,t)=>{c();var n=l(`Monthly`);s(e,n)},$$slots:{default:!0}});var i=y(r,2);w(i,{value:`yearly`,children:(e,t)=>{c();var n=l(`Yearly`);s(e,n)},$$slots:{default:!0}}),s(e,n)},$$slots:{default:!0}});var T=y(x,2);E(T,{type:`submit`,variant:`filled`,children:(e,t)=>{c();var n=l(`Continue`);s(e,n)},$$slots:{default:!0}});var D=y(T,2),O=S(D,!0);r(h),d(()=>{ee(v,`id`,`${p}-billing`),i(O,g(m)?`Submitted billing=${g(m)}`:`Not submitted yet`)}),o(`submit`,h,e=>{e.preventDefault(),b(m,new FormData(e.currentTarget).get(`billing`)?.toString(),!0)}),s(e,h),te()}var Z=n(`<!> Light`,1),ne=n(`<!> Dark`,1),re=n(`<!> System`,1),ie=n(`<!> <!> <!>`,1),ae=n(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm"> </p></div>`);function oe(e){let n=_(`system`),a=_(0),o=m(()=>`Theme: ${g(n)} (${g(a)} ${g(a)===1?`change`:`changes`})`);var l=ae(),u=t(l);C(u,{onChange:()=>h(a),"aria-label":`Theme`,get value(){return g(n)},set value(e){b(n,e,!0)},children:(e,t)=>{var n=ie(),r=f(n);w(r,{value:`light`,children:(e,t)=>{var n=Z(),r=f(n);O(r,{size:20}),c(),s(e,n)},$$slots:{default:!0}});var i=y(r,2);w(i,{value:`dark`,children:(e,t)=>{var n=ne(),r=f(n);D(r,{size:20}),c(),s(e,n)},$$slots:{default:!0}});var a=y(i,2);w(a,{value:`system`,children:(e,t)=>{var n=re();j(f(n),{size:20}),c(),s(e,n)},$$slots:{default:!0}}),s(e,n)},$$slots:{default:!0}});var p=y(u,2),v=S(p,!0);r(l),d(()=>i(v,g(o))),s(e,l)}var se=`<script lang="ts">
  import { ToggleButton, ButtonGroup } from "#lib/index.js";
  import { AlignCenter, AlignLeft, AlignRight } from "@lucide/svelte";

  let alignment = $state("left");
<\/script>

<div class="flex flex-col items-center gap-3">
  <ButtonGroup bind:value={alignment} aria-label="Text alignment" shape="sm">
    <ToggleButton value="left" aria-label="Align left" title="Align left">
      <AlignLeft size={20} />
    </ToggleButton>
    <ToggleButton value="center" aria-label="Center" title="Center">
      <AlignCenter size={20} />
    </ToggleButton>
    <ToggleButton value="right" aria-label="Align right" title="Align right">
      <AlignRight size={20} />
    </ToggleButton>
  </ButtonGroup>
  <p class="w-64 text-sm" style:text-align={alignment}>
    Kosui's components speak one design language.
  </p>
</div>
`,Q=`<script lang="ts">
  import { ToggleButton, ButtonGroup } from "#lib/index.js";

  let priority = $state("medium");
  let period = $state("week");
<\/script>

<div class="flex w-full max-w-md flex-col items-start gap-4">
  <ButtonGroup
    bind:value={priority}
    aria-label="Priority"
    class="inline-grid auto-cols-fr grid-flow-col"
  >
    <ToggleButton value="low">Low</ToggleButton>
    <ToggleButton value="medium">Medium</ToggleButton>
    <ToggleButton value="high">High</ToggleButton>
  </ButtonGroup>

  <ButtonGroup
    bind:value={period}
    aria-label="Period"
    class="grid w-full auto-cols-fr grid-flow-col"
  >
    <ToggleButton value="day">Day</ToggleButton>
    <ToggleButton value="week">Week</ToggleButton>
    <ToggleButton value="month">Month</ToggleButton>
    <ToggleButton value="year">Year</ToggleButton>
  </ButtonGroup>
</div>
`,ce=`<script lang="ts">
  import { Button, ToggleButton, ButtonGroup } from "#lib/index.js";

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
  <ButtonGroup name="billing" value="monthly" aria-labelledby="{id}-billing">
    <ToggleButton value="monthly">Monthly</ToggleButton>
    <ToggleButton value="yearly">Yearly</ToggleButton>
  </ButtonGroup>
  <Button type="submit" variant="filled">Continue</Button>
  <p class="text-sm" aria-live="polite">
    {submitted ? \`Submitted billing=\${submitted}\` : "Not submitted yet"}
  </p>
</form>
`,le=`<script lang="ts">
  import { ToggleButton, ButtonGroup } from "#lib/index.js";
  import { Monitor, Moon, Sun } from "@lucide/svelte";

  let theme = $state("system");
  let changes = $state(0);
  let summary = $derived(
    \`Theme: \${theme} (\${changes} \${changes === 1 ? "change" : "changes"})\`,
  );
<\/script>

<div class="flex flex-col items-center gap-3">
  <ButtonGroup bind:value={theme} onChange={() => changes++} aria-label="Theme">
    <ToggleButton value="light"><Sun size={20} /> Light</ToggleButton>
    <ToggleButton value="dark"><Moon size={20} /> Dark</ToggleButton>
    <ToggleButton value="system"><Monitor size={20} /> System</ToggleButton>
  </ButtonGroup>
  <p class="text-sm">{summary}</p>
</div>
`,ue=e({docs:()=>$}),$={intro:`Button groups let people pick one of two to five options, like a view or a mode, from a row of connected toggle buttons, and the choice takes effect right away. They follow Material 3's connected button group, which replaces its segmented button. For more options, use a [Select](/select). For a choice in a form, or options with longer labels or explanations, use a [Radio Group](/radio-group). To switch between sections of different content, use [Tabs](/tabs).`,examples:[{title:`Icons and labels`,description:"Buttons take any content. Name the group with `aria-label`, and use `onChange` to act on a choice as it's made.",source:le,component:oe},{title:`Icons only`,description:"Without visible text, name each button with `aria-label`; a `title` adds a hover hint.",source:se,component:U},{title:`Equal widths`,description:"Buttons are as wide as their content. To make them all as wide as the widest, give the group `inline-grid auto-cols-fr grid-flow-col`; with `grid` and a width instead, they share the width equally.",source:Q,component:q},{title:`In a form`,description:"With a `name`, the group submits its value with a form, like radio buttons.",source:ce,component:X}],accessibility:["A button group is a `radiogroup` of native radio buttons. Tab moves into the group once, onto the chosen button, and the arrow keys move between buttons and choose them.","Name the group with `aria-label` or `aria-labelledby`. A button is named by its content, or by its own `aria-label` when it shows only an icon.",`The chosen button fills with the group's color and its corners round fully, so it stands out by shape as well as color.`,`Focus draws the same outline as a Button, above the neighboring buttons.`],api:[{name:`ButtonGroup`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen button's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a button.`},{name:`name`,type:`string`,description:`The name the value submits under in a form. Without it, the group has a generated name.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined"`,default:`"filled"`,description:`How the buttons look until they're chosen, as Material 3's toggle buttons: filled ones sit on a neutral container, the others look like a Button of that variant.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:'The color the chosen button fills with, `plain` filling with the inverse surface. Each variant defaults to Material 3\'s: `"secondary"` for tonal, `"plain"` for outlined, and `"primary"` for the rest.'},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The row height: 32, 40, 48, 56 or 64 pixels, the same as a Button of that size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding at the group's two ends. The corners between buttons are small, and the chosen button is always fully round.`},{name:`orientation`,type:`"horizontal" | "vertical"`,default:`"horizontal"`,description:`Whether the buttons sit in a row or a column. In a column, each is as wide as the widest.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The group's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the group.`}],note:"Every other attribute, event handler and attachment passes through to the group's `<div>`."},{name:`ToggleButton`,rows:[{name:`value`,type:`T`,description:`The value the group takes when this button is chosen.`},{name:`children`,type:`Snippet`,description:`The button's content.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The button's radio `<input>`."},{name:`class`,type:`ClassValue`,description:"Classes for the visible button, a `<label>` around the radio. Your classes override the button's."}],note:"Every other attribute, event handler and attachment passes through to the radio `<input>`, including `disabled`, `aria-label` and `title`."}]};export{ue as n,j as r,$ as t};