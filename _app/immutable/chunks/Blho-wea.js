import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,C,Ct as i,K as a,Ot as o,P,R as c,St as l,U as u,dt as d,et as f,ht as p,it as m,kt as h,mt as g,nt as _,rt as v,tt as y,vt as b,z as x}from"./DJf6i8BK.js";import{n as S}from"./_iRIJbyT.js";import{n as r}from"./BMz1inwZ.js";import{n as w,t as T}from"./B6M_0Lhw.js";import{t as E}from"./BN04u8lD.js";import{t as D}from"./tpgAV1TS.js";import{t as O}from"./DZ_LKcNo.js";var k=n(`<li class="px-4 py-2 text-sm text-m3-on-surface-variant">No files.</li>`),A=n(`<div class="flex flex-col items-center gap-3"><div class="flex gap-2"><!> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`),j=n(`<form class="flex items-end gap-2"><label class="flex grow flex-col gap-1">Email <!></label> <!></form>`),M=n(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1),N=e({docs:()=>s}),s={intro:"A toast is a brief message at the bottom of the screen about something that just happened, like \"Message archived\". It's Material 3's snackbar. It can offer one action, like Undo, and goes away on its own. It doesn't take focus or block the page, so people can keep working. Put `<ToastProvider>` around your app once, in the root `+layout.svelte`, and call `getToasts().show()` from anywhere inside it.",examples:[{title:`Undo`,description:"`show` returns a promise that resolves with `true` if someone chose the action, `false` if they dismissed the toast, and `undefined` if it timed out. Do the work right away and undo it if asked, rather than waiting for the toast to go.",source:`<script lang="ts">
  import { Button, getToasts, List, ListItem } from "#lib/index.js";
  import { Trash2 } from "@lucide/svelte";

  const toasts = getToasts();
  let files = $state(["Budget.xlsx", "Roadmap.pdf", "Team photo.jpg"]);

  async function remove(file: string) {
    const index = files.indexOf(file);
    files = files.filter((other) => other !== file);
    const undone = await toasts.show({
      message: \`Deleted \${file}\`,
      action: "Undo",
    });
    if (undone) files = files.toSpliced(index, 0, file);
  }
<\/script>

<List aria-label="Files" class="w-full max-w-sm">
  {#each files as file (file)}
    <ListItem>
      {file}
      {#snippet trailing()}
        <Button
          variant="plain"
          icon={Trash2}
          aria-label="Delete {file}"
          onclick={() => remove(file)}
        />
      {/snippet}
    </ListItem>
  {:else}
    <li class="px-4 py-2 text-sm text-m3-on-surface-variant">No files.</li>
  {/each}
</List>
`,component:function(e,t){i(t,!0);let n=r(),a=p(v([`Budget.xlsx`,`Roadmap.pdf`,`Team photo.jpg`]));async function h(e){let t=m(a).indexOf(e);g(a,m(a).filter(t=>t!==e),!0),await n.show({message:`Deleted ${e}`,action:`Undo`})&&g(a,m(a).toSpliced(t,0,e),!0)}w(e,{"aria-label":`Files`,class:`w-full max-w-sm`,children:(e,t)=>{var n=x(),i=f(n);C(i,16,()=>m(a),e=>e,(e,t)=>{T(e,{trailing:e=>{S(e,{variant:`plain`,get icon(){return E},get"aria-label"(){return`Delete ${t??``}`},onclick:()=>h(t)})},children:(e,n)=>{o();var C=u();d(()=>P(C,t)),c(e,C)},$$slots:{trailing:!0,default:!0}})},e=>{var t=k();c(e,t)}),c(e,n)},$$slots:{default:!0}}),l()}},{title:`Withdraw`,description:"When what a toast offers goes away, abort its `signal`. The toast closes, or never shows if it's still waiting, and `show` resolves `undefined`.",source:`<script lang="ts">
  import { Button, getToasts } from "#lib/index.js";

  const toasts = getToasts();
  let sharing: AbortController | undefined = $state();
  let status = $state("Nothing shared yet");

  async function share() {
    sharing ??= new AbortController();
    status = "Sam is sharing Roadmap.pdf";
    const opened = await toasts.show({
      message: "Sam shared Roadmap.pdf",
      action: "Open",
      signal: sharing.signal,
    });
    if (opened) status = "Opened Roadmap.pdf";
  }

  function stopSharing() {
    sharing?.abort();
    sharing = undefined;
    status = "Sam stopped sharing Roadmap.pdf";
  }
<\/script>

<div class="flex flex-col items-center gap-3">
  <div class="flex gap-2">
    <Button variant="filled" onclick={share}>Share as Sam</Button>
    <Button variant="outlined" onclick={stopSharing} disabled={!sharing}>
      Stop sharing
    </Button>
  </div>
  <p class="text-sm" aria-live="polite">{status}</p>
</div>
`,component:function(e,n){i(n,!0);let C=r(),a=p(void 0),f=p(`Nothing shared yet`);var v=A(),x=t(v),w=t(x);S(w,{variant:`filled`,onclick:async function(){g(a,m(a)??new AbortController,!0),g(f,`Sam is sharing Roadmap.pdf`),await C.show({message:`Sam shared Roadmap.pdf`,action:`Open`,signal:m(a).signal})&&g(f,`Opened Roadmap.pdf`)},children:(e,t)=>{o();var n=u(`Share as Sam`);c(e,n)},$$slots:{default:!0}});var T=_(w,2);{let e=b(()=>!m(a));S(T,{variant:`outlined`,onclick:function(){m(a)?.abort(),g(a,void 0),g(f,`Sam stopped sharing Roadmap.pdf`)},get disabled(){return m(e)},children:(e,t)=>{o();var n=u(`Stop sharing`);c(e,n)},$$slots:{default:!0}})}h(x);var E=_(x,2),D=y(E,!0);h(v),d(()=>P(D,m(f))),c(e,v),l()}},{title:`In a dialog`,description:`A toast shown while a Dialog, Drawer or other Modal is open appears inside it, so its action can still be reached: a modal makes the rest of the page inert.`,source:`<script lang="ts">
  import { Button, Dialog, getToasts, Input } from "#lib/index.js";

  const toasts = getToasts();
  let open = $state(false);
  let invited: string[] = $state([]);

  async function invite(
    event: SubmitEvent & { currentTarget: HTMLFormElement },
  ) {
    event.preventDefault();
    const form = event.currentTarget;
    const person = String(new FormData(form).get("email"));
    form.reset();
    invited = [...invited, person];
    const undone = await toasts.show({
      message: \`Invited \${person}\`,
      action: "Undo",
    });
    if (undone) invited = invited.filter((other) => other !== person);
  }
<\/script>

<div class="flex flex-col items-center gap-3">
  <Button variant="tonal" onclick={() => (open = true)}>Invite people</Button>
  <p class="text-sm" aria-live="polite">
    {invited.length ? \`Invited \${invited.join(", ")}\` : "No one invited yet"}
  </p>
</div>

<Dialog bind:open title="Invite people">
  <form class="flex items-end gap-2" onsubmit={invite}>
    <label class="flex grow flex-col gap-1">
      Email
      <Input type="email" name="email" required />
    </label>
    <Button type="submit" variant="tonal">Invite</Button>
  </form>
  {#snippet actions()}
    <Button variant="filled" onclick={() => (open = false)}>Done</Button>
  {/snippet}
</Dialog>
`,component:function(e,n){i(n,!0);let C=r(),b=p(!1),x=p(v([]));async function w(e){e.preventDefault();let t=e.currentTarget,n=String(new FormData(t).get(`email`));t.reset(),g(x,[...m(x),n],!0),await C.show({message:`Invited ${n}`,action:`Undo`})&&g(x,m(x).filter(e=>e!==n),!0)}var T=M(),E=f(T),k=t(E);S(k,{variant:`tonal`,onclick:()=>g(b,!0),children:(e,t)=>{o();var n=u(`Invite people`);c(e,n)},$$slots:{default:!0}});var A=_(k,2),N=y(A,!0);h(E);var s=_(E,2);D(s,{title:`Invite people`,get open(){return m(b)},set open(e){g(b,e,!0)},actions:e=>{S(e,{variant:`filled`,onclick:()=>g(b,!1),children:(e,t)=>{o();var n=u(`Done`);c(e,n)},$$slots:{default:!0}})},children:(e,n)=>{var C=j(),i=t(C),P=_(t(i));O(P,{type:`email`,name:`email`,required:!0}),h(i);var l=_(i,2);S(l,{type:`submit`,variant:`tonal`,children:(e,t)=>{o();var n=u(`Invite`);c(e,n)},$$slots:{default:!0}}),h(C),a(`submit`,C,w),c(e,C)},$$slots:{actions:!0,default:!0}}),d(e=>P(N,e),[()=>m(x).length?`Invited ${m(x).join(`, `)}`:`No one invited yet`]),c(e,T),l()}}],accessibility:[`The message is announced by a \`role="status"\` live region that's always on the page, so screen readers read it when it changes without moving focus. The action and dismiss buttons aren't part of the announcement.`,`Toasts appear in a region named "Notifications", so screen reader users can find one to act on it.`,`In the tab order, a toast comes right after whatever had focus when it appeared, so Tab reaches its action from there. When a toast that has focus goes away, focus goes back to where it came from.`,`The timer pauses while the pointer is over the toast or focus is inside it, so people have time to read it and reach its action. Escape dismisses it while it has focus.`,`Toasts show one at a time; more wait their turn.`,`Don't put anything only in a toast that people need later. Anything with an action should also be possible some other way, since a toast can time out before someone reaches it.`,`With reduced motion, toasts appear and disappear without sliding.`],api:[{name:`ToastProvider`,description:`Shows the toasts for everything inside it. Put it around your app once.`,rows:[{name:`children`,type:`Snippet`,description:`Your app.`}]},{name:`getToasts().show(options)`,description:"Shows a toast, after any already showing or waiting. Returns `Promise<boolean | undefined>`: `true` if someone chose the action, `false` if they dismissed the toast, and `undefined` if it timed out or was withdrawn.",rows:[{name:`message`,type:`string`,description:`What happened, in a short sentence.`},{name:`action`,type:`string`,description:`The label of a button, like "Undo" or "Retry".`},{name:`duration`,type:`number`,default:`5000`,description:"How long the toast shows, in milliseconds, not counting while the pointer or focus is on it. `Infinity` keeps it until it's dismissed."},{name:`signal`,type:`AbortSignal`,description:`Withdraws the toast when aborted, whether it's showing or waiting.`}]}]};export{N as n,s as t};