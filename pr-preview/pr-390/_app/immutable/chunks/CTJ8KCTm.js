import{n}from"./BLXQ4ufn.js";import{$ as v,Dt as e,Et as r,H as i,L as a,P as _,Q as s,V as c,et as l,mt as u,pt as d,rt as f,tt as p,ut as m,z as h}from"./Cbzvd-rd.js";import{n as g,o}from"./B8bGonwP.js";import{t}from"./JnvjQUwe.js";import{t as y}from"./DxZZdrHd.js";var b=h(`<label class="flex items-center justify-between gap-6">Show done tasks <!></label> <label class="flex items-center justify-between gap-6">Show archived tasks <!></label>`,1),x=h(`<div class="flex flex-col items-center gap-3"><!> <!> <p class="text-sm"> </p></div>`),S=n({docs:()=>C}),C={intro:`Popovers float content next to the element that opened it, above the rest of the page. Tooltip, Menu and Autocomplete are built on Popover; use it directly for anything else, like a small panel of settings.`,examples:[{title:`Settings panel`,description:'For interactive content, give the popover `role="dialog"` and a name, and give its trigger `aria-expanded` and `aria-controls`. Escape closes it and returns focus to the trigger, and a click outside closes it.',source:`<script lang="ts">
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
`,component:function(n){let h=c(),S=u(!1),C=u(void 0),w=u(!0),T=u(!1);var E=x(),D=s(E);g(D,{get icon(){return y},get"aria-expanded"(){return f(S)},get"aria-controls"(){return`${h}-panel`},onclick:()=>d(S,!f(S)),get el(){return f(C)},set el(n){d(C,n,!0)},children:(n,v)=>{r();var e=i(`View options`);a(n,e)},$$slots:{default:!0}});var O=p(D,2);o(O,{get anchorEl(){return f(C)},get id(){return`${h}-panel`},placement:`bottom-start`,role:`dialog`,"aria-label":`View options`,class:`flex flex-col gap-3 rounded-md border bg-m3-surface-container p-4 text-sm shadow`,get open(){return f(S)},set open(n){d(S,n,!0)},children:(n,r)=>{var i=b(),_=v(i),c=p(s(_));t(c,{get checked(){return f(w)},set checked(n){d(w,n,!0)}}),e(_);var l=p(_,2),u=p(s(l));t(u,{get checked(){return f(T)},set checked(n){d(T,n,!0)}}),e(l),a(n,i)},$$slots:{default:!0}});var k=p(O,2),A=l(k);e(E),m(()=>_(A,`Showing ${f(w)?`done`:`no done`} and ${f(T)?`archived`:`no archived`} tasks`)),a(n,E)}}],accessibility:[`Popover renders in the browser's top layer with the Popover API, so it sits above everything without moving in the DOM. Place it right after its trigger, so it comes next in the tab order.`,"Popover adds no role. Give it one that matches its content: `dialog` for a panel of controls, or use Tooltip, Menu or Autocomplete, which set their own.",'Escape closes the most recently opened popover and moves focus back to its anchor. Clicking outside the popover and its anchor closes it, and that click goes no further, so it can\'t also press whatever is underneath. The exceptions are tooltips, and clicks inside the `role="toolbar"` that holds the anchor: those carry on as usual, so one click on another toolbar button both closes the popover and presses that button.',`Popovers don't animate when reduced motion is requested.`],api:[{rows:[{name:`open`,type:`boolean`,default:`false`,description:`Bindable. Whether the popover is showing. Escape and clicks outside set it to false.`},{name:`anchorEl`,type:`HTMLElement`,description:`The element the popover sits next to, and gets focus back on Escape.`},{name:`placement`,type:`"top" | "right" | "bottom" | "left", optionally with "-start" or "-end"`,default:`"top"`,description:`Where the popover goes, positioned with CSS anchor positioning. It flips to the other side and shifts along the edge to stay on screen.`},{name:`onKeydownWhileOpen`,type:`(event: KeyboardEvent) => void`,description:`Called for every key pressed anywhere while the popover is open, for keyboard navigation like a menu's.`},{name:`el`,type:`HTMLDivElement`,description:"Bindable. The popover's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the popover. It has no styles of its own beyond the browser's.`},{name:`children`,type:`Snippet`,description:`The popover's content.`}],note:"Every other attribute, event handler and attachment passes through to the popover's `<div>`, and clicks inside it bubble like any other element's."}]};export{S as n,C as t};