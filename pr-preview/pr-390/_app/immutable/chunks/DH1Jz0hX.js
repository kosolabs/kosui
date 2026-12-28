import{n as e}from"./BLXQ4ufn.js";import{$ as S,Dt as x,Et as r,H as i,L as a,O,P as s,Q as c,bt as l,dt as u,et as b,mt as f,nt as p,pt as m,rt as h,tt as g,ut as _,xt as v,z as y}from"./Cbzvd-rd.js";import{d,n,t}from"./B8bGonwP.js";import{t as C}from"./DS7ahujN.js";import{t as w}from"./DJ68RLRM.js";var T=y(`<div class="flex w-full max-w-sm items-center gap-3"><span class="flex-1 text-sm">Search shortcut</span> <span class="text-sm text-m3-on-surface-variant" aria-live="polite"><!></span> <!></div>`),E=y(`Send <!>`,1),D=y(`<div class="flex w-full max-w-md flex-col gap-2"><!> <div class="flex items-center justify-between gap-2"><p class="text-sm" aria-live="polite"> </p> <!></div></div>`),o=e({docs:()=>k}),k={intro:"A `Shortcut` is a key combination. It matches keyboard events and shows itself the way each platform writes it, and `ShortcutHint` displays it as keys. Use `mod` for the primary modifier: ⌘ on Apple devices and Ctrl everywhere else.",examples:[{title:`Handling a shortcut`,description:"`matches` checks a keyboard event, so a component can handle its own shortcuts in `onkeydown`. Show the shortcut next to the control it triggers so people can discover it.",source:`<script lang="ts">
  import { Button, Shortcut, ShortcutHint, Textarea } from "#lib/index.js";

  const send = new Shortcut({ key: "Enter", mod: true });
  let message = $state("");
  let sent = $state("");

  function submit() {
    sent = message;
    message = "";
  }
<\/script>

<div class="flex w-full max-w-md flex-col gap-2">
  <Textarea
    bind:value={message}
    aria-label="Message"
    placeholder="Write a message"
    onkeydown={(event) => {
      if (send.matches(event)) {
        event.preventDefault();
        submit();
      }
    }}
  />
  <div class="flex items-center justify-between gap-2">
    <p class="text-sm" aria-live="polite">{sent && \`Sent: \${sent}\`}</p>
    <Button variant="filled" onclick={submit}>
      Send <ShortcutHint shortcut={send} />
    </Button>
  </div>
</div>
`,component:function(e,i){v(i,!0);let O=new d({key:`Enter`,mod:!0}),u=f(``),p=f(``);function y(){m(p,h(u),!0),m(u,``)}var t=D(),T=c(t);w(T,{"aria-label":`Message`,placeholder:`Write a message`,onkeydown:e=>{O.matches(e)&&(e.preventDefault(),y())},get value(){return h(u)},set value(e){m(u,e,!0)}});var o=g(T,2),k=c(o),A=b(k,!0),j=g(k,2);n(j,{variant:`filled`,onclick:y,children:(e,x)=>{r();var i=E(),s=g(S(i));C(s,{get shortcut(){return O}}),a(e,i)},$$slots:{default:!0}}),x(o),x(t),_(()=>s(A,h(p)&&`Sent: ${h(p)}`)),a(e,t),l()}},{title:`Recording a shortcut`,description:"`Shortcut.fromEvent` turns a key press into a shortcut, for settings that let people choose their own. Escape cancels.",source:`<script lang="ts">
  import { Button, events, Shortcut, ShortcutHint } from "#lib/index.js";

  const MODIFIERS = ["Alt", "Control", "Meta", "Shift"];

  let shortcut = $state(new Shortcut({ key: "k", mod: true }));
  let recording = $state(false);

  function onkeydown(event: KeyboardEvent) {
    if (MODIFIERS.includes(event.key)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (event.key !== "Escape") {
      shortcut = Shortcut.fromEvent(event);
    }
    recording = false;
  }

  $effect(() => {
    if (recording) return events.on("keydown", onkeydown);
  });
<\/script>

<div class="flex w-full max-w-sm items-center gap-3">
  <span class="flex-1 text-sm">Search shortcut</span>
  <span class="text-sm text-m3-on-surface-variant" aria-live="polite">
    {#if recording}
      Press keys…
    {:else}
      <ShortcutHint {shortcut} />
    {/if}
  </span>
  <Button variant="outlined" onclick={() => (recording = !recording)}>
    {recording ? "Cancel" : "Change"}
  </Button>
</div>
`,component:function(e,S){v(S,!0);let b=[`Alt`,`Control`,`Meta`,`Shift`],y=f(p(new d({key:`k`,mod:!0}))),w=f(!1);function E(e){b.includes(e.key)||(e.preventDefault(),e.stopImmediatePropagation(),e.key!==`Escape`&&m(y,d.fromEvent(e),!0),m(w,!1))}u(()=>{if(h(w))return t.on(`keydown`,E)});var D=T(),o=g(c(D),2),k=c(o),A=e=>{var S=i(`Press keys…`);a(e,S)},j=e=>{C(e,{get shortcut(){return h(y)}})};O(k,e=>{h(w)?e(A):e(j,-1)}),x(o);var M=g(o,2);n(M,{variant:`outlined`,onclick:()=>m(w,!h(w)),children:(e,S)=>{r();var x=i();_(()=>s(x,h(w)?`Cancel`:`Change`)),a(e,x)},$$slots:{default:!0}}),x(D),a(e,D),l()}}],accessibility:["`ShortcutHint` renders `<kbd>` keys that are hidden from screen readers, plus visually hidden text like “Command+K” or “Ctrl+K”, so the keys are read by name rather than as symbols.","Prefer shortcuts with a modifier. Single-key shortcuts like `?` collide with typing and with screen reader keys, so WCAG asks that people can turn them off or that they work only while the relevant control has focus. The Command Palette skips them while someone is typing in a field.","Use `mod` rather than `meta` for app shortcuts. On Windows and Linux, `meta` is the Windows key, which the operating system reserves.",'Letters match whatever their case. When a key types a character outside ASCII, like Option+L (¬) on a Mac or Ctrl+K on a Russian layout, the physical key is matched instead. For shifted symbols, give the symbol and `shift`, like `{ key: "?", shift: true }`.'],api:[{name:`Shortcut`,rows:[{name:`key`,type:`string`,description:`The key's KeyboardEvent.key value, like k, ?, Enter or ArrowUp.`},{name:`mod`,type:`boolean`,default:`false`,description:`⌘ on Apple devices and Ctrl everywhere else.`},{name:`ctrl`,type:`boolean`,default:`false`,description:`Control.`},{name:`alt`,type:`boolean`,default:`false`,description:`Alt, or Option on Apple devices.`},{name:`shift`,type:`boolean`,default:`false`,description:`Shift.`},{name:`meta`,type:`boolean`,default:`false`,description:`⌘ on Apple devices and the Windows key elsewhere.`}]},{name:`Methods`,rows:[{name:`matches`,type:`(event: KeyboardEvent) => boolean`,description:`Whether a key press is this shortcut.`},{name:`equals`,type:`(other: Shortcut) => boolean`,description:`Whether two shortcuts are the same keys on this platform.`},{name:`keys`,type:`() => string[]`,description:`The keys to display, like ["⌘", "K"] or ["Ctrl", "K"].`},{name:`toString`,type:`() => string`,description:`The shortcut as text, like Command+K or Ctrl+K.`},{name:`Shortcut.fromEvent`,type:`(event: KeyboardEvent) => Shortcut`,description:`The shortcut a key press makes.`},{name:`Shortcut.isChar`,type:`(event: KeyboardEvent) => boolean`,description:`Whether a key press types a character, with no Ctrl, Alt or ⌘.`},{name:`Shortcut.ENTER, ESCAPE, …`,type:`Shortcut`,description:`Common keys: ARROW_UP, ARROW_DOWN, ARROW_LEFT, ARROW_RIGHT, HOME, END, ENTER, ESCAPE, SPACE, TAB_FORWARD and TAB_BACKWARD.`}]},{name:`ShortcutHint`,rows:[{name:`shortcut`,type:`Shortcut`,description:`The shortcut to show.`},{name:`el`,type:`HTMLElement`,description:`Bindable. The outer <kbd>.`}],note:'Other attributes are passed to the outer `<kbd>`. Keys inherit the font size, so set `class="text-base"` to make them larger.'}],examplesNote:`For shortcuts that work anywhere in the app, register them as actions with the [Command Palette](/command).`};export{o as n,k as t};