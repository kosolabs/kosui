import{n as e}from"./BLXQ4ufn.js";import{$ as t,C as n,Et as r,I as i,L as a,N,Q as s,R as c,Tt as l,V as u,W as d,Z as f,bt as p,et as m,ft as h,gt as g,lt as _,nt as v,pt as y,tt as b,yt as x}from"./5qOUCoW0.js";import{n as S}from"./CDzUtwvK.js";import{n as C}from"./-vkIuZPy.js";import{n as w,t as T}from"./BpkserG-.js";import{t as E}from"./CyUGT6qP.js";import{t as D}from"./DwuC6IZ3.js";import{t as O}from"./CAZSoQnN.js";var k=c(`<li class="px-4 py-2 text-sm text-m3-on-surface-variant">No files.</li>`),A=c(`<div class="flex flex-col items-center gap-3"><div class="flex gap-2"><!> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`),j=c(`<form class="flex items-end gap-2"><label class="flex grow flex-col gap-1">Email <!></label> <!></form>`),M=c(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1),o=e({docs:()=>P}),P={intro:"A toast is a brief message at the bottom of the screen about something that just happened, like \"Message archived\". It's Material 3's snackbar. It can offer one action, like Undo, and goes away on its own. It doesn't take focus or block the page, so people can keep working. Put `<ToastProvider>` around your app once, in the root `+layout.svelte`, and call `getToasts().show()` from anywhere inside it.",examples:[{title:`Undo`,description:"`show` returns a promise that resolves with `true` if someone chose the action, and `false` if the toast timed out or was dismissed. Do the work right away and undo it if asked, rather than waiting for the toast to go.",source:`<script lang="ts">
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
`,component:function(e,t){p(t,!0);let r=C(),c=y(b([`Budget.xlsx`,`Roadmap.pdf`,`Team photo.jpg`]));async function d(e){let t=v(c).indexOf(e);h(c,v(c).filter(t=>t!==e),!0),await r.show({message:`Deleted ${e}`,action:`Undo`})&&h(c,v(c).toSpliced(t,0,e),!0)}w(e,{"aria-label":`Files`,class:`w-full max-w-sm`,children:(e,t)=>{var r=a(),f=s(r);n(f,16,()=>v(c),e=>e,(e,t)=>{T(e,{trailing:e=>{S(e,{variant:`plain`,get icon(){return E},get"aria-label"(){return`Delete ${t??``}`},onclick:()=>d(t)})},children:(e,n)=>{l();var r=u();_(()=>N(r,t)),i(e,r)},$$slots:{trailing:!0,default:!0}})},e=>{var t=k();i(e,t)}),i(e,r)},$$slots:{default:!0}}),x()}},{title:`Withdraw`,description:"When what a toast offers goes away, abort its `signal`. The toast closes, or never shows if it's still waiting, and `show` resolves `false`.",source:`<script lang="ts">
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
`,component:function(e,n){p(n,!0);let a=C(),s=y(void 0),c=y(`Nothing shared yet`);var d=A(),b=f(d),w=f(b);S(w,{variant:`filled`,onclick:async function(){h(s,v(s)??new AbortController,!0),h(c,`Sam is sharing Roadmap.pdf`),await a.show({message:`Sam shared Roadmap.pdf`,action:`Open`,signal:v(s).signal})&&h(c,`Opened Roadmap.pdf`)},children:(e,t)=>{l();var n=u(`Share as Sam`);i(e,n)},$$slots:{default:!0}});var T=m(w,2);{let e=g(()=>!v(s));S(T,{variant:`outlined`,onclick:function(){v(s)?.abort(),h(s,void 0),h(c,`Sam stopped sharing Roadmap.pdf`)},get disabled(){return v(e)},children:(e,t)=>{l();var n=u(`Stop sharing`);i(e,n)},$$slots:{default:!0}})}r(b);var E=m(b,2),D=t(E,!0);r(d),_(()=>N(D,v(c))),i(e,d),x()}},{title:`In a dialog`,description:`A toast shown while a Dialog, Drawer or other Modal is open appears inside it, so its action can still be reached: a modal makes the rest of the page inert.`,source:`<script lang="ts">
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
`,component:function(e,n){p(n,!0);let a=C(),c=y(!1),g=y(b([]));async function w(e){e.preventDefault();let t=e.currentTarget,n=String(new FormData(t).get(`email`));t.reset(),h(g,[...v(g),n],!0),await a.show({message:`Invited ${n}`,action:`Undo`})&&h(g,v(g).filter(e=>e!==n),!0)}var T=M(),E=s(T),k=f(E);S(k,{variant:`tonal`,onclick:()=>h(c,!0),children:(e,t)=>{l();var n=u(`Invite people`);i(e,n)},$$slots:{default:!0}});var A=m(k,2),o=t(A,!0);r(E);var P=m(E,2);D(P,{title:`Invite people`,get open(){return v(c)},set open(e){h(c,e,!0)},actions:e=>{S(e,{variant:`filled`,onclick:()=>h(c,!1),children:(e,t)=>{l();var n=u(`Done`);i(e,n)},$$slots:{default:!0}})},children:(e,t)=>{var n=j(),a=f(n),N=m(f(a));O(N,{type:`email`,name:`email`,required:!0}),r(a);var s=m(a,2);S(s,{type:`submit`,variant:`tonal`,children:(e,t)=>{l();var n=u(`Invite`);i(e,n)},$$slots:{default:!0}}),r(n),d(`submit`,n,w),i(e,n)},$$slots:{actions:!0,default:!0}}),_(e=>N(o,e),[()=>v(g).length?`Invited ${v(g).join(`, `)}`:`No one invited yet`]),i(e,T),x()}}],accessibility:[`The message is announced by a \`role="status"\` live region that's always on the page, so screen readers read it when it changes without moving focus. The action and dismiss buttons aren't part of the announcement.`,`Toasts appear in a region named "Notifications", so screen reader users can find one to act on it.`,`In the tab order, a toast comes right after whatever had focus when it appeared, so Tab reaches its action from there. When a toast that has focus goes away, focus goes back to where it came from.`,`The timer pauses while the pointer is over the toast or focus is inside it, so people have time to read it and reach its action. Escape dismisses it while it has focus.`,`Toasts show one at a time; more wait their turn.`,`Don't put anything only in a toast that people need later. Anything with an action should also be possible some other way, since a toast can time out before someone reaches it.`,`With reduced motion, toasts appear and disappear without sliding.`],api:[{name:`ToastProvider`,description:`Shows the toasts for everything inside it. Put it around your app once.`,rows:[{name:`children`,type:`Snippet`,description:`Your app.`}]},{name:`getToasts().show(options)`,description:"Shows a toast, after any already showing or waiting. Returns `Promise<boolean>`: `true` if someone chose the action.",rows:[{name:`message`,type:`string`,description:`What happened, in a short sentence.`},{name:`action`,type:`string`,description:`The label of a button, like "Undo" or "Retry".`},{name:`duration`,type:`number`,default:`5000`,description:"How long the toast shows, in milliseconds, not counting while the pointer or focus is on it. `Infinity` keeps it until it's dismissed."},{name:`signal`,type:`AbortSignal`,description:`Withdraws the toast when aborted, whether it's showing or waiting.`}]}]};export{o as n,P as t};