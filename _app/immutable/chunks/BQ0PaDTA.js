import{n as e}from"./BLXQ4ufn.js";import{$ as t,Et as n,G as r,H as i,L as a,P as o,Q as s,Tt as c,V as l,bt as u,et as d,f,gt as p,h as m,ht as h,mt as g,n as _,pt as v,r as y,rt as b,tt as x,ut as S,yt as C,z as w}from"./ItJrAwJh.js";import{n as T,t as E}from"./D6DRTrPT.js";import{t as D}from"./r2QD1KzZ.js";import{n as O}from"./axD4XGDC.js";import{t as k}from"./D3PjQ1pQ.js";import{t as A}from"./DHPqa42N.js";var j={name:`monitor`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`}]]};j.node;var M=new Set([`$$slots`,`$$events`,`$$legacy`]);function N(e,t){let n=_(t,M);D(e,y(()=>n,{get icon(){return j}}))}var P={name:`text-align-center`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M17 12H7`}],[`path`,{d:`M19 19H5`}]],aliases:[`align-center`]};P.node;var F=new Set([`$$slots`,`$$events`,`$$legacy`]),I={name:`text-align-end`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M21 12H9`}],[`path`,{d:`M21 19H7`}]],aliases:[`align-right`]};I.node;var L=new Set([`$$slots`,`$$events`,`$$legacy`]),R={name:`text-align-start`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M15 12H3`}],[`path`,{d:`M17 19H3`}]],aliases:[`text`,`align-left`]};R.node;var z=new Set([`$$slots`,`$$events`,`$$legacy`]),B=w(`<!> <!> <!>`,1),V=w(`<div class="flex flex-col items-center gap-3"><!> <p class="w-64 text-sm">Kosui's components speak one design language.</p></div>`),H=w(`<!> <!> <!>`,1),U=w(`<!> <!> <!> <!>`,1),W=w(`<div class="flex w-full max-w-md flex-col items-start gap-4"><!> <!></div>`),G=w(`<!> <!>`,1),K=w(`<form class="flex w-full max-w-sm flex-col items-start gap-3"><span class="text-sm font-medium">Billing</span> <!> <!> <p class="text-sm" aria-live="polite"> </p></form>`),q=w(`<!> Light`,1),J=w(`<!> Dark`,1),Y=w(`<!> System`,1),X=w(`<!> <!> <!>`,1),Z=w(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm"> </p></div>`),Q=e({docs:()=>$}),$={intro:`Button groups let people pick one of two to five options, like a view or a mode, from a row of connected toggle buttons, and the choice takes effect right away. They follow Material 3's connected button group, which replaces its segmented button. For more options, use a [Select](/select). For a choice in a form, or options with longer labels or explanations, use a [Radio Group](/radio-group). To switch between sections of different content, use [Tabs](/tabs).`,examples:[{title:`Icons and labels`,description:"Buttons take any content. Name the group with `aria-label`, and use `onChange` to act on a choice as it's made.",source:`<script lang="ts">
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
`,component:function(e){let r=g(`system`),i=g(0),l=p(()=>`Theme: ${b(r)} (${b(i)} ${b(i)===1?`change`:`changes`})`);var u=Z(),f=s(u);T(f,{onChange:()=>h(i),"aria-label":`Theme`,get value(){return b(r)},set value(e){v(r,e,!0)},children:(e,n)=>{var r=X(),i=t(r);E(i,{value:`light`,children:(e,n)=>{var r=q(),i=t(r);A(i,{size:20}),c(),a(e,r)},$$slots:{default:!0}});var o=x(i,2);E(o,{value:`dark`,children:(e,n)=>{var r=J(),i=t(r);k(i,{size:20}),c(),a(e,r)},$$slots:{default:!0}});var s=x(o,2);E(s,{value:`system`,children:(e,n)=>{var r=Y();N(t(r),{size:20}),c(),a(e,r)},$$slots:{default:!0}}),a(e,r)},$$slots:{default:!0}});var m=x(f,2),_=d(m,!0);n(u),S(()=>o(_,b(l))),a(e,u)}},{title:`Icons only`,description:"Without visible text, name each button with `aria-label`; a `title` adds a hover hint.",source:`<script lang="ts">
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
`,component:function(e){let r=g(`left`);var i=V(),o=s(i);T(o,{"aria-label":`Text alignment`,shape:`sm`,get value(){return b(r)},set value(e){v(r,e,!0)},children:(e,n)=>{var r=B(),i=t(r);E(i,{value:`left`,"aria-label":`Align left`,title:`Align left`,children:(e,t)=>{{let t=e,n=_({size:20},z);D(t,y(()=>n,{get icon(){return R}}))}},$$slots:{default:!0}});var o=x(i,2);E(o,{value:`center`,"aria-label":`Center`,title:`Center`,children:(e,t)=>{{let t=e,n=_({size:20},F);D(t,y(()=>n,{get icon(){return P}}))}},$$slots:{default:!0}});var s=x(o,2);E(s,{value:`right`,"aria-label":`Align right`,title:`Align right`,children:(e,t)=>{{let t=e,n=_({size:20},L);D(t,y(()=>n,{get icon(){return I}}))}},$$slots:{default:!0}}),a(e,r)},$$slots:{default:!0}});var c=x(o,2);let l;n(i),S(()=>l=m(c,``,l,{"text-align":b(r)})),a(e,i)}},{title:`Equal widths`,description:"Buttons are as wide as their content. To make them all as wide as the widest, give the group `inline-grid auto-cols-fr grid-flow-col`; with `grid` and a width instead, they share the width equally.",source:`<script lang="ts">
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
`,component:function(e){let r=g(`medium`),o=g(`week`);var l=W(),u=s(l);T(u,{"aria-label":`Priority`,class:`inline-grid auto-cols-fr grid-flow-col`,get value(){return b(r)},set value(e){v(r,e,!0)},children:(e,n)=>{var r=H(),o=t(r);E(o,{value:`low`,children:(e,t)=>{c();var n=i(`Low`);a(e,n)},$$slots:{default:!0}});var s=x(o,2);E(s,{value:`medium`,children:(e,t)=>{c();var n=i(`Medium`);a(e,n)},$$slots:{default:!0}});var l=x(s,2);E(l,{value:`high`,children:(e,t)=>{c();var n=i(`High`);a(e,n)},$$slots:{default:!0}}),a(e,r)},$$slots:{default:!0}});var d=x(u,2);T(d,{"aria-label":`Period`,class:`grid w-full auto-cols-fr grid-flow-col`,get value(){return b(o)},set value(e){v(o,e,!0)},children:(e,n)=>{var r=U(),o=t(r);E(o,{value:`day`,children:(e,t)=>{c();var n=i(`Day`);a(e,n)},$$slots:{default:!0}});var s=x(o,2);E(s,{value:`week`,children:(e,t)=>{c();var n=i(`Week`);a(e,n)},$$slots:{default:!0}});var l=x(s,2);E(l,{value:`month`,children:(e,t)=>{c();var n=i(`Month`);a(e,n)},$$slots:{default:!0}});var u=x(l,2);E(u,{value:`year`,children:(e,t)=>{c();var n=i(`Year`);a(e,n)},$$slots:{default:!0}}),a(e,r)},$$slots:{default:!0}}),n(l),a(e,l)}},{title:`In a form`,description:"With a `name`, the group submits its value with a form, like radio buttons.",source:`<script lang="ts">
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
`,component:function(e,p){let m=l();u(p,!0);let h=g(void 0);var _=K(),y=s(_),w=x(y,2);T(w,{name:`billing`,value:`monthly`,get"aria-labelledby"(){return`${m}-billing`},children:(e,n)=>{var r=G(),o=t(r);E(o,{value:`monthly`,children:(e,t)=>{c();var n=i(`Monthly`);a(e,n)},$$slots:{default:!0}});var s=x(o,2);E(s,{value:`yearly`,children:(e,t)=>{c();var n=i(`Yearly`);a(e,n)},$$slots:{default:!0}}),a(e,r)},$$slots:{default:!0}});var D=x(w,2);O(D,{type:`submit`,variant:`filled`,children:(e,t)=>{c();var n=i(`Continue`);a(e,n)},$$slots:{default:!0}});var k=x(D,2),A=d(k,!0);n(_),S(()=>{f(y,`id`,`${m}-billing`),o(A,b(h)?`Submitted billing=${b(h)}`:`Not submitted yet`)}),r(`submit`,_,e=>{e.preventDefault(),v(h,new FormData(e.currentTarget).get(`billing`)?.toString(),!0)}),a(e,_),C()}}],accessibility:["A button group is a `radiogroup` of native radio buttons. Tab moves into the group once, onto the chosen button, and the arrow keys move between buttons and choose them.","Name the group with `aria-label` or `aria-labelledby`. A button is named by its content, or by its own `aria-label` when it shows only an icon.",`The chosen button fills with the group's color and its corners round fully, so it stands out by shape as well as color.`,`Focus draws the same outline as a Button, above the neighboring buttons.`],api:[{name:`ButtonGroup`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen button's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a button.`},{name:`name`,type:`string`,description:`The name the value submits under in a form. Without it, the group has a generated name.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined"`,default:`"filled"`,description:`How the buttons look until they're chosen, as Material 3's toggle buttons: filled ones sit on a neutral container, the others look like a Button of that variant.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:'The color the chosen button fills with, `plain` filling with the inverse surface. Each variant defaults to Material 3\'s: `"secondary"` for tonal, `"plain"` for outlined, and `"primary"` for the rest.'},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The row height: 32, 40, 48, 56 or 64 pixels, the same as a Button of that size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding at the group's two ends. The corners between buttons are small, and the chosen button is always fully round.`},{name:`orientation`,type:`"horizontal" | "vertical"`,default:`"horizontal"`,description:`Whether the buttons sit in a row or a column. In a column, each is as wide as the widest.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The group's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the group.`}],note:"Every other attribute, event handler and attachment passes through to the group's `<div>`."},{name:`ToggleButton`,rows:[{name:`value`,type:`T`,description:`The value the group takes when this button is chosen.`},{name:`children`,type:`Snippet`,description:`The button's content.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The button's radio `<input>`."},{name:`class`,type:`ClassValue`,description:"Classes for the visible button, a `<label>` around the radio. Your classes override the button's."}],note:"Every other attribute, event handler and attachment passes through to the radio `<input>`, including `disabled`, `aria-label` and `title`."}]};export{Q as n,N as r,$ as t};