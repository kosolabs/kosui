import{n as e}from"./BLXQ4ufn.js";import{$ as t,Dt as n,Et as y,G as i,H as a,L,P,Q,V,_t as u,bt as d,et as p,f,h,ht as m,mt as g,n as _,pt as v,r,rt as b,tt as x,ut as S,xt as C,z}from"./BfAz6tnD.js";import{n as T,t as E}from"./DcWn1AqG.js";import{t as D}from"./o8BwM5Yy.js";import{n as O}from"./gkDgEVcP.js";import{t as k}from"./Bia-djXS.js";import{t as A}from"./BG3ZKLY2.js";var j={name:`monitor`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`}]]};j.node;var M=new Set([`$$slots`,`$$events`,`$$legacy`]);function N(e,t){let n=_(t,M);D(e,r(()=>n,{get icon(){return j}}))}var s={name:`text-align-center`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M17 12H7`}],[`path`,{d:`M19 19H5`}]],aliases:[`align-center`]};s.node;var F=new Set([`$$slots`,`$$events`,`$$legacy`]),I={name:`text-align-end`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M21 12H9`}],[`path`,{d:`M21 19H7`}]],aliases:[`align-right`]};I.node;var o=new Set([`$$slots`,`$$events`,`$$legacy`]),R={name:`text-align-start`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M15 12H3`}],[`path`,{d:`M17 19H3`}]],aliases:[`text`,`align-left`]};R.node;var w=new Set([`$$slots`,`$$events`,`$$legacy`]),B=z(`<!> <!> <!>`,1),l=z(`<div class="flex flex-col items-center gap-3"><!> <p class="w-64 text-sm">Kosui's components speak one design language.</p></div>`),H=z(`<!> <!> <!>`,1),U=z(`<!> <!> <!> <!>`,1),W=z(`<div class="flex w-full max-w-md flex-col items-start gap-4"><!> <!></div>`),G=z(`<!> <!>`,1),K=z(`<form class="flex w-full max-w-sm flex-col items-start gap-3"><span class="text-sm font-medium">Billing</span> <!> <!> <p class="text-sm" aria-live="polite"> </p></form>`),q=z(`<!> Light`,1),J=z(`<!> Dark`,1),Y=z(`<!> System`,1),X=z(`<!> <!> <!>`,1),Z=z(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm"> </p></div>`),c=e({docs:()=>$}),$={intro:`Button groups let people pick one of two to five options, like a view or a mode, from a row of connected toggle buttons, and the choice takes effect right away. They follow Material 3's connected button group, which replaces its segmented button. For more options, use a [Select](/select). For a choice in a form, or options with longer labels or explanations, use a [Radio Group](/radio-group). To switch between sections of different content, use [Tabs](/tabs).`,examples:[{title:`Icons and labels`,description:"Buttons take any content. Name the group with `aria-label`, and use `onChange` to act on a choice as it's made.",source:`<script lang="ts">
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
`,component:function(e){let i=g(`system`),a=g(0),V=u(()=>`Theme: ${b(i)} (${b(a)} ${b(a)===1?`change`:`changes`})`);var d=Z(),f=Q(d);T(f,{onChange:()=>m(a),"aria-label":`Theme`,get value(){return b(i)},set value(e){v(i,e,!0)},children:(e,n)=>{var i=X(),a=t(i);E(a,{value:`light`,children:(e,n)=>{var i=q(),a=t(i);A(a,{size:20}),y(),L(e,i)},$$slots:{default:!0}});var P=x(a,2);E(P,{value:`dark`,children:(e,n)=>{var i=J(),a=t(i);k(a,{size:20}),y(),L(e,i)},$$slots:{default:!0}});var Q=x(P,2);E(Q,{value:`system`,children:(e,n)=>{var i=Y();N(t(i),{size:20}),y(),L(e,i)},$$slots:{default:!0}}),L(e,i)},$$slots:{default:!0}});var h=x(f,2),_=p(h,!0);n(d),S(()=>P(_,b(V))),L(e,d)}},{title:`Icons only`,description:"Without visible text, name each button with `aria-label`; a `title` adds a hover hint.",source:`<script lang="ts">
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
`,component:function(e){let y=g(`left`);var i=l(),a=Q(i);T(a,{"aria-label":`Text alignment`,shape:`sm`,get value(){return b(y)},set value(e){v(y,e,!0)},children:(e,n)=>{var y=B(),i=t(y);E(i,{value:`left`,"aria-label":`Align left`,title:`Align left`,children:(e,t)=>{{let t=_({size:20},w);D(e,r(()=>t,{get icon(){return R}}))}},$$slots:{default:!0}});var a=x(i,2);E(a,{value:`center`,"aria-label":`Center`,title:`Center`,children:(e,t)=>{{let t=_({size:20},F);D(e,r(()=>t,{get icon(){return s}}))}},$$slots:{default:!0}});var P=x(a,2);E(P,{value:`right`,"aria-label":`Align right`,title:`Align right`,children:(e,t)=>{{let t=_({size:20},o);D(e,r(()=>t,{get icon(){return I}}))}},$$slots:{default:!0}}),L(e,y)},$$slots:{default:!0}});var P=x(a,2);let V;n(i),S(()=>V=h(P,``,V,{"text-align":b(y)})),L(e,i)}},{title:`Equal widths`,description:"Buttons are as wide as their content. To make them all as wide as the widest, give the group `inline-grid auto-cols-fr grid-flow-col`; with `grid` and a width instead, they share the width equally.",source:`<script lang="ts">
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
`,component:function(e){let i=g(`medium`),P=g(`week`);var V=W(),u=Q(V);T(u,{"aria-label":`Priority`,class:`inline-grid auto-cols-fr grid-flow-col`,get value(){return b(i)},set value(e){v(i,e,!0)},children:(e,n)=>{var i=H(),P=t(i);E(P,{value:`low`,children:(e,t)=>{y();var n=a(`Low`);L(e,n)},$$slots:{default:!0}});var Q=x(P,2);E(Q,{value:`medium`,children:(e,t)=>{y();var n=a(`Medium`);L(e,n)},$$slots:{default:!0}});var V=x(Q,2);E(V,{value:`high`,children:(e,t)=>{y();var n=a(`High`);L(e,n)},$$slots:{default:!0}}),L(e,i)},$$slots:{default:!0}});var d=x(u,2);T(d,{"aria-label":`Period`,class:`grid w-full auto-cols-fr grid-flow-col`,get value(){return b(P)},set value(e){v(P,e,!0)},children:(e,n)=>{var i=U(),P=t(i);E(P,{value:`day`,children:(e,t)=>{y();var n=a(`Day`);L(e,n)},$$slots:{default:!0}});var Q=x(P,2);E(Q,{value:`week`,children:(e,t)=>{y();var n=a(`Week`);L(e,n)},$$slots:{default:!0}});var V=x(Q,2);E(V,{value:`month`,children:(e,t)=>{y();var n=a(`Month`);L(e,n)},$$slots:{default:!0}});var u=x(V,2);E(u,{value:`year`,children:(e,t)=>{y();var n=a(`Year`);L(e,n)},$$slots:{default:!0}}),L(e,i)},$$slots:{default:!0}}),n(V),L(e,V)}},{title:`In a form`,description:"With a `name`, the group submits its value with a form, like radio buttons.",source:`<script lang="ts">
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
`,component:function(e,u){let h=V();C(u,!0);let m=g(void 0);var _=K(),r=Q(_),z=x(r,2);T(z,{name:`billing`,value:`monthly`,get"aria-labelledby"(){return`${h}-billing`},children:(e,n)=>{var i=G(),P=t(i);E(P,{value:`monthly`,children:(e,t)=>{y();var n=a(`Monthly`);L(e,n)},$$slots:{default:!0}});var Q=x(P,2);E(Q,{value:`yearly`,children:(e,t)=>{y();var n=a(`Yearly`);L(e,n)},$$slots:{default:!0}}),L(e,i)},$$slots:{default:!0}});var D=x(z,2);O(D,{type:`submit`,variant:`filled`,children:(e,t)=>{y();var n=a(`Continue`);L(e,n)},$$slots:{default:!0}});var k=x(D,2),A=p(k,!0);n(_),S(()=>{f(r,`id`,`${h}-billing`),P(A,b(m)?`Submitted billing=${b(m)}`:`Not submitted yet`)}),i(`submit`,_,e=>{e.preventDefault(),v(m,new FormData(e.currentTarget).get(`billing`)?.toString(),!0)}),L(e,_),d()}}],accessibility:["A button group is a `radiogroup` of native radio buttons. Tab moves into the group once, onto the chosen button, and the arrow keys move between buttons and choose them.","Name the group with `aria-label` or `aria-labelledby`. A button is named by its content, or by its own `aria-label` when it shows only an icon.",`The chosen button fills with the group's color and its corners round fully, so it stands out by shape as well as color.`,`Focus draws the same outline as a Button, above the neighboring buttons.`],api:[{name:`ButtonGroup`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen button's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a button.`},{name:`name`,type:`string`,description:`The name the value submits under in a form. Without it, the group has a generated name.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined"`,default:`"filled"`,description:`How the buttons look until they're chosen, as Material 3's toggle buttons: filled ones sit on a neutral container, the others look like a Button of that variant.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:'The color the chosen button fills with, `plain` filling with the inverse surface. Each variant defaults to Material 3\'s: `"secondary"` for tonal, `"plain"` for outlined, and `"primary"` for the rest.'},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The row height: 32, 40, 48, 56 or 64 pixels, the same as a Button of that size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding at the group's two ends. The corners between buttons are small, and the chosen button is always fully round.`},{name:`orientation`,type:`"horizontal" | "vertical"`,default:`"horizontal"`,description:`Whether the buttons sit in a row or a column. In a column, each is as wide as the widest.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The group's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the group.`}],note:"Every other attribute, event handler and attachment passes through to the group's `<div>`."},{name:`ToggleButton`,rows:[{name:`value`,type:`T`,description:`The value the group takes when this button is chosen.`},{name:`children`,type:`Snippet`,description:`The button's content.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The button's radio `<input>`."},{name:`class`,type:`ClassValue`,description:"Classes for the visible button, a `<label>` around the radio. Your classes override the button's."}],note:"Every other attribute, event handler and attachment passes through to the radio `<input>`, including `disabled`, `aria-label` and `title`."}]};export{c as n,N as r,$ as t};