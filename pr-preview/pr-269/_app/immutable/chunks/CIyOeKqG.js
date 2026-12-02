import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,P as i,St as a,W as o,Z as s,ct as c,dt as l,ft as u,lt as d,nt as f,ot as p,st as m,xt as h}from"./D64341MQ.js";import{i as g,n as _}from"./Cu2MsOBp.js";import{t as v}from"./7XdL249Z.js";import{t as y}from"./D1btgDca.js";var b=r(`<label class="flex items-center justify-between gap-6">Show done tasks <!></label> <label class="flex items-center justify-between gap-6">Show archived tasks <!></label>`,1),x=r(`<div class="flex flex-col items-center gap-3"><!> <!> <p class="text-sm"> </p></div>`);function S(e){let r=o(),S=u(!1),C=u(void 0),w=u(!0),T=u(!1);var E=x(),D=p(E);_(D,{get icon(){return y},get"aria-expanded"(){return s(S)},get"aria-controls"(){return`${r}-panel`},onclick:()=>l(S,!s(S)),get el(){return s(C)},set el(e){l(C,e,!0)},children:(e,r)=>{h();var i=n(`View options`);t(e,i)},$$slots:{default:!0}});var O=d(D,2);g(O,{get anchorEl(){return s(C)},get id(){return`${r}-panel`},placement:`bottom-start`,role:`dialog`,"aria-label":`View options`,class:`flex flex-col gap-3 rounded-md border bg-m3-surface-container p-4 text-sm shadow`,get open(){return s(S)},set open(e){l(S,e,!0)},children:(e,n)=>{var r=b(),i=m(r),o=d(p(i));v(o,{get checked(){return s(w)},set checked(e){l(w,e,!0)}}),a(i);var c=d(i,2),u=d(p(c));v(u,{get checked(){return s(T)},set checked(e){l(T,e,!0)}}),a(c),t(e,r)},$$slots:{default:!0}});var k=d(O,2),A=c(k);a(E),f(()=>i(A,`Showing ${s(w)?`done`:`no done`} and ${s(T)?`archived`:`no archived`} tasks`)),t(e,E)}var C=`<script lang="ts">
  import { Button, Popover, Switch } from "#lib/index.js";
  import { SlidersHorizontal } from "@lucide/svelte";

  const id = $props.id();
  let open = $state(false);
  let anchorEl: HTMLElement | undefined = $state();
  let showDone = $state(true);
  let showArchived = $state(false);
<\/script>

<div class="flex flex-col items-center gap-3">
  <Button
    bind:el={anchorEl}
    icon={SlidersHorizontal}
    aria-expanded={open}
    aria-controls="{id}-panel"
    onclick={() => (open = !open)}
  >
    View options
  </Button>
  <Popover
    bind:open
    {anchorEl}
    id="{id}-panel"
    placement="bottom-start"
    role="dialog"
    aria-label="View options"
    class="flex flex-col gap-3 rounded-md border bg-m3-surface-container p-4 text-sm shadow"
  >
    <label class="flex items-center justify-between gap-6">
      Show done tasks
      <Switch bind:checked={showDone} />
    </label>
    <label class="flex items-center justify-between gap-6">
      Show archived tasks
      <Switch bind:checked={showArchived} />
    </label>
  </Popover>
  <p class="text-sm">
    Showing {showDone ? "done" : "no done"} and {showArchived
      ? "archived"
      : "no archived"} tasks
  </p>
</div>
`,w=e({docs:()=>T}),T={intro:`Popovers float content next to the element that opened it, above the rest of the page. Tooltip, Menu and Autocomplete are built on Popover; use it directly for anything else, like a small panel of settings.`,examples:[{title:`Settings panel`,description:'For interactive content, give the popover `role="dialog"` and a name, and give its trigger `aria-expanded` and `aria-controls`. Escape closes it and returns focus to the trigger, and a click outside closes it.',source:C,component:S}],accessibility:[`Popover renders in the browser's top layer with the Popover API, so it sits above everything without moving in the DOM. Place it right after its trigger, so it comes next in the tab order.`,"Popover adds no role. Give it one that matches its content: `dialog` for a panel of controls, or use Tooltip, Menu or Autocomplete, which set their own.",`Escape closes the most recently opened popover and moves focus back to its anchor. Clicking outside the popover and its anchor closes it, and that click goes no further, so it can't also press whatever is underneath. Tooltips are the exception: a click outside one carries on as usual.`,`Popovers don't animate when reduced motion is requested.`],api:[{rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the popover is showing. Escape and clicks outside set it to false.`},{name:`anchorEl`,type:`HTMLElement`,description:`The element the popover sits next to, and gets focus back on Escape.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"top"`,description:`Where the popover goes, positioned with CSS anchor positioning. It flips to the other side and shifts along the edge to stay on screen.`},{name:`onKeydownWhileOpen`,type:`(event: KeyboardEvent) => void`,description:`Called for every key pressed anywhere while the popover is open, for keyboard navigation like a menu's.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The popover's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the popover. It has no styles of its own beyond the browser's.`},{name:`children`,type:`Snippet`,description:`The popover's content.`}],note:"Every other attribute, event handler and attachment passes through to the popover's `<div>`, and clicks inside it bubble like any other element's."}]};export{w as n,T as t};