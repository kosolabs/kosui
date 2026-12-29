import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as C,I,N,Q,R as s,Tt as c,V,W,Z,bt as m,et as p,f,ft as _,gt as g,h,lt as v,mt as y,n as b,nt as x,pt as S,r,yt as w}from"./5qOUCoW0.js";import{n as T,t as E}from"./oXSs8ln6.js";import{t as D}from"./BTmhJeIi.js";import{n as O}from"./CDzUtwvK.js";import{t as k}from"./RWeqJEdP.js";import{t as A}from"./rbe2prCT.js";var j={name:`monitor`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`3`,rx:`2`}],[`line`,{x1:`8`,x2:`16`,y1:`21`,y2:`21`}],[`line`,{x1:`12`,x2:`12`,y1:`17`,y2:`21`}]]};j.node;var M=new Set([`$$slots`,`$$events`,`$$legacy`]);function a(e,t){let n=b(t,M);D(e,r(()=>n,{get icon(){return j}}))}var P={name:`text-align-center`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M17 12H7`}],[`path`,{d:`M19 19H5`}]],aliases:[`align-center`]};P.node;var F=new Set([`$$slots`,`$$events`,`$$legacy`]),i={name:`text-align-end`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M21 12H9`}],[`path`,{d:`M21 19H7`}]],aliases:[`align-right`]};i.node;var L=new Set([`$$slots`,`$$events`,`$$legacy`]),R={name:`text-align-start`,size:24,node:[[`path`,{d:`M21 5H3`}],[`path`,{d:`M15 12H3`}],[`path`,{d:`M17 19H3`}]],aliases:[`text`,`align-left`]};R.node;var z=new Set([`$$slots`,`$$events`,`$$legacy`]),B=s(`<!> <!> <!>`,1),l=s(`<div class="flex flex-col items-center gap-3"><!> <p class="w-64 text-sm">Kosui's components speak one design language.</p></div>`),H=s(`<!> <!> <!>`,1),U=s(`<!> <!> <!> <!>`,1),u=s(`<div class="flex w-full max-w-md flex-col items-start gap-4"><!> <!></div>`),G=s(`<!> <!>`,1),K=s(`<form class="flex w-full max-w-sm flex-col items-start gap-3"><span class="text-sm font-medium">Billing</span> <!> <!> <p class="text-sm" aria-live="polite"> </p></form>`),q=s(`<!> Light`,1),J=s(`<!> Dark`,1),Y=s(`<!> System`,1),X=s(`<!> <!> <!>`,1),d=s(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm"> </p></div>`),o=e({docs:()=>$}),$={intro:`Button groups let people pick one of two to five options, like a view or a mode, from a row of connected toggle buttons, and the choice takes effect right away. They follow Material 3's connected button group, which replaces its segmented button. For more options, use a [Select](/select). For a choice in a form, or options with longer labels or explanations, use a [Radio Group](/radio-group). To switch between sections of different content, use [Tabs](/tabs).`,examples:[{title:`Icons and labels`,description:"Buttons take any content. Name the group with `aria-label`, and use `onChange` to act on a choice as it's made.",source:`<script lang="ts">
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
`,component:function(e){let n=S(`system`),s=S(0),V=g(()=>`Theme: ${x(n)} (${x(s)} ${x(s)===1?`change`:`changes`})`);var W=d(),m=Z(W);T(m,{onChange:()=>y(s),"aria-label":`Theme`,get value(){return x(n)},set value(e){_(n,e,!0)},children:(e,t)=>{var n=X(),C=Q(n);E(C,{value:`light`,children:(e,t)=>{var n=q(),C=Q(n);A(C,{size:20}),c(),I(e,n)},$$slots:{default:!0}});var N=p(C,2);E(N,{value:`dark`,children:(e,t)=>{var n=J(),C=Q(n);k(C,{size:20}),c(),I(e,n)},$$slots:{default:!0}});var s=p(N,2);E(s,{value:`system`,children:(e,t)=>{var n=Y();a(Q(n),{size:20}),c(),I(e,n)},$$slots:{default:!0}}),I(e,n)},$$slots:{default:!0}});var f=p(m,2),h=t(f,!0);C(W),v(()=>N(h,x(V))),I(e,W)}},{title:`Icons only`,description:"Without visible text, name each button with `aria-label`; a `title` adds a hover hint.",source:`<script lang="ts">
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
`,component:function(e){let t=S(`left`);var n=l(),N=Z(n);T(N,{"aria-label":`Text alignment`,shape:`sm`,get value(){return x(t)},set value(e){_(t,e,!0)},children:(e,t)=>{var n=B(),C=Q(n);E(C,{value:`left`,"aria-label":`Align left`,title:`Align left`,children:(e,t)=>{{let t=b({size:20},z);D(e,r(()=>t,{get icon(){return R}}))}},$$slots:{default:!0}});var N=p(C,2);E(N,{value:`center`,"aria-label":`Center`,title:`Center`,children:(e,t)=>{{let t=b({size:20},F);D(e,r(()=>t,{get icon(){return P}}))}},$$slots:{default:!0}});var s=p(N,2);E(s,{value:`right`,"aria-label":`Align right`,title:`Align right`,children:(e,t)=>{{let t=b({size:20},L);D(e,r(()=>t,{get icon(){return i}}))}},$$slots:{default:!0}}),I(e,n)},$$slots:{default:!0}});var s=p(N,2);let c;C(n),v(()=>c=h(s,``,c,{"text-align":x(t)})),I(e,n)}},{title:`Equal widths`,description:"Buttons are as wide as their content. To make them all as wide as the widest, give the group `inline-grid auto-cols-fr grid-flow-col`; with `grid` and a width instead, they share the width equally.",source:`<script lang="ts">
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
`,component:function(e){let t=S(`medium`),n=S(`week`);var N=u(),s=Z(N);T(s,{"aria-label":`Priority`,class:`inline-grid auto-cols-fr grid-flow-col`,get value(){return x(t)},set value(e){_(t,e,!0)},children:(e,t)=>{var n=H(),C=Q(n);E(C,{value:`low`,children:(e,t)=>{c();var n=V(`Low`);I(e,n)},$$slots:{default:!0}});var N=p(C,2);E(N,{value:`medium`,children:(e,t)=>{c();var n=V(`Medium`);I(e,n)},$$slots:{default:!0}});var s=p(N,2);E(s,{value:`high`,children:(e,t)=>{c();var n=V(`High`);I(e,n)},$$slots:{default:!0}}),I(e,n)},$$slots:{default:!0}});var W=p(s,2);T(W,{"aria-label":`Period`,class:`grid w-full auto-cols-fr grid-flow-col`,get value(){return x(n)},set value(e){_(n,e,!0)},children:(e,t)=>{var n=U(),C=Q(n);E(C,{value:`day`,children:(e,t)=>{c();var n=V(`Day`);I(e,n)},$$slots:{default:!0}});var N=p(C,2);E(N,{value:`week`,children:(e,t)=>{c();var n=V(`Week`);I(e,n)},$$slots:{default:!0}});var s=p(N,2);E(s,{value:`month`,children:(e,t)=>{c();var n=V(`Month`);I(e,n)},$$slots:{default:!0}});var W=p(s,2);E(W,{value:`year`,children:(e,t)=>{c();var n=V(`Year`);I(e,n)},$$slots:{default:!0}}),I(e,n)},$$slots:{default:!0}}),C(N),I(e,N)}},{title:`In a form`,description:"With a `name`, the group submits its value with a form, like radio buttons.",source:`<script lang="ts">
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
`,component:function(e,s){let g=n();m(s,!0);let h=S(void 0);var y=K(),b=Z(y),r=p(b,2);T(r,{name:`billing`,value:`monthly`,get"aria-labelledby"(){return`${g}-billing`},children:(e,t)=>{var n=G(),C=Q(n);E(C,{value:`monthly`,children:(e,t)=>{c();var n=V(`Monthly`);I(e,n)},$$slots:{default:!0}});var N=p(C,2);E(N,{value:`yearly`,children:(e,t)=>{c();var n=V(`Yearly`);I(e,n)},$$slots:{default:!0}}),I(e,n)},$$slots:{default:!0}});var D=p(r,2);O(D,{type:`submit`,variant:`filled`,children:(e,t)=>{c();var n=V(`Continue`);I(e,n)},$$slots:{default:!0}});var k=p(D,2),A=t(k,!0);C(y),v(()=>{f(b,`id`,`${g}-billing`),N(A,x(h)?`Submitted billing=${x(h)}`:`Not submitted yet`)}),W(`submit`,y,e=>{e.preventDefault(),_(h,new FormData(e.currentTarget).get(`billing`)?.toString(),!0)}),I(e,y),w()}}],accessibility:["A button group is a `radiogroup` of native radio buttons. Tab moves into the group once, onto the chosen button, and the arrow keys move between buttons and choose them.","Name the group with `aria-label` or `aria-labelledby`. A button is named by its content, or by its own `aria-label` when it shows only an icon.",`The chosen button fills with the group's color and its corners round fully, so it stands out by shape as well as color.`,`Focus draws the same outline as a Button, above the neighboring buttons.`],api:[{name:`ButtonGroup`,rows:[{name:`value`,type:`T`,description:`Bindable. The chosen button's value.`},{name:`onChange`,type:`(value: T) => void`,description:`Called when someone chooses a button.`},{name:`name`,type:`string`,description:`The name the value submits under in a form. Without it, the group has a generated name.`},{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined"`,default:`"filled"`,description:`How the buttons look until they're chosen, as Material 3's toggle buttons: filled ones sit on a neutral container, the others look like a Button of that variant.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:'The color the chosen button fills with, `plain` filling with the inverse surface. Each variant defaults to Material 3\'s: `"secondary"` for tonal, `"plain"` for outlined, and `"primary"` for the rest.'},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The row height: 32, 40, 48, 56 or 64 pixels, the same as a Button of that size.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding at the group's two ends. The corners between buttons are small, and the chosen button is always fully round.`},{name:`orientation`,type:`"horizontal" | "vertical"`,default:`"horizontal"`,description:`Whether the buttons sit in a row or a column. In a column, each is as wide as the widest.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The group's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the group.`}],note:"Every other attribute, event handler and attachment passes through to the group's `<div>`."},{name:`ToggleButton`,rows:[{name:`value`,type:`T`,description:`The value the group takes when this button is chosen.`},{name:`children`,type:`Snippet`,description:`The button's content.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The button's radio `<input>`."},{name:`class`,type:`ClassValue`,description:"Classes for the visible button, a `<label>` around the radio. Your classes override the button's."}],note:"Every other attribute, event handler and attachment passes through to the radio `<input>`, including `disabled`, `aria-label` and `title`."}]};export{o as n,a as r,$ as t};