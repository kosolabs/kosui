import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,J as i,O as a,P as o,St as s,Z as c,at as l,bt as u,ct as d,dt as f,ft as p,lt as m,nt as h,ot as g,st as _,ut as v,xt as y,yt as b}from"./D64341MQ.js";import{c as x,n as S}from"./Cu2MsOBp.js";import{t as C}from"./Dh_g0bEq.js";import{t as w}from"./CQONrQCO.js";var T=r(`<div class="flex w-full max-w-sm items-center gap-3"><span class="flex-1 text-sm">Search shortcut</span> <span class="text-sm text-m3-on-surface-variant" aria-live="polite"><!></span> <!></div>`);function E(e,r){u(r,!0);let d=[`Alt`,`Control`,`Meta`,`Shift`],_=p(v(new x({key:`k`,mod:!0}))),w=p(!1);function E(e){c(w)&&!d.includes(e.key)&&(e.preventDefault(),e.key!==`Escape`&&f(_,x.fromEvent(e),!0),f(w,!1))}var D=T();i(`keydown`,l,E);var O=m(g(D),2),k=g(O),A=e=>{var r=n(`Press keys…`);t(e,r)},j=e=>{C(e,{get shortcut(){return c(_)}})};a(k,e=>{c(w)?e(A):e(j,-1)}),s(O);var M=m(O,2);S(M,{variant:`outlined`,onclick:()=>f(w,!c(w)),children:(e,r)=>{y();var i=n();h(()=>o(i,c(w)?`Cancel`:`Change`)),t(e,i)},$$slots:{default:!0}}),s(D),t(e,D),b()}var D=r(`Send <!>`,1),O=r(`<div class="flex w-full max-w-md flex-col gap-2"><!> <div class="flex items-center justify-between gap-2"><p class="text-sm" aria-live="polite"> </p> <!></div></div>`);function k(e,n){u(n,!0);let r=new x({key:`Enter`,mod:!0}),i=p(``),a=p(``);function l(){f(a,c(i),!0),f(i,``)}var v=O(),T=g(v);w(T,{"aria-label":`Message`,placeholder:`Write a message`,onkeydown:e=>{r.matches(e)&&(e.preventDefault(),l())},get value(){return c(i)},set value(e){f(i,e,!0)}});var E=m(T,2),k=g(E),A=d(k,!0),j=m(k,2);S(j,{variant:`filled`,onclick:l,children:(e,n)=>{y();var i=D(),a=m(_(i));C(a,{get shortcut(){return r}}),t(e,i)},$$slots:{default:!0}}),s(E),s(v),h(()=>o(A,c(a)&&`Sent: ${c(a)}`)),t(e,v),b()}var A=`<script lang="ts">
  import { Button, Shortcut, ShortcutHint } from "#lib/index.js";

  const MODIFIERS = ["Alt", "Control", "Meta", "Shift"];

  let shortcut = $state(new Shortcut({ key: "k", mod: true }));
  let recording = $state(false);

  function onkeydown(event: KeyboardEvent) {
    if (!recording || MODIFIERS.includes(event.key)) return;
    event.preventDefault();
    if (event.key !== "Escape") {
      shortcut = Shortcut.fromEvent(event);
    }
    recording = false;
  }
<\/script>

<svelte:window {onkeydown} />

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