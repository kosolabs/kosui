import{n as e}from"./XKyaHtl9.js";import{F as t,G as n,K as r,Q as i,St as a,U as o,V as s,Y as c,bt as l,ct as u,dt as d,ft as f,g as p,lt as m,mt as h,n as g,ot as _,p as ee,pt as v,r as y,rt as b,st as x,xt as S,yt as te}from"./DE1w6tlj.js";import{n as C,t as w}from"./CcnAPQyI.js";import{t as T}from"./Dfxenz29.js";import{n as E}from"./CRQpPrUW.js";import{t as D}from"./DtGGzJDU.js";import{t as O}from"./oMudqjGi.js";var k={name:`monitor`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`}]]};k.node;var A=new Set([`$$slots`,`$$events`,`$$legacy`]);function j(e,t){let n=g(t,A);T(e,y(()=>n,{get icon(){return k}}))}var M={name:`text-align-center`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M17 12H7`}],[`path`,{d:`M19 19H5`}]],aliases:[`align-center`]};M.node;var N=new Set([`$$slots`,`$$events`,`$$legacy`]);function P(e,t){let n=g(t,N);T(e,y(()=>n,{get icon(){return M}}))}var F={name:`text-align-end`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M21 12H9`}],[`path`,{d:`M21 19H7`}]],aliases:[`align-right`]};F.node;var I=new Set([`$$slots`,`$$events`,`$$legacy`]);function L(e,t){let n=g(t,I);T(e,y(()=>n,{get icon(){return F}}))}var R={name:`text-align-start`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M15 12H3`}],[`path`,{d:`M17 19H3`}]],aliases:[`text`,`align-left`]};R.node;var z=new Set([`$$slots`,`$$events`,`$$legacy`]);function B(e,t){let n=g(t,z);T(e,y(()=>n,{get icon(){return R}}))}var V=o(`<!> <!> <!>`,1),H=o(`<div class="flex flex-col items-center gap-3"><!> <p class="w-64 text-sm">Kosui's components speak one design language.</p></div>`);function U(e){let t=f(`left`);var n=H(),r=_(n);w(r,{"aria-label":`Text alignment`,color:`plain`,shape:`sm`,get value(){return i(t)},set value(e){d(t,e,!0)},children:(e,t)=>{var n=V(),r=x(n);C(r,{value:`left`,"aria-label":`Align left`,title:`Align left`,children:(e,t)=>{B(e,{size:16})},$$slots:{default:!0}});var i=m(r,2);C(i,{value:`center`,"aria-label":`Center`,title:`Center`,children:(e,t)=>{P(e,{size:16})},$$slots:{default:!0}});var a=m(i,2);C(a,{value:`right`,"aria-label":`Align right`,title:`Align right`,children:(e,t)=>{L(e,{size:16})},$$slots:{default:!0}}),s(e,n)},$$slots:{default:!0}});var o=m(r,2);let c;a(n),b(()=>c=p(o,``,c,{"text-align":i(t)})),s(e,n)}var W=o(`<!> <!> <!>`,1),G=o(`<!> <!> <!> <!>`,1),K=o(`<div class="flex w-full max-w-md flex-col items-start gap-4"><!> <!></div>`);function q(e){let t=f(`medium`),n=f(`week`);var o=K(),c=_(o);w(c,{"aria-label":`Priority`,class:`inline-grid auto-cols-fr grid-flow-col`,get value(){return i(t)},set value(e){d(t,e,!0)},children:(e,t)=>{var n=W(),i=x(n);C(i,{value:`low`,children:(e,t)=>{S();var n=r(`Low`);s(e,n)},$$slots:{default:!0}});var a=m(i,2);C(a,{value:`medium`,children:(e,t)=>{S();var n=r(`Medium`);s(e,n)},$$slots:{default:!0}});var o=m(a,2);C(o,{value:`high`,children:(e,t)=>{S();var n=r(`High`);s(e,n)},$$slots:{default:!0}}),s(e,n)},$$slots:{default:!0}});var l=m(c,2);w(l,{"aria-label":`Period`,class:`grid w-full auto-cols-fr grid-flow-col`,get value(){return i(n)},set value(e){d(n,e,!0)},children:(e,t)=>{var n=G(),i=x(n);C(i,{value:`day`,children:(e,t)=>{S();var n=r(`Day`);s(e,n)},$$slots:{default:!0}});var a=m(i,2);C(a,{value:`week`,children:(e,t)=>{S();var n=r(`Week`);s(e,n)},$$slots:{default:!0}});var o=m(a,2);C(o,{value:`month`,children:(e,t)=>{S();var n=r(`Month`);s(e,n)},$$slots:{default:!0}});var c=m(o,2);C(c,{value:`year`,children:(e,t)=>{S();var n=r(`Year`);s(e,n)},$$slots:{default:!0}}),s(e,n)},$$slots:{default:!0}}),a(o),s(e,o)}var J=o(`<!> <!>`,1),Y=o(`<form class="flex w-full max-w-sm flex-col items-start gap-3"><span class="text-sm font-medium">Billing</span> <!> <!> <p class="text-sm" aria-live="polite"> </p></form>`);function X(e,o){let p=n();l(o,!0);let h=f(void 0);var g=Y(),v=_(g),y=m(v,2);w(y,{name:`billing`,value:`monthly`,get"aria-labelledby"(){return`${p}-billing`},children:(e,t)=>{var n=J(),i=x(n);C(i,{value:`monthly`,children:(e,t)=>{S();var n=r(`Monthly`);s(e,n)},$$slots:{default:!0}});var a=m(i,2);C(a,{value:`yearly`,children:(e,t)=>{S();var n=r(`Yearly`);s(e,n)},$$slots:{default:!0}}),s(e,n)},$$slots:{default:!0}});var T=m(y,2);E(T,{type:`submit`,variant:`filled`,children:(e,t)=>{S();var n=r(`Continue`);s(e,n)},$$slots:{default:!0}});var D=m(T,2),O=u(D,!0);a(g),b(()=>{ee(v,`id`,`${p}-billing`),t(O,i(h)?`Submitted billing=${i(h)}`:`Not submitted yet`)}),c(`submit`,g,e=>{e.preventDefault(),d(h,new FormData(e.currentTarget).get(`billing`)?.toString(),!0)}),s(e,g),te()}var Z=o(`<!> Light`,1),ne=o(`<!> Dark`,1),re=o(`<!> System`,1),ie=o(`<!> <!> <!>`,1),ae=o(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm"> </p></div>`);function oe(e){let n=f(`system`),r=f(0),o=h(()=>`Theme: ${i(n)} (${i(r)} ${i(r)===1?`change`:`changes`})`);var c=ae(),l=_(c);w(l,{onChange:()=>v(r),"aria-label":`Theme`,color:`secondary`,get value(){return i(n)},set value(e){d(n,e,!0)},children:(e,t)=>{var n=ie(),r=x(n);C(r,{value:`light`,children:(e,t)=>{var n=Z(),r=x(n);O(r,{size:16}),S(),s(e,n)},$$slots:{default:!0}});var i=m(r,2);C(i,{value:`dark`,children:(e,t)=>{var n=ne(),r=x(n);D(r,{size:16}),S(),s(e,n)},$$slots:{default:!0}});var a=m(i,2);C(a,{value:`system`,children:(e,t)=>{var n=re();j(x(n),{size:16}),S(),s(e,n)},$$slots:{default:!0}}),s(e,n)},$$slots:{default:!0}});var p=m(l,2),g=u(p,!0);a(c),b(()=>t(g,i(o))),s(e,c)}var se=`<script lang="ts">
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
`,ue=e({docs:()=>$}),$={intro:`Toggle groups let people pick one of a few options, like a view or a mode, from a row of connected buttons, and the choice takes effect right away. For a choice in a form, or options with longer labels or explanations, use a [Radio Group](/radio-group). To switch between sections of different content, use [Tabs](/tabs).`,examples:[{title:`Icons and labels`,description:"Buttons take any content. Name the group with `aria-label`, and use `onChange` to act on a choice as it's made.",source:le,component:oe},{title:`Icons only`,description:"Without visible text, name each button with `aria-label`; a `title` adds a hover hint.",source:se,component:U},{title:`Equal widths`,description:"Buttons are as wide as their content. To make them all as wide as the widest, give the group `inline-grid auto-cols-fr grid-flow-col`; with `grid` and a width instead, they share the width equally.",source:Q,component:q},{title:`In a form`,description:"With a `name`, the group submits its value with a form, like radio buttons.",source:ce,component:X}],accessibility:["A toggle group is a `radiogroup` of native radio buttons. Tab moves into the group once, onto the chosen button, and the arrow keys move between buttons and choose them.","Name the group with `aria-label` or `aria-labelledby`. A button is named by its content, or by its own `aria-label` when it shows only an icon.",`The chosen button fills with the group's color. In plain and inherit, it's tinted and outlined with a thicker edge in the neutral or surrounding text color.`,`Focus draws a 2-pixel outline in the group's color, above the neighboring buttons.`],api:[{name:`ToggleGroup`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen button's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a button.`},{name:`name`,type:`string`,description:`The name the value submits under in a form. Without it, the group has a generated name.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the edges, the chosen button and focus.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The row height: 28, 36, 44, 52 or 60 pixels, the same as a Button of that size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding at the group's two ends.`},{name:`orientation`,type:`"horizontal" | "vertical"`,default:`"horizontal"`,description:`Whether the buttons sit in a row or a column. In a column, each is as wide as the widest.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The group's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the group.`}],note:"Every other attribute, event handler and attachment passes through to the group's `<div>`."},{name:`ToggleButton`,rows:[{name:`value`,type:`T`,description:`The value the group takes when this button is chosen.`},{name:`children`,type:`Snippet`,description:`The button's content.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The button's radio `<input>`."},{name:`class`,type:`ClassValue`,description:"Classes for the visible button, a `<label>` around the radio. Your classes override the button's."}],note:"Every other attribute, event handler and attachment passes through to the radio `<input>`, including `disabled`, `aria-label` and `title`."}]};export{ue as n,j as r,$ as t};