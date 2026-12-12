import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Et as r,F as i,R as a,Tt as o,U as s,bt as c,dt as l,et as u,ft as d,it as f,k as p,mt as m,nt as h,pt as g,rt as _,tt as v,yt as y}from"./CC0BzYSy.js";import{n as b,t as x,u as S}from"./G-hWaA5E.js";import{t as C}from"./DEHY0rhy.js";import{t as w}from"./BZAuY56F.js";var T=n(`<div class="flex w-full max-w-sm items-center gap-3"><span class="flex-1 text-sm">Search shortcut</span> <span class="text-sm text-m3-on-surface-variant" aria-live="polite"><!></span> <!></div>`);function E(e,n){c(n,!0);let u=[`Alt`,`Control`,`Meta`,`Shift`],v=m(_(new S({key:`k`,mod:!0}))),w=m(!1);function E(e){u.includes(e.key)||(e.preventDefault(),e.stopImmediatePropagation(),e.key!==`Escape`&&g(v,S.fromEvent(e),!0),g(w,!1))}d(()=>{if(f(w))return x.on(`keydown`,E)});var D=T(),O=h(t(D),2),k=t(O),A=e=>{var t=s(`Press keys…`);a(e,t)},j=e=>{C(e,{get shortcut(){return f(v)}})};p(k,e=>{f(w)?e(A):e(j,-1)}),r(O);var M=h(O,2);b(M,{variant:`outlined`,onclick:()=>g(w,!f(w)),children:(e,t)=>{o();var n=s();l(()=>i(n,f(w)?`Cancel`:`Change`)),a(e,n)},$$slots:{default:!0}}),r(D),a(e,D),y()}var D=n(`Send <!>`,1),O=n(`<div class="flex w-full max-w-md flex-col gap-2"><!> <div class="flex items-center justify-between gap-2"><p class="text-sm" aria-live="polite"> </p> <!></div></div>`);function k(e,n){c(n,!0);let s=new S({key:`Enter`,mod:!0}),d=m(``),p=m(``);function _(){g(p,f(d),!0),g(d,``)}var x=O(),T=t(x);w(T,{"aria-label":`Message`,placeholder:`Write a message`,onkeydown:e=>{s.matches(e)&&(e.preventDefault(),_())},get value(){return f(d)},set value(e){g(d,e,!0)}});var E=h(T,2),k=t(E),A=v(k,!0),j=h(k,2);b(j,{variant:`filled`,onclick:_,children:(e,t)=>{o();var n=D(),r=h(u(n));C(r,{get shortcut(){return s}}),a(e,n)},$$slots:{default:!0}}),r(E),r(x),l(()=>i(A,f(p)&&`Sent: ${f(p)}`)),a(e,x),y()}var A=`<script lang="ts">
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
`,j=`<script lang="ts">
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
`,M=e({docs:()=>N}),N={intro:"A `Shortcut` is a key combination. It matches keyboard events and shows itself the way each platform writes it, and `ShortcutHint` displays it as keys. Use `mod` for the primary modifier: ⌘ on Apple devices and Ctrl everywhere else.",examples:[{title:`Handling a shortcut`,description:"`matches` checks a keyboard event, so a component can handle its own shortcuts in `onkeydown`. Show the shortcut next to the control it triggers so people can discover it.",source:j,component:k},{title:`Recording a shortcut`,description:"`Shortcut.fromEvent` turns a key press into a shortcut, for settings that let people choose their own. Escape cancels.",source:A,component:E}],accessibility:["`ShortcutHint` renders `<kbd>` keys that are hidden from screen readers, plus visually hidden text like “Command+K” or “Ctrl+K”, so the keys are read by name rather than as symbols.","Prefer shortcuts with a modifier. Single-key shortcuts like `?` collide with typing and with screen reader keys, so WCAG asks that people can turn them off or that they work only while the relevant control has focus. The Command Palette skips them while someone is typing in a field.","Use `mod` rather than `meta` for app shortcuts. On Windows and Linux, `meta` is the Windows key, which the operating system reserves.",'Letters match whatever their case. When a key types a character outside ASCII, like Option+L (¬) on a Mac or Ctrl+K on a Russian layout, the physical key is matched instead. For shifted symbols, give the symbol and `shift`, like `{ key: "?", shift: true }`.'],api:[{name:`Shortcut`,rows:[{name:`key`,type:`string`,description:`The key's KeyboardEvent.key value, like k, ?, Enter or ArrowUp.`},{name:`mod`,type:`boolean`,default:`false`,description:`⌘ on Apple devices and Ctrl everywhere else.`},{name:`ctrl`,type:`boolean`,default:`false`,description:`Control.`},{name:`alt`,type:`boolean`,default:`false`,description:`Alt, or Option on Apple devices.`},{name:`shift`,type:`boolean`,default:`false`,description:`Shift.`},{name:`meta`,type:`boolean`,default:`false`,description:`⌘ on Apple devices and the Windows key elsewhere.`}]},{name:`Methods`,rows:[{name:`matches`,type:`(event: KeyboardEvent) => boolean`,description:`Whether a key press is this shortcut.`},{name:`equals`,type:`(other: Shortcut) => boolean`,description:`Whether two shortcuts are the same keys on this platform.`},{name:`keys`,type:`() => string[]`,description:`The keys to display, like ["⌘", "K"] or ["Ctrl", "K"].`},{name:`toString`,type:`() => string`,description:`The shortcut as text, like Command+K or Ctrl+K.`},{name:`Shortcut.fromEvent`,type:`(event: KeyboardEvent) => Shortcut`,description:`The shortcut a key press makes.`},{name:`Shortcut.isChar`,type:`(event: KeyboardEvent) => boolean`,description:`Whether a key press types a character, with no Ctrl, Alt or ⌘.`},{name:`Shortcut.ENTER, ESCAPE, …`,type:`Shortcut`,description:`Common keys: ARROW_UP, ARROW_DOWN, ARROW_LEFT, ARROW_RIGHT, HOME, END, ENTER, ESCAPE, SPACE, TAB_FORWARD and TAB_BACKWARD.`}]},{name:`ShortcutHint`,rows:[{name:`shortcut`,type:`Shortcut`,description:`The shortcut to show.`},{name:`el`,type:`HTMLElement`,description:`Bindable. The outer <kbd>.`}],note:'Other attributes are passed to the outer `<kbd>`. Keys inherit the font size, so set `class="text-base"` to make them larger.'}],examplesNote:`For shortcuts that work anywhere in the app, register them as actions with the [Command Palette](/command).`};export{M as n,N as t};