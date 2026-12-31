import{n}from"./BLXQ4ufn.js";import{$ as v,B as e,H as r,Ot as i,P as a,R as _,U as s,dt as c,et as l,ht as u,it as d,kt as f,mt as p,nt as m,tt as h}from"./DJf6i8BK.js";import{n as g,o}from"./_iRIJbyT.js";import{t}from"./C5nnCrxM.js";import{t as y}from"./BGLOmaWi.js";var b=e(`<label class="flex items-center justify-between gap-6">Show done tasks <!></label> <label class="flex items-center justify-between gap-6">Show archived tasks <!></label>`,1),x=e(`<div class="flex flex-col items-center gap-3"><!> <!> <p class="text-sm"> </p></div>`),S=n({docs:()=>C}),C={intro:`Popovers float content next to the element that opened it, above the rest of the page. Tooltip, Menu and Autocomplete are built on Popover; use it directly for anything else, like a small panel of settings.`,examples:[{title:`Settings panel`,description:'For interactive content, give the popover `role="dialog"` and a name, and give its trigger `aria-expanded` and `aria-controls`. Escape closes it and returns focus to the trigger, and a click outside closes it.',source:`<script lang="ts">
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
`,component:function(n){let e=r(),S=u(!1),C=u(void 0),w=u(!0),T=u(!1);var E=x(),D=v(E);g(D,{get icon(){return y},get"aria-expanded"(){return d(S)},get"aria-controls"(){return`${e}-panel`},onclick:()=>p(S,!d(S)),get el(){return d(C)},set el(n){p(C,n,!0)},children:(n,v)=>{i();var e=s(`View options`);_(n,e)},$$slots:{default:!0}});var O=m(D,2);o(O,{get anchorEl(){return d(C)},get id(){return`${e}-panel`},placement:`bottom-start`,role:`dialog`,"aria-label":`View options`,class:`flex flex-col gap-3 rounded-md border bg-m3-surface-container p-4 text-sm shadow`,get open(){return d(S)},set open(n){p(S,n,!0)},children:(n,e)=>{var r=b(),i=l(r),a=m(v(i));t(a,{get checked(){return d(w)},set checked(n){p(w,n,!0)}}),f(i);var s=m(i,2),c=m(v(s));t(c,{get checked(){return d(T)},set checked(n){p(T,n,!0)}}),f(s),_(n,r)},$$slots:{default:!0}});var k=m(O,2),A=h(k);f(E),c(()=>a(A,`Showing ${d(w)?`done`:`no done`} and ${d(T)?`archived`:`no archived`} tasks`)),_(n,E)}}],accessibility:[`Popover renders in the browser's top layer with the Popover API, so it sits above everything without moving in the DOM. Place it right after its trigger, so it comes next in the tab order.`,"Popover adds no role. Give it one that matches its content: `dialog` for a panel of controls, or use Tooltip, Menu or Autocomplete, which set their own.",'Escape closes the most recently opened popover and moves focus back to its anchor. Clicking outside the popover and its anchor closes it, and that click goes no further, so it can\'t also press whatever is underneath. The exceptions are tooltips, and clicks inside the `role="toolbar"` that holds the anchor: those carry on as usual, so one click on another toolbar button both closes the popover and presses that button.',`Popovers don't animate when reduced motion is requested.`],api:[{rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the popover is showing. Escape and clicks outside set it to false.`},{name:`anchorEl`,type:`HTMLElement`,description:`The element the popover sits next to, and gets focus back on Escape.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"top"`,description:`Where the popover goes, positioned with CSS anchor positioning. It flips to the other side and shifts along the edge to stay on screen.`},{name:`onKeydownWhileOpen`,type:`(event: KeyboardEvent) => void`,description:`Called for every key pressed anywhere while the popover is open, for keyboard navigation like a menu's.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The popover's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the popover. It has no styles of its own beyond the browser's.`},{name:`children`,type:`Snippet`,description:`The popover's content.`}],note:"Every other attribute, event handler and attachment passes through to the popover's `<div>`, and clicks inside it bubble like any other element's."}]};export{S as n,C as t};