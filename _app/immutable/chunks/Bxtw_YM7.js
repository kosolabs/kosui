import{n as e}from"./BLXQ4ufn.js";import{$ as T,C as n,Dt as r,Et as i,G as a,H as o,L as s,P,Q as l,R as u,_t as d,bt as f,et as p,mt as m,nt as h,pt as g,rt as _,tt as v,ut as y,xt as b,z as x}from"./BfAz6tnD.js";import{n as S}from"./gkDgEVcP.js";import{n as C}from"./ChhFa4WU.js";import{n as w,t}from"./Cv1J6gWx.js";import{t as E}from"./BXb9p4U1.js";import{t as D}from"./BOKwoQt4.js";import{t as O}from"./UkrMudID.js";var k=x(`<li class="px-4 py-2 text-sm text-m3-on-surface-variant">No files.</li>`),A=x(`<div class="flex flex-col items-center gap-3"><div class="flex gap-2"><!> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`),j=x(`<form class="flex items-end gap-2"><label class="flex grow flex-col gap-1">Email <!></label> <!></form>`),M=x(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1),N=e({docs:()=>c}),c={intro:"A toast is a brief message at the bottom of the screen about something that just happened, like \"Message archived\". It's Material 3's snackbar. It can offer one action, like Undo, and goes away on its own. It doesn't take focus or block the page, so people can keep working. Put `<ToastProvider>` around your app once, in the root `+layout.svelte`, and call `getToasts().show()` from anywhere inside it.",examples:[{title:`Undo`,description:"`show` returns a promise that resolves with `true` if someone chose the action, and `false` if the toast timed out or was dismissed. Do the work right away and undo it if asked, rather than waiting for the toast to go.",source:`<script lang="ts">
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
`,component:function(e,r){b(r,!0);let a=C(),l=m(h([`Budget.xlsx`,`Roadmap.pdf`,`Team photo.jpg`]));async function d(e){let T=_(l).indexOf(e);g(l,_(l).filter(T=>T!==e),!0),await a.show({message:`Deleted ${e}`,action:`Undo`})&&g(l,_(l).toSpliced(T,0,e),!0)}w(e,{"aria-label":`Files`,class:`w-full max-w-sm`,children:(e,r)=>{var a=u(),f=T(a);n(f,16,()=>_(l),e=>e,(e,T)=>{t(e,{trailing:e=>{S(e,{variant:`plain`,get icon(){return E},get"aria-label"(){return`Delete ${T??``}`},onclick:()=>d(T)})},children:(e,n)=>{i();var r=o();y(()=>P(r,T)),s(e,r)},$$slots:{trailing:!0,default:!0}})},e=>{var T=k();s(e,T)}),s(e,a)},$$slots:{default:!0}}),f()}},{title:`Withdraw`,description:"When what a toast offers goes away, abort its `signal`. The toast closes, or never shows if it's still waiting, and `show` resolves `false`.",source:`<script lang="ts">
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
`,component:function(e,T){b(T,!0);let n=C(),a=m(void 0),u=m(`Nothing shared yet`);var h=A(),x=l(h),w=l(x);S(w,{variant:`filled`,onclick:async function(){g(a,_(a)??new AbortController,!0),g(u,`Sam is sharing Roadmap.pdf`),await n.show({message:`Sam shared Roadmap.pdf`,action:`Open`,signal:_(a).signal})&&g(u,`Opened Roadmap.pdf`)},children:(e,T)=>{i();var n=o(`Share as Sam`);s(e,n)},$$slots:{default:!0}});var t=v(w,2);{let e=d(()=>!_(a));S(t,{variant:`outlined`,onclick:function(){_(a)?.abort(),g(a,void 0),g(u,`Sam stopped sharing Roadmap.pdf`)},get disabled(){return _(e)},children:(e,T)=>{i();var n=o(`Stop sharing`);s(e,n)},$$slots:{default:!0}})}r(x);var E=v(x,2),D=p(E,!0);r(h),y(()=>P(D,_(u))),s(e,h),f()}},{title:`In a dialog`,description:`A toast shown while a Dialog, Drawer or other Modal is open appears inside it, so its action can still be reached: a modal makes the rest of the page inert.`,source:`<script lang="ts">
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
`,component:function(e,n){b(n,!0);let u=C(),d=m(!1),x=m(h([]));async function w(e){e.preventDefault();let T=e.currentTarget,n=String(new FormData(T).get(`email`));T.reset(),g(x,[..._(x),n],!0),await u.show({message:`Invited ${n}`,action:`Undo`})&&g(x,_(x).filter(e=>e!==n),!0)}var t=M(),E=T(t),k=l(E);S(k,{variant:`tonal`,onclick:()=>g(d,!0),children:(e,T)=>{i();var n=o(`Invite people`);s(e,n)},$$slots:{default:!0}});var A=v(k,2),N=p(A,!0);r(E);var c=v(E,2);D(c,{title:`Invite people`,get open(){return _(d)},set open(e){g(d,e,!0)},actions:e=>{S(e,{variant:`filled`,onclick:()=>g(d,!1),children:(e,T)=>{i();var n=o(`Done`);s(e,n)},$$slots:{default:!0}})},children:(e,T)=>{var n=j(),P=l(n),u=v(l(P));O(u,{type:`email`,name:`email`,required:!0}),r(P);var d=v(P,2);S(d,{type:`submit`,variant:`tonal`,children:(e,T)=>{i();var n=o(`Invite`);s(e,n)},$$slots:{default:!0}}),r(n),a(`submit`,n,w),s(e,n)},$$slots:{actions:!0,default:!0}}),y(e=>P(N,e),[()=>_(x).length?`Invited ${_(x).join(`, `)}`:`No one invited yet`]),s(e,t),f()}}],accessibility:[`The message is announced by a \`role="status"\` live region that's always on the page, so screen readers read it when it changes without moving focus. The action and dismiss buttons aren't part of the announcement.`,`Toasts appear in a region named "Notifications", so screen reader users can find one to act on it.`,`In the tab order, a toast comes right after whatever had focus when it appeared, so Tab reaches its action from there. When a toast that has focus goes away, focus goes back to where it came from.`,`The timer pauses while the pointer is over the toast or focus is inside it, so people have time to read it and reach its action. Escape dismisses it while it has focus.`,`Toasts show one at a time; more wait their turn.`,`Don't put anything only in a toast that people need later. Anything with an action should also be possible some other way, since a toast can time out before someone reaches it.`,`With reduced motion, toasts appear and disappear without sliding.`],api:[{name:`ToastProvider`,description:`Shows the toasts for everything inside it. Put it around your app once.`,rows:[{name:`children`,type:`Snippet`,description:`Your app.`}]},{name:`getToasts().show(options)`,description:"Shows a toast, after any already showing or waiting. Returns `Promise<boolean>`: `true` if someone chose the action.",rows:[{name:`message`,type:`string`,description:`What happened, in a short sentence.`},{name:`action`,type:`string`,description:`The label of a button, like "Undo" or "Retry".`},{name:`duration`,type:`number`,default:`5000`,description:"How long the toast shows, in milliseconds, not counting while the pointer or focus is on it. `Infinity` keeps it until it's dismissed."},{name:`signal`,type:`AbortSignal`,description:`Withdraws the toast when aborted, whether it's showing or waiting.`}]}]};export{N as n,c as t};