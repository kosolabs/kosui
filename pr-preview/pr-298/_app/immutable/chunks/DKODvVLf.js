import{n as e}from"./XKyaHtl9.js";import{E as t,F as n,H as r,K as i,Q as a,St as o,U as s,V as c,Y as l,bt as u,ct as d,dt as f,ft as p,lt as m,ot as h,rt as g,st as _,ut as v,xt as y,yt as b}from"./DE1w6tlj.js";import{n as x}from"./CRQpPrUW.js";import{n as S}from"./CeZ_jDsP.js";import{n as C,t as w}from"./C138cWVV.js";import{t as T}from"./DSuN7wv7.js";import{t as E}from"./BVOrL4LZ.js";import{t as D}from"./DZZexI44.js";var O=s(`<li class="px-4 py-2 text-sm text-m3-on-surface-variant">No files.</li>`);function k(e,o){u(o,!0);let s=S(),l=p(v([`Budget.xlsx`,`Roadmap.pdf`,`Team photo.jpg`]));async function d(e){let t=a(l).indexOf(e);f(l,a(l).filter(t=>t!==e),!0),await s.show({message:`Deleted ${e}`,action:`Undo`})&&f(l,a(l).toSpliced(t,0,e),!0)}C(e,{"aria-label":`Files`,class:`w-full max-w-sm`,children:(e,o)=>{var s=r(),u=_(s);t(u,16,()=>a(l),e=>e,(e,t)=>{w(e,{trailing:e=>{x(e,{variant:`plain`,get icon(){return T},get"aria-label"(){return`Delete ${t??``}`},onclick:()=>d(t)})},children:(e,r)=>{y();var a=i();g(()=>n(a,t)),c(e,a)},$$slots:{trailing:!0,default:!0}})},e=>{var t=O();c(e,t)}),c(e,s)},$$slots:{default:!0}}),b()}var A=`<script lang="ts">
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
`,j=s(`<form class="flex items-end gap-2"><label class="flex grow flex-col gap-1">Email <!></label> <!></form>`),M=s(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1);function N(e,t){u(t,!0);let r=S(),s=p(!1),C=p(v([]));async function w(e){e.preventDefault();let t=e.currentTarget,n=String(new FormData(t).get(`email`));t.reset(),f(C,[...a(C),n],!0),await r.show({message:`Invited ${n}`,action:`Undo`})&&f(C,a(C).filter(e=>e!==n),!0)}var T=M(),O=_(T),k=h(O);x(k,{variant:`tonal`,onclick:()=>f(s,!0),children:(e,t)=>{y();var n=i(`Invite people`);c(e,n)},$$slots:{default:!0}});var A=m(k,2),N=d(A,!0);o(O);var P=m(O,2);E(P,{title:`Invite people`,get open(){return a(s)},set open(e){f(s,e,!0)},actions:e=>{x(e,{variant:`filled`,onclick:()=>f(s,!1),children:(e,t)=>{y();var n=i(`Done`);c(e,n)},$$slots:{default:!0}})},children:(e,t)=>{var n=j(),r=h(n),a=m(h(r));D(a,{type:`email`,name:`email`,required:!0}),o(r);var s=m(r,2);x(s,{type:`submit`,variant:`tonal`,children:(e,t)=>{y();var n=i(`Invite`);c(e,n)},$$slots:{default:!0}}),o(n),l(`submit`,n,w),c(e,n)},$$slots:{actions:!0,default:!0}}),g(e=>n(N,e),[()=>a(C).length?`Invited ${a(C).join(`, `)}`:`No one invited yet`]),c(e,T),b()}var P=`<script lang="ts">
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
`,F=e({docs:()=>I}),I={intro:"A toast is a brief message at the bottom of the screen about something that just happened, like \"Message archived\". It's Material 3's snackbar. It can offer one action, like Undo, and goes away on its own. It doesn't take focus or block the page, so people can keep working. Put `<ToastProvider>` around your app once, in the root `+layout.svelte`, and call `getToasts().show()` from anywhere inside it.",examples:[{title:`Undo`,description:"`show` returns a promise that resolves with `true` if someone chose the action, and `false` if the toast timed out or was dismissed. Do the work right away and undo it if asked, rather than waiting for the toast to go.",source:A,component:k},{title:`In a dialog`,description:`A toast shown while a Dialog, Drawer or other Modal is open appears inside it, so its action can still be reached: a modal makes the rest of the page inert.`,source:P,component:N}],accessibility:[`The message is announced by a \`role="status"\` live region that's always on the page, so screen readers read it when it changes without moving focus. The action and dismiss buttons aren't part of the announcement.`,`Toasts appear in a region named "Notifications", so screen reader users can find one to act on it.`,`In the tab order, a toast comes right after whatever had focus when it appeared, so Tab reaches its action from there. When a toast that has focus goes away, focus goes back to where it came from.`,`The timer pauses while the pointer is over the toast or focus is inside it, so people have time to read it and reach its action. Escape dismisses it while it has focus.`,`Toasts show one at a time; more wait their turn.`,`Don't put anything only in a toast that people need later. Anything with an action should also be possible some other way, since a toast can time out before someone reaches it.`,`With reduced motion, toasts appear and disappear without sliding.`],api:[{name:`ToastProvider`,description:`Shows the toasts for everything inside it. Put it around your app once.`,rows:[{name:`children`,type:`Snippet`,description:`Your app.`}]},{name:`getToasts().show(options)`,description:"Shows a toast, after any already showing or waiting. Returns `Promise<boolean>`: `true` if someone chose the action.",rows:[{name:`message`,type:`string`,description:`What happened, in a short sentence.`},{name:`action`,type:`string`,description:`The label of a button, like "Undo" or "Retry".`},{name:`duration`,type:`number`,default:`5000`,description:"How long the toast shows, in milliseconds, not counting while the pointer or focus is on it. `Infinity` keeps it until it's dismissed."}]}]};export{F as n,I as t};