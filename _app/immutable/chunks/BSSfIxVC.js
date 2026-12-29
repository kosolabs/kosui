import{n as e}from"./BLXQ4ufn.js";import{$ as t,C as n,Et as r,G as i,H as a,L as o,P as s,Q as c,R as l,Tt as u,bt as d,et as f,gt as p,mt as m,nt as h,pt as g,rt as _,tt as v,ut as y,yt as b,z as x}from"./ItJrAwJh.js";import{n as S}from"./axD4XGDC.js";import{n as C}from"./CudJLDIV.js";import{n as w,t as T}from"./C2DryTA0.js";import{t as E}from"./CiaU3PNX.js";import{t as D}from"./BdwJmKHR.js";import{t as O}from"./BuCmo8Tb.js";var k=x(`<li class="px-4 py-2 text-sm text-m3-on-surface-variant">No files.</li>`),A=x(`<div class="flex flex-col items-center gap-3"><div class="flex gap-2"><!> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`),j=x(`<form class="flex items-end gap-2"><label class="flex grow flex-col gap-1">Email <!></label> <!></form>`),M=x(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1),N=e({docs:()=>P}),P={intro:"A toast is a brief message at the bottom of the screen about something that just happened, like \"Message archived\". It's Material 3's snackbar. It can offer one action, like Undo, and goes away on its own. It doesn't take focus or block the page, so people can keep working. Put `<ToastProvider>` around your app once, in the root `+layout.svelte`, and call `getToasts().show()` from anywhere inside it.",examples:[{title:`Undo`,description:"`show` returns a promise that resolves with `true` if someone chose the action, and `false` if the toast timed out or was dismissed. Do the work right away and undo it if asked, rather than waiting for the toast to go.",source:`<script lang="ts">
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
`,component:function(e,r){d(r,!0);let i=C(),c=m(h([`Budget.xlsx`,`Roadmap.pdf`,`Team photo.jpg`]));async function f(e){let t=_(c).indexOf(e);g(c,_(c).filter(t=>t!==e),!0),await i.show({message:`Deleted ${e}`,action:`Undo`})&&g(c,_(c).toSpliced(t,0,e),!0)}w(e,{"aria-label":`Files`,class:`w-full max-w-sm`,children:(e,r)=>{var i=l(),d=t(i);n(d,16,()=>_(c),e=>e,(e,t)=>{T(e,{trailing:e=>{S(e,{variant:`plain`,get icon(){return E},get"aria-label"(){return`Delete ${t??``}`},onclick:()=>f(t)})},children:(e,n)=>{u();var r=a();y(()=>s(r,t)),o(e,r)},$$slots:{trailing:!0,default:!0}})},e=>{var t=k();o(e,t)}),o(e,i)},$$slots:{default:!0}}),b()}},{title:`Withdraw`,description:"When what a toast offers goes away, abort its `signal`. The toast closes, or never shows if it's still waiting, and `show` resolves `false`.",source:`<script lang="ts">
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
`,component:function(e,t){d(t,!0);let n=C(),i=m(void 0),l=m(`Nothing shared yet`);var h=A(),x=c(h),w=c(x);S(w,{variant:`filled`,onclick:async function(){g(i,_(i)??new AbortController,!0),g(l,`Sam is sharing Roadmap.pdf`),await n.show({message:`Sam shared Roadmap.pdf`,action:`Open`,signal:_(i).signal})&&g(l,`Opened Roadmap.pdf`)},children:(e,t)=>{u();var n=a(`Share as Sam`);o(e,n)},$$slots:{default:!0}});var T=v(w,2);{let e=p(()=>!_(i));S(T,{variant:`outlined`,onclick:function(){_(i)?.abort(),g(i,void 0),g(l,`Sam stopped sharing Roadmap.pdf`)},get disabled(){return _(e)},children:(e,t)=>{u();var n=a(`Stop sharing`);o(e,n)},$$slots:{default:!0}})}r(x);var E=v(x,2),D=f(E,!0);r(h),y(()=>s(D,_(l))),o(e,h),b()}},{title:`In a dialog`,description:`A toast shown while a Dialog, Drawer or other Modal is open appears inside it, so its action can still be reached: a modal makes the rest of the page inert.`,source:`<script lang="ts">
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
`,component:function(e,n){d(n,!0);let l=C(),p=m(!1),x=m(h([]));async function w(e){e.preventDefault();let t=e.currentTarget,n=String(new FormData(t).get(`email`));t.reset(),g(x,[..._(x),n],!0),await l.show({message:`Invited ${n}`,action:`Undo`})&&g(x,_(x).filter(e=>e!==n),!0)}var T=M(),E=t(T),k=c(E);S(k,{variant:`tonal`,onclick:()=>g(p,!0),children:(e,t)=>{u();var n=a(`Invite people`);o(e,n)},$$slots:{default:!0}});var A=v(k,2),N=f(A,!0);r(E);var P=v(E,2);D(P,{title:`Invite people`,get open(){return _(p)},set open(e){g(p,e,!0)},actions:e=>{S(e,{variant:`filled`,onclick:()=>g(p,!1),children:(e,t)=>{u();var n=a(`Done`);o(e,n)},$$slots:{default:!0}})},children:(e,t)=>{var n=j(),s=c(n),l=v(c(s));O(l,{type:`email`,name:`email`,required:!0}),r(s);var d=v(s,2);S(d,{type:`submit`,variant:`tonal`,children:(e,t)=>{u();var n=a(`Invite`);o(e,n)},$$slots:{default:!0}}),r(n),i(`submit`,n,w),o(e,n)},$$slots:{actions:!0,default:!0}}),y(e=>s(N,e),[()=>_(x).length?`Invited ${_(x).join(`, `)}`:`No one invited yet`]),o(e,T),b()}}],accessibility:[`The message is announced by a \`role="status"\` live region that's always on the page, so screen readers read it when it changes without moving focus. The action and dismiss buttons aren't part of the announcement.`,`Toasts appear in a region named "Notifications", so screen reader users can find one to act on it.`,`In the tab order, a toast comes right after whatever had focus when it appeared, so Tab reaches its action from there. When a toast that has focus goes away, focus goes back to where it came from.`,`The timer pauses while the pointer is over the toast or focus is inside it, so people have time to read it and reach its action. Escape dismisses it while it has focus.`,`Toasts show one at a time; more wait their turn.`,`Don't put anything only in a toast that people need later. Anything with an action should also be possible some other way, since a toast can time out before someone reaches it.`,`With reduced motion, toasts appear and disappear without sliding.`],api:[{name:`ToastProvider`,description:`Shows the toasts for everything inside it. Put it around your app once.`,rows:[{name:`children`,type:`Snippet`,description:`Your app.`}]},{name:`getToasts().show(options)`,description:"Shows a toast, after any already showing or waiting. Returns `Promise<boolean>`: `true` if someone chose the action.",rows:[{name:`message`,type:`string`,description:`What happened, in a short sentence.`},{name:`action`,type:`string`,description:`The label of a button, like "Undo" or "Retry".`},{name:`duration`,type:`number`,default:`5000`,description:"How long the toast shows, in milliseconds, not counting while the pointer or focus is on it. `Infinity` keeps it until it's dismissed."},{name:`signal`,type:`AbortSignal`,description:`Withdraws the toast when aborted, whether it's showing or waiting.`}]}]};export{N as n,P as t};