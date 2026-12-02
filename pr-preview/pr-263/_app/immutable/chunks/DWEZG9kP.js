import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,St as i,Tt as a,bt as o,d as s,lt as c,n as l,ot as u,r as d,xt as f,yt as p}from"./D64341MQ.js";import{c as m,n as h,r as g}from"./Cu2MsOBp.js";import{t as _}from"./Dh_g0bEq.js";import{t as v}from"./D5JAeLMS.js";import{t as y}from"./BBhfX_hH.js";import{n as b,r as x}from"./CZBaCoS3.js";var S={name:`info`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 16v-4`}],[`path`,{d:`M12 8h.01`}]]};S.node;var C=new Set([`$$slots`,`$$events`,`$$legacy`]);function w(e,t){let n=l(t,C);b(e,d(()=>n,{get icon(){return S}}))}var T=r(`<span class="flex items-center gap-2">Send now <!></span>`),E=r(`<div class="flex flex-wrap items-center gap-2"><!> <!> <!></div>`);function D(e,r){o(r,!0);let a=new m({key:`Enter`,shift:!0});var s=E(),l=u(s);h(l,{get icon(){return v},variant:`plain`,tooltip:`Copy link`});var d=c(l,2);h(d,{variant:`tonal`,tooltip:`Saves a copy you can edit`,children:(e,r)=>{f();var i=n(`Duplicate`);t(e,i)},$$slots:{default:!0}});var g=c(d,2);h(g,{get icon(){return y},variant:`filled`,tooltip:e=>{var n=T(),r=c(u(n));_(r,{get shortcut(){return a}}),i(n),t(e,n)},children:(e,r)=>{f();var i=n(`Send`);t(e,i)},$$slots:{tooltip:!0,default:!0}}),i(s),t(e,s),p()}var O=r(`<p class="max-w-56">Points measure effort, not time. <!></p>`),k=r(`<div class="flex items-center gap-1 text-sm">Estimate: 5 points <!></div>`);function A(e){var r=k(),o=c(u(r));g(o,{click:!0,rich:!0,placement:`bottom-start`,trigger:(e,t=a)=>{h(e,d(t,{get icon(){return w},variant:`plain`,size:`xs`,"aria-label":`About estimates`}))},children:(e,r)=>{var a=O(),o=c(u(a));x(o,{href:`https://en.wikipedia.org/wiki/Story_point`,children:(e,r)=>{f();var i=n(`Read about story points`);t(e,i)},$$slots:{default:!0}}),i(a),t(e,a)},$$slots:{trigger:!0,default:!0}}),i(r),t(e,r)}var j=r(`<button>3–5 business days</button>`),M=r(`<p class="text-sm">Shipping takes <!> after your order is confirmed.</p>`);function N(e){var r=M(),o=c(u(r));g(o,{trigger:(e,n=a)=>{var r=j();s(r,()=>({...n(),type:`button`,class:`cursor-help underline decoration-dotted underline-offset-4`})),t(e,r)},children:(e,r)=>{f();var i=n(`Monday to Friday, excluding public holidays`);t(e,i)},$$slots:{trigger:!0,default:!0}}),f(),i(r),t(e,r)}var P=`<script lang="ts">
  import { Button, Shortcut, ShortcutHint } from "#lib/index.js";
  import { Copy, Send } from "@lucide/svelte";

  const send = new Shortcut({ key: "Enter", shift: true });
<\/script>

<div class="flex flex-wrap items-center gap-2">
  <Button icon={Copy} variant="plain" tooltip="Copy link" />
  <Button variant="tonal" tooltip="Saves a copy you can edit">Duplicate</Button>
  <Button icon={Send} variant="filled">
    Send
    {#snippet tooltip()}
      <span class="flex items-center gap-2">
        Send now
        <ShortcutHint shortcut={send} />
      </span>
    {/snippet}
  </Button>
</div>
`,F=`<script lang="ts">
  import { Button, Link, Tooltip } from "#lib/index.js";
  import { Info } from "@lucide/svelte";
<\/script>

<div class="flex items-center gap-1 text-sm">
  Estimate: 5 points
  <Tooltip click rich placement="bottom-start">
    {#snippet trigger(props)}
      <Button
        {...props}
        icon={Info}
        variant="plain"
        size="xs"
        aria-label="About estimates"
      />
    {/snippet}
    <p class="max-w-56">
      Points measure effort, not time.
      <Link href="https://en.wikipedia.org/wiki/Story_point">
        Read about story points
      </Link>
    </p>
  </Tooltip>
</div>
`,I=`<script lang="ts">
  import { Tooltip } from "#lib/index.js";
<\/script>

<p class="text-sm">
  Shipping takes
  <Tooltip>
    {#snippet trigger(props)}
      <button
        {...props}
        type="button"
        class="cursor-help underline decoration-dotted underline-offset-4"
      >
        3–5 business days
      </button>
    {/snippet}
    Monday to Friday, excluding public holidays
  </Tooltip>
  after your order is confirmed.
</p>
`,L=e({docs:()=>R}),R={intro:"Tooltips show a short label or description when someone hovers over or focuses an element. Buttons take one directly with their `tooltip` prop.",examples:[{title:`Buttons`,description:"A string `tooltip` names an icon-only button and describes a button with a label. A snippet `tooltip` can hold richer content.",source:P,component:D},{title:`Any element`,description:"The `trigger` snippet receives props to spread on any element. Use one that takes keyboard focus, like a `<button>`, so keyboard users can reach the tooltip too.",source:I,component:N},{title:`Click to show`,description:"With `click`, the trigger toggles the tooltip like a disclosure, with `aria-expanded`, and its content comes next in the tab order, so it can hold a link.",source:F,component:A}],accessibility:["A tooltip shows after a short delay when the pointer rests on its trigger, and right away when the trigger gets keyboard focus. While it's open, the trigger's `aria-describedby` points at it.",`The pointer can move onto a tooltip without it closing, and Escape closes it, as WCAG's Content on Hover or Focus requires.`,`Hover works with a mouse or pen on any device, including touchscreen laptops; on touch, a long press shows it.`,"Hover tooltips can't be reached with the keyboard, so keep their content to text. For links or actions, use `click`, or a Popover."],api:[{rows:[{name:`trigger`,type:`Snippet<[TooltipTriggerProps]>`,description:`The element the tooltip belongs to. Spread the props it receives onto that element.`},{name:`children`,type:`Snippet`,description:`The tooltip's content.`},{name:`click`,type:`boolean`,default:`false`,description:`Show and hide on click instead of hover and focus, like a disclosure.`},{name:`rich`,type:`boolean`,default:`false`,description:`A larger surface for more than a short label.`},{name:`delay`,type:`number`,default:`500`,description:`Milliseconds the pointer rests before it shows.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"top"`,description:`Where the tooltip goes. It flips to stay on screen.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the tooltip is showing.`},{name:`anchorEl`,type:`HTMLElement`,description:`The element to sit next to when there's no trigger snippet; show and hide it yourself with show(), hide() and cancel().`},{name:`class`,type:`ClassValue`,description:`Classes for the tooltip.`}],note:"Tooltip takes every Popover prop. Every other attribute passes through to the tooltip's `<div>`."}]};export{L as n,R as t};