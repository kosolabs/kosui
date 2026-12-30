import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Ct as r,H as i,K,Ot as o,P,R,St as l,U,dt as d,et as p,f,gt as m,h,ht as g,it as _,kt as v,mt as y,n as b,nt as x,r as S,tt as C,vt as w}from"./DJf6i8BK.js";import{n as T,t as E}from"./Ix24Zw8I.js";import{t as D}from"./DZcdsECa.js";import{n as O}from"./_iRIJbyT.js";import{t as k}from"./4kfc4XvP.js";import{t as A}from"./Cf78EBNN.js";var j={name:`monitor`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`}]]};j.node;var M=new Set([`$$slots`,`$$events`,`$$legacy`]);function N(e,t){let n=b(t,M);D(e,S(()=>n,{get icon(){return j}}))}var s={name:`text-align-center`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M17 12H7`}],[`path`,{d:`M19 19H5`}]],aliases:[`align-center`]};s.node;var F=new Set([`$$slots`,`$$events`,`$$legacy`]),I={name:`text-align-end`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M21 12H9`}],[`path`,{d:`M21 19H7`}]],aliases:[`align-right`]};I.node;var L=new Set([`$$slots`,`$$events`,`$$legacy`]),c={name:`text-align-start`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M15 12H3`}],[`path`,{d:`M17 19H3`}]],aliases:[`text`,`align-left`]};c.node;var z=new Set([`$$slots`,`$$events`,`$$legacy`]),B=n(`<!> <!> <!>`,1),V=n(`<div class="flex flex-col items-center gap-3"><!> <p class="w-64 text-sm">Kosui's components speak one design language.</p></div>`),H=n(`<!> <!> <!>`,1),u=n(`<!> <!> <!> <!>`,1),W=n(`<div class="flex w-full max-w-md flex-col items-start gap-4"><!> <!></div>`),G=n(`<!> <!>`,1),a=n(`<form class="flex w-full max-w-sm flex-col items-start gap-3"><span class="text-sm font-medium">Billing</span> <!> <!> <p class="text-sm" aria-live="polite"> </p></form>`),q=n(`<!> Light`,1),J=n(`<!> Dark`,1),Y=n(`<!> System`,1),X=n(`<!> <!> <!>`,1),Z=n(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm"> </p></div>`),Q=e({docs:()=>$}),$={intro:`Button groups let people pick one of two to five options, like a view or a mode, from a row of connected toggle buttons, and the choice takes effect right away. They follow Material 3's connected button group, which replaces its segmented button. For more options, use a [Select](/select). For a choice in a form, or options with longer labels or explanations, use a [Radio Group](/radio-group). To switch between sections of different content, use [Tabs](/tabs).`,examples:[{title:`Icons and labels`,description:"Buttons take any content. Name the group with `aria-label`, and use `onChange` to act on a choice as it's made.",source:`<script lang="ts">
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
`,component:function(e){let n=g(`system`),r=g(0),i=w(()=>`Theme: ${_(n)} (${_(r)} ${_(r)===1?`change`:`changes`})`);var K=Z(),l=t(K);T(l,{onChange:()=>m(r),"aria-label":`Theme`,get value(){return _(n)},set value(e){y(n,e,!0)},children:(e,t)=>{var n=X(),r=p(n);E(r,{value:`light`,children:(e,t)=>{var n=q(),r=p(n);A(r,{size:20}),o(),R(e,n)},$$slots:{default:!0}});var i=x(r,2);E(i,{value:`dark`,children:(e,t)=>{var n=J(),r=p(n);k(r,{size:20}),o(),R(e,n)},$$slots:{default:!0}});var K=x(i,2);E(K,{value:`system`,children:(e,t)=>{var n=Y();N(p(n),{size:20}),o(),R(e,n)},$$slots:{default:!0}}),R(e,n)},$$slots:{default:!0}});var U=x(l,2),f=C(U,!0);v(K),d(()=>P(f,_(i))),R(e,K)}},{title:`Icons only`,description:"Without visible text, name each button with `aria-label`; a `title` adds a hover hint.",source:`<script lang="ts">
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
`,component:function(e){let n=g(`left`);var r=V(),i=t(r);T(i,{"aria-label":`Text alignment`,shape:`sm`,get value(){return _(n)},set value(e){y(n,e,!0)},children:(e,t)=>{var n=B(),r=p(n);E(r,{value:`left`,"aria-label":`Align left`,title:`Align left`,children:(e,t)=>{{let t=b({size:20},z);D(e,S(()=>t,{get icon(){return c}}))}},$$slots:{default:!0}});var i=x(r,2);E(i,{value:`center`,"aria-label":`Center`,title:`Center`,children:(e,t)=>{{let t=b({size:20},F);D(e,S(()=>t,{get icon(){return s}}))}},$$slots:{default:!0}});var K=x(i,2);E(K,{value:`right`,"aria-label":`Align right`,title:`Align right`,children:(e,t)=>{{let t=b({size:20},L);D(e,S(()=>t,{get icon(){return I}}))}},$$slots:{default:!0}}),R(e,n)},$$slots:{default:!0}});var K=x(i,2);let o;v(r),d(()=>o=h(K,``,o,{"text-align":_(n)})),R(e,r)}},{title:`Equal widths`,description:"Buttons are as wide as their content. To make them all as wide as the widest, give the group `inline-grid auto-cols-fr grid-flow-col`; with `grid` and a width instead, they share the width equally.",source:`<script lang="ts">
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
`,component:function(e){let n=g(`medium`),r=g(`week`);var i=W(),K=t(i);T(K,{"aria-label":`Priority`,class:`inline-grid auto-cols-fr grid-flow-col`,get value(){return _(n)},set value(e){y(n,e,!0)},children:(e,t)=>{var n=H(),r=p(n);E(r,{value:`low`,children:(e,t)=>{o();var n=U(`Low`);R(e,n)},$$slots:{default:!0}});var i=x(r,2);E(i,{value:`medium`,children:(e,t)=>{o();var n=U(`Medium`);R(e,n)},$$slots:{default:!0}});var K=x(i,2);E(K,{value:`high`,children:(e,t)=>{o();var n=U(`High`);R(e,n)},$$slots:{default:!0}}),R(e,n)},$$slots:{default:!0}});var P=x(K,2);T(P,{"aria-label":`Period`,class:`grid w-full auto-cols-fr grid-flow-col`,get value(){return _(r)},set value(e){y(r,e,!0)},children:(e,t)=>{var n=u(),r=p(n);E(r,{value:`day`,children:(e,t)=>{o();var n=U(`Day`);R(e,n)},$$slots:{default:!0}});var i=x(r,2);E(i,{value:`week`,children:(e,t)=>{o();var n=U(`Week`);R(e,n)},$$slots:{default:!0}});var K=x(i,2);E(K,{value:`month`,children:(e,t)=>{o();var n=U(`Month`);R(e,n)},$$slots:{default:!0}});var P=x(K,2);E(P,{value:`year`,children:(e,t)=>{o();var n=U(`Year`);R(e,n)},$$slots:{default:!0}}),R(e,n)},$$slots:{default:!0}}),v(i),R(e,i)}},{title:`In a form`,description:"With a `name`, the group submits its value with a form, like radio buttons.",source:`<script lang="ts">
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
`,component:function(e,n){let m=i();r(n,!0);let h=g(void 0);var b=a(),S=t(b),w=x(S,2);T(w,{name:`billing`,value:`monthly`,get"aria-labelledby"(){return`${m}-billing`},children:(e,t)=>{var n=G(),r=p(n);E(r,{value:`monthly`,children:(e,t)=>{o();var n=U(`Monthly`);R(e,n)},$$slots:{default:!0}});var i=x(r,2);E(i,{value:`yearly`,children:(e,t)=>{o();var n=U(`Yearly`);R(e,n)},$$slots:{default:!0}}),R(e,n)},$$slots:{default:!0}});var D=x(w,2);O(D,{type:`submit`,variant:`filled`,children:(e,t)=>{o();var n=U(`Continue`);R(e,n)},$$slots:{default:!0}});var k=x(D,2),A=C(k,!0);v(b),d(()=>{f(S,`id`,`${m}-billing`),P(A,_(h)?`Submitted billing=${_(h)}`:`Not submitted yet`)}),K(`submit`,b,e=>{e.preventDefault(),y(h,new FormData(e.currentTarget).get(`billing`)?.toString(),!0)}),R(e,b),l()}}],accessibility:["A button group is a `radiogroup` of native radio buttons. Tab moves into the group once, onto the chosen button, and the arrow keys move between buttons and choose them.","Name the group with `aria-label` or `aria-labelledby`. A button is named by its content, or by its own `aria-label` when it shows only an icon.",`The chosen button fills with the group's color and its corners round fully, so it stands out by shape as well as color.`,`Focus draws the same outline as a Button, above the neighboring buttons.`],api:[{name:`ButtonGroup`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen button's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a button.`},{name:`name`,type:`string`,description:`The name the value submits under in a form. Without it, the group has a generated name.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined"`,default:`"filled"`,description:`How the buttons look until they're chosen, as Material 3's toggle buttons: filled ones sit on a neutral container, the others look like a Button of that variant.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:'The color the chosen button fills with, `plain` filling with the inverse surface. Each variant defaults to Material 3\'s: `"secondary"` for tonal, `"plain"` for outlined, and `"primary"` for the rest.'},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The row height: 32, 40, 48, 56 or 64 pixels, the same as a Button of that size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding at the group's two ends. The corners between buttons are small, and the chosen button is always fully round.`},{name:`orientation`,type:`"horizontal" | "vertical"`,default:`"horizontal"`,description:`Whether the buttons sit in a row or a column. In a column, each is as wide as the widest.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The group's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the group.`}],note:"Every other attribute, event handler and attachment passes through to the group's `<div>`."},{name:`ToggleButton`,rows:[{name:`value`,type:`T`,description:`The value the group takes when this button is chosen.`},{name:`children`,type:`Snippet`,description:`The button's content.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The button's radio `<input>`."},{name:`class`,type:`ClassValue`,description:"Classes for the visible button, a `<label>` around the radio. Your classes override the button's."}],note:"Every other attribute, event handler and attachment passes through to the radio `<input>`, including `disabled`, `aria-label` and `title`."}]};export{Q as n,N as r,$ as t};