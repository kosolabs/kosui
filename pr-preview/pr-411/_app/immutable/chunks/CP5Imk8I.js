import{n as e}from"./BLXQ4ufn.js";import{$ as b,B as n,Ct as f,Et as i,Ot as a,R as o,St as s,U as c,kt as l,n as p,nt as m,r,u}from"./DJf6i8BK.js";import{d,n as h,r as g}from"./_iRIJbyT.js";import{t}from"./B6ILuesz.js";import{n as v}from"./BihO_jfe.js";import{t as y}from"./DnLzbdjK.js";import{_}from"./RPo_I9yO.js";import{t as x}from"./DZcdsECa.js";var S={name:`info`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`}],[`path`,{d:`M12 16v-4`}],[`path`,{d:`M12 8h.01`}]]};S.node;var C=new Set([`$$slots`,`$$events`,`$$legacy`]);function w(e,b){let n=p(b,C);x(e,r(()=>n,{get icon(){return S}}))}var T=n(`<span class="flex items-center gap-2">Send now <!></span>`),E=n(`<div class="flex flex-wrap items-center gap-2"><!> <!> <!></div>`),D=n(`<p class="max-w-56">Points measure effort, not time. <!></p>`),O=n(`<div class="flex items-center gap-1 text-sm">Estimate: 5 points <!></div>`),k=n(`<button>3–5 business days</button>`),A=n(`<p class="text-sm">Shipping takes <!> after your order is confirmed.</p>`),j=e({docs:()=>M}),M={intro:"Tooltips show a short label or description when someone hovers over or focuses an element. Buttons take one directly with their `tooltip` prop.",examples:[{title:`Buttons`,description:"A string `tooltip` names an icon-only button and describes a button with a label. A snippet `tooltip` can hold richer content.",source:`<script lang="ts">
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
`,component:function(e,n){f(n,!0);let i=new d({key:`Enter`,shift:!0});var p=E(),r=b(p);h(r,{get icon(){return v},variant:`plain`,tooltip:`Copy link`});var u=m(r,2);h(u,{variant:`tonal`,tooltip:`Saves a copy you can edit`,children:(e,b)=>{a();var n=c(`Duplicate`);o(e,n)},$$slots:{default:!0}});var g=m(u,2);h(g,{get icon(){return y},variant:`filled`,tooltip:e=>{var n=T(),f=m(b(n));t(f,{get shortcut(){return i}}),l(n),o(e,n)},children:(e,b)=>{a();var n=c(`Send`);o(e,n)},$$slots:{tooltip:!0,default:!0}}),l(p),o(e,p),s()}},{title:`Any element`,description:"The `trigger` snippet receives props to spread on any element. Use one that takes keyboard focus, like a `<button>`, so keyboard users can reach the tooltip too.",source:`<script lang="ts">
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
`,component:function(e){var n=A(),f=m(b(n));g(f,{trigger:(e,b=i)=>{var n=k();u(n,()=>({...b(),type:`button`,class:`cursor-help underline decoration-dotted underline-offset-4`})),o(e,n)},children:(e,b)=>{a();var n=c(`Monday to Friday, excluding public holidays`);o(e,n)},$$slots:{trigger:!0,default:!0}}),a(),l(n),o(e,n)}},{title:`Click to show`,description:"With `click`, the trigger toggles the tooltip like a disclosure, with `aria-expanded`, and its content comes next in the tab order, so it can hold a link.",source:`<script lang="ts">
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
`,component:function(e){var n=O(),f=m(b(n));g(f,{click:!0,rich:!0,placement:`bottom-start`,trigger:(e,b=i)=>{h(e,r(b,{get icon(){return w},variant:`plain`,size:`xs`,"aria-label":`About estimates`}))},children:(e,n)=>{var f=D(),i=m(b(f));_(i,{href:`https://en.wikipedia.org/wiki/Story_point`,children:(e,b)=>{a();var n=c(`Read about story points`);o(e,n)},$$slots:{default:!0}}),l(f),o(e,f)},$$slots:{trigger:!0,default:!0}}),l(n),o(e,n)}}],accessibility:["A tooltip shows after a short delay when the pointer rests on its trigger, and right away when the trigger gets keyboard focus. While it's open, the trigger's `aria-describedby` points at it.",`The pointer can move onto a tooltip without it closing, and Escape closes it, as WCAG's Content on Hover or Focus requires.`,`Hover works with a mouse or pen on any device, including touchscreen laptops; on touch, a long press shows it.`,"Hover tooltips can't be reached with the keyboard, so keep their content to text. For links or actions, use `click`, or a Popover."],api:[{rows:[{name:`trigger`,type:`Snippet<[TooltipTriggerProps]>`,description:`The element the tooltip belongs to. Spread the props it receives onto that element.`},{name:`children`,type:`Snippet`,description:`The tooltip's content.`},{name:`click`,type:`boolean`,default:`false`,description:`Show and hide on click instead of hover and focus, like a disclosure.`},{name:`rich`,type:`boolean`,default:`false`,description:`A larger surface for more than a short label.`},{name:`delay`,type:`number`,default:`500`,description:`Milliseconds the pointer rests before it shows.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"top"`,description:`Where the tooltip goes. It flips to stay on screen.`},{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the tooltip is showing.`},{name:`anchorEl`,type:`HTMLElement`,description:`The element to sit next to when there's no trigger snippet; show and hide it yourself with show(), hide() and cancel().`},{name:`class`,type:`ClassValue`,description:`Classes for the tooltip.`}],note:"Tooltip takes every Popover prop. Every other attribute passes through to the tooltip's `<div>`."}]};export{j as n,M as t};