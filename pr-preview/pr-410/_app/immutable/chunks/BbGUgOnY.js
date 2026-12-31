import{n as e}from"./BLXQ4ufn.js";import{$ as S,B as x,Ct as r,D,Ot as a,P as o,R as s,St as c,U as l,dt as u,et as b,ft as f,ht as p,it as m,kt as h,mt as g,nt as _,rt as v,tt as y}from"./DJf6i8BK.js";import{d,n,t}from"./_iRIJbyT.js";import{t as C}from"./B6ILuesz.js";import{t as w}from"./Cyu-4zOa.js";var T=x(`<div class="flex w-full max-w-sm items-center gap-3"><span class="flex-1 text-sm">Search shortcut</span> <span class="text-sm text-m3-on-surface-variant" aria-live="polite"><!></span> <!></div>`),E=x(`Send <!>`,1),i=x(`<div class="flex w-full max-w-md flex-col gap-2"><!> <div class="flex items-center justify-between gap-2"><p class="text-sm" aria-live="polite"> </p> <!></div></div>`),O=e({docs:()=>k}),k={intro:"A `Shortcut` is a key combination. It matches keyboard events and shows itself the way each platform writes it, and `ShortcutHint` displays it as keys. Use `mod` for the primary modifier: ⌘ on Apple devices and Ctrl everywhere else.",examples:[{title:`Handling a shortcut`,description:"`matches` checks a keyboard event, so a component can handle its own shortcuts in `onkeydown`. Show the shortcut next to the control it triggers so people can discover it.",source:`<script lang="ts">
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
`,component:function(e,x){r(x,!0);let D=new d({key:`Enter`,mod:!0}),l=p(``),f=p(``);function v(){g(f,m(l),!0),g(l,``)}var t=i(),T=S(t);w(T,{"aria-label":`Message`,placeholder:`Write a message`,onkeydown:e=>{D.matches(e)&&(e.preventDefault(),v())},get value(){return m(l)},set value(e){g(l,e,!0)}});var O=_(T,2),k=S(O),A=y(k,!0),j=_(k,2);n(j,{variant:`filled`,onclick:v,children:(e,S)=>{a();var x=E(),r=_(b(x));C(r,{get shortcut(){return D}}),s(e,x)},$$slots:{default:!0}}),h(O),h(t),u(()=>o(A,m(f)&&`Sent: ${m(f)}`)),s(e,t),c()}},{title:`Recording a shortcut`,description:"`Shortcut.fromEvent` turns a key press into a shortcut, for settings that let people choose their own. Escape cancels.",source:`<script lang="ts">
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
`,component:function(e,x){r(x,!0);let b=[`Alt`,`Control`,`Meta`,`Shift`],y=p(v(new d({key:`k`,mod:!0}))),w=p(!1);function E(e){b.includes(e.key)||(e.preventDefault(),e.stopImmediatePropagation(),e.key!==`Escape`&&g(y,d.fromEvent(e),!0),g(w,!1))}f(()=>{if(m(w))return t.on(`keydown`,E)});var i=T(),O=_(S(i),2),k=S(O),A=e=>{var S=l(`Press keys…`);s(e,S)},j=e=>{C(e,{get shortcut(){return m(y)}})};D(k,e=>{m(w)?e(A):e(j,-1)}),h(O);var M=_(O,2);n(M,{variant:`outlined`,onclick:()=>g(w,!m(w)),children:(e,S)=>{a();var x=l();u(()=>o(x,m(w)?`Cancel`:`Change`)),s(e,x)},$$slots:{default:!0}}),h(i),s(e,i),c()}}],accessibility:["`ShortcutHint` renders `<kbd>` keys that are hidden from screen readers, plus visually hidden text like “Command+K” or “Ctrl+K”, so the keys are read by name rather than as symbols.","Prefer shortcuts with a modifier. Single-key shortcuts like `?` collide with typing and with screen reader keys, so WCAG asks that people can turn them off or that they work only while the relevant control has focus. The Command Palette skips them while someone is typing in a field.","Use `mod` rather than `meta` for app shortcuts. On Windows and Linux, `meta` is the Windows key, which the operating system reserves.",'Letters match whatever their case. When a key types a character outside ASCII, like Option+L (¬) on a Mac or Ctrl+K on a Russian layout, the physical key is matched instead. For shifted symbols, give the symbol and `shift`, like `{ key: "?", shift: true }`.'],api:[{name:`Shortcut`,rows:[{name:`key`,type:`string`,description:`The key's KeyboardEvent.key value, like k, ?, Enter or ArrowUp.`},{name:`mod`,type:`boolean`,default:`false`,description:`⌘ on Apple devices and Ctrl everywhere else.`},{name:`ctrl`,type:`boolean`,default:`false`,description:`Control.`},{name:`alt`,type:`boolean`,default:`false`,description:`Alt, or Option on Apple devices.`},{name:`shift`,type:`boolean`,default:`false`,description:`Shift.`},{name:`meta`,type:`boolean`,default:`false`,description:`⌘ on Apple devices and the Windows key elsewhere.`}]},{name:`Methods`,rows:[{name:`matches`,type:`(event: KeyboardEvent) => boolean`,description:`Whether a key press is this shortcut.`},{name:`equals`,type:`(other: Shortcut) => boolean`,description:`Whether two shortcuts are the same keys on this platform.`},{name:`keys`,type:`() => string[]`,description:`The keys to display, like ["⌘", "K"] or ["Ctrl", "K"].`},{name:`toString`,type:`() => string`,description:`The shortcut as text, like Command+K or Ctrl+K.`},{name:`Shortcut.fromEvent`,type:`(event: KeyboardEvent) => Shortcut`,description:`The shortcut a key press makes.`},{name:`Shortcut.isChar`,type:`(event: KeyboardEvent) => boolean`,description:`Whether a key press types a character, with no Ctrl, Alt or ⌘.`},{name:`Shortcut.ENTER, ESCAPE, …`,type:`Shortcut`,description:`Common keys: ARROW_UP, ARROW_DOWN, ARROW_LEFT, ARROW_RIGHT, HOME, END, ENTER, ESCAPE, SPACE, TAB_FORWARD and TAB_BACKWARD.`}]},{name:`ShortcutHint`,rows:[{name:`shortcut`,type:`Shortcut`,description:`The shortcut to show.`},{name:`el`,type:`HTMLElement`,description:`Bindable. The outer <kbd>.`}],note:'Other attributes are passed to the outer `<kbd>`. Keys inherit the font size, so set `class="text-base"` to make them larger.'}],examplesNote:`For shortcuts that work anywhere in the app, register them as actions with the [Command Palette](/command).`};export{O as n,k as t};