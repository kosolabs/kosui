import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,Et as i,F as a,R as o,U as s,bt as c,dt as l,et as u,ft as d,ht as f,it as p,k as m,mt as h,nt as g,rt as _,tt as v,xt as y}from"./DaaopOMg.js";import{n as b,t as x,u as S}from"./Dtu5FW1l.js";import{t as C}from"./DpoHMmwf.js";import{t as w}from"./jQLJeQfm.js";var T=n(`<div class="flex w-full max-w-sm items-center gap-3"><span class="flex-1 text-sm">Search shortcut</span> <span class="text-sm text-m3-on-surface-variant" aria-live="polite"><!></span> <!></div>`);function E(e,n){y(n,!0);let u=[`Alt`,`Control`,`Meta`,`Shift`],v=f(_(new S({key:`k`,mod:!0}))),w=f(!1);function E(e){u.includes(e.key)||(e.preventDefault(),e.stopImmediatePropagation(),e.key!==`Escape`&&h(v,S.fromEvent(e),!0),h(w,!1))}d(()=>{if(p(w))return x.on(`keydown`,E)});var D=T(),O=g(t(D),2),k=t(O),A=e=>{var t=s(`Press keys…`);o(e,t)},j=e=>{C(e,{get shortcut(){return p(v)}})};m(k,e=>{p(w)?e(A):e(j,-1)}),r(O);var M=g(O,2);b(M,{variant:`outlined`,onclick:()=>h(w,!p(w)),children:(e,t)=>{i();var n=s();l(()=>a(n,p(w)?`Cancel`:`Change`)),o(e,n)},$$slots:{default:!0}}),r(D),o(e,D),c()}var D=n(`Send <!>`,1),O=n(`<div class="flex w-full max-w-md flex-col gap-2"><!> <div class="flex items-center justify-between gap-2"><p class="text-sm" aria-live="polite"> </p> <!></div></div>`);function k(e,n){y(n,!0);let s=new S({key:`Enter`,mod:!0}),d=f(``),m=f(``);function _(){h(m,p(d),!0),h(d,``)}var x=O(),T=t(x);w(T,{"aria-label":`Message`,placeholder:`Write a message`,onkeydown:e=>{s.matches(e)&&(e.preventDefault(),_())},get value(){return p(d)},set value(e){h(d,e,!0)}});var E=g(T,2),k=t(E),A=v(k,!0),j=g(k,2);b(j,{variant:`filled`,onclick:_,children:(e,t)=>{i();var n=D(),r=g(u(n));C(r,{get shortcut(){return s}}),o(e,n)},$$slots:{default:!0}}),r(E),r(x),l(()=>a(A,p(m)&&`Sent: ${p(m)}`)),o(e,x),c()}var A=`<script lang="ts">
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