import{n as e}from"./XKyaHtl9.js";import{B as t,G as n,H as r,O as i,P as a,Z as o,at as s,bt as c,ct as l,dt as u,lt as d,nt as f,ot as p,rt as m,st as h,ut as g,vt as _,xt as v,yt as y}from"./CLlS_O9K.js";import{l as b,n as x,t as S}from"./C5FeLgoE.js";import{t as C}from"./Wb2KsoKr.js";import{t as w}from"./ev_4WUQg.js";var T=r(`<div class="flex w-full max-w-sm items-center gap-3"><span class="flex-1 text-sm">Search shortcut</span> <span class="text-sm text-m3-on-surface-variant" aria-live="polite"><!></span> <!></div>`);function E(e,r){y(r,!0);let p=[`Alt`,`Control`,`Meta`,`Shift`],h=u(d(new b({key:`k`,mod:!0}))),w=u(!1);function E(e){p.includes(e.key)||(e.preventDefault(),e.stopImmediatePropagation(),e.key!==`Escape`&&g(h,b.fromEvent(e),!0),g(w,!1))}m(()=>{if(o(w))return S.on(`keydown`,E)});var D=T(),O=l(s(D),2),k=s(O),A=e=>{var r=n(`Press keys…`);t(e,r)},j=e=>{C(e,{get shortcut(){return o(h)}})};i(k,e=>{o(w)?e(A):e(j,-1)}),v(O);var M=l(O,2);x(M,{variant:`outlined`,onclick:()=>g(w,!o(w)),children:(e,r)=>{c();var i=n();f(()=>a(i,o(w)?`Cancel`:`Change`)),t(e,i)},$$slots:{default:!0}}),v(D),t(e,D),_()}var D=r(`Send <!>`,1),O=r(`<div class="flex w-full max-w-md flex-col gap-2"><!> <div class="flex items-center justify-between gap-2"><p class="text-sm" aria-live="polite"> </p> <!></div></div>`);function k(e,n){y(n,!0);let r=new b({key:`Enter`,mod:!0}),i=u(``),d=u(``);function m(){g(d,o(i),!0),g(i,``)}var S=O(),T=s(S);w(T,{"aria-label":`Message`,placeholder:`Write a message`,onkeydown:e=>{r.matches(e)&&(e.preventDefault(),m())},get value(){return o(i)},set value(e){g(i,e,!0)}});var E=l(T,2),k=s(E),A=h(k,!0),j=l(k,2);x(j,{variant:`filled`,onclick:m,children:(e,n)=>{c();var i=D(),a=l(p(i));C(a,{get shortcut(){return r}}),t(e,i)},$$slots:{default:!0}}),v(E),v(S),f(()=>a(A,o(d)&&`Sent: ${o(d)}`)),t(e,S),_()}var A=`<script lang="ts">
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