import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,Et as i,F as a,K as o,R as s,U as c,_t as l,bt as u,dt as d,et as f,ht as p,it as m,mt as h,nt as g,rt as _,tt as v,w as y,xt as b,z as x}from"./DaaopOMg.js";import{n as S}from"./Dtu5FW1l.js";import{n as C}from"./CF3dXhtk.js";import{n as w,t as T}from"./BUPfJhNQ.js";import{t as E}from"./CdvvK-28.js";import{t as D}from"./BrlvnwtV.js";import{t as O}from"./Dfc5kBs3.js";var k=n(`<li class="px-4 py-2 text-sm text-m3-on-surface-variant">No files.</li>`);function A(e,t){b(t,!0);let n=C(),r=p(_([`Budget.xlsx`,`Roadmap.pdf`,`Team photo.jpg`]));async function o(e){let t=m(r).indexOf(e);h(r,m(r).filter(t=>t!==e),!0),await n.show({message:`Deleted ${e}`,action:`Undo`})&&h(r,m(r).toSpliced(t,0,e),!0)}w(e,{"aria-label":`Files`,class:`w-full max-w-sm`,children:(e,t)=>{var n=x(),l=f(n);y(l,16,()=>m(r),e=>e,(e,t)=>{T(e,{trailing:e=>{S(e,{variant:`plain`,get icon(){return E},get"aria-label"(){return`Delete ${t??``}`},onclick:()=>o(t)})},children:(e,n)=>{i();var r=c();d(()=>a(r,t)),s(e,r)},$$slots:{trailing:!0,default:!0}})},e=>{var t=k();s(e,t)}),s(e,n)},$$slots:{default:!0}}),u()}var j=`<script lang="ts">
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
`,M=n(`<div class="flex flex-col items-center gap-3"><div class="flex gap-2"><!> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`);function N(e,n){b(n,!0);let o=C(),f=p(void 0),_=p(`Nothing shared yet`);async function y(){h(f,m(f)??new AbortController,!0),h(_,`Sam is sharing Roadmap.pdf`),await o.show({message:`Sam shared Roadmap.pdf`,action:`Open`,signal:m(f).signal})&&h(_,`Opened Roadmap.pdf`)}function x(){m(f)?.abort(),h(f,void 0),h(_,`Sam stopped sharing Roadmap.pdf`)}var w=M(),T=t(w),E=t(T);S(E,{variant:`filled`,onclick:y,children:(e,t)=>{i();var n=c(`Share as Sam`);s(e,n)},$$slots:{default:!0}});var D=g(E,2);{let e=l(()=>!m(f));S(D,{variant:`outlined`,onclick:x,get disabled(){return m(e)},children:(e,t)=>{i();var n=c(`Stop sharing`);s(e,n)},$$slots:{default:!0}})}r(T);var O=g(T,2),k=v(O,!0);r(w),d(()=>a(k,m(_))),s(e,w),u()}var P=`<script lang="ts">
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
`,F=n(`<form class="flex items-end gap-2"><label class="flex grow flex-col gap-1">Email <!></label> <!></form>`),I=n(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1);function L(e,n){b(n,!0);let l=C(),y=p(!1),x=p(_([]));async function w(e){e.preventDefault();let t=e.currentTarget,n=String(new FormData(t).get(`email`));t.reset(),h(x,[...m(x),n],!0),await l.show({message:`Invited ${n}`,action:`Undo`})&&h(x,m(x).filter(e=>e!==n),!0)}var T=I(),E=f(T),k=t(E);S(k,{variant:`tonal`,onclick:()=>h(y,!0),children:(e,t)=>{i();var n=c(`Invite people`);s(e,n)},$$slots:{default:!0}});var A=g(k,2),j=v(A,!0);r(E);var M=g(E,2);D(M,{title:`Invite people`,get open(){return m(y)},set open(e){h(y,e,!0)},actions:e=>{S(e,{variant:`filled`,onclick:()=>h(y,!1),children:(e,t)=>{i();var n=c(`Done`);s(e,n)},$$slots:{default:!0}})},children:(e,n)=>{var a=F(),l=t(a),u=g(t(l));O(u,{type:`email`,name:`email`,required:!0}),r(l);var d=g(l,2);S(d,{type:`submit`,variant:`tonal`,children:(e,t)=>{i();var n=c(`Invite`);s(e,n)},$$slots:{default:!0}}),r(a),o(`submit`,a,w),s(e,a)},$$slots:{actions:!0,default:!0}}),d(e=>a(j,e),[()=>m(x).length?`Invited ${m(x).join(`, `)}`:`No one invited yet`]),s(e,T),u()}var R=`<script lang="ts">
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
`,z=e({docs:()=>B}),B={intro:"A toast is a brief message at the bottom of the screen about something that just happened, like \"Message archived\". It's Material 3's snackbar. It can offer one action, like Undo, and goes away on its own. It doesn't take focus or block the page, so people can keep working. Put `<ToastProvider>` around your app once, in the root `+layout.svelte`, and call `getToasts().show()` from anywhere inside it.",examples:[{title:`Undo`,description:"`show` returns a promise that resolves with `true` if someone chose the action, and `false` if the toast timed out or was dismissed. Do the work right away and undo it if asked, rather than waiting for the toast to go.",source:j,component:A},{title:`Withdraw`,description:"When what a toast offers goes away, abort its `signal`. The toast closes, or never shows if it's still waiting, and `show` resolves `false`.",source:P,component:N},{title:`In a dialog`,description:`A toast shown while a Dialog, Drawer or other Modal is open appears inside it, so its action can still be reached: a modal makes the rest of the page inert.`,source:R,component:L}],accessibility:[`The message is announced by a \`role="status"\` live region that's always on the page, so screen readers read it when it changes without moving focus. The action and dismiss buttons aren't part of the announcement.`,`Toasts appear in a region named "Notifications", so screen reader users can find one to act on it.`,`In the tab order, a toast comes right after whatever had focus when it appeared, so Tab reaches its action from there. When a toast that has focus goes away, focus goes back to where it came from.`,`The timer pauses while the pointer is over the toast or focus is inside it, so people have time to read it and reach its action. Escape dismisses it while it has focus.`,`Toasts show one at a time; more wait their turn.`,`Don't put anything only in a toast that people need later. Anything with an action should also be possible some other way, since a toast can time out before someone reaches it.`,`With reduced motion, toasts appear and disappear without sliding.`],api:[{name:`ToastProvider`,description:`Shows the toasts for everything inside it. Put it around your app once.`,rows:[{name:`children`,type:`Snippet`,description:`Your app.`}]},{name:`getToasts().show(options)`,description:"Shows a toast, after any already showing or waiting. Returns `Promise<boolean>`: `true` if someone chose the action.",rows:[{name:`message`,type:`string`,description:`What happened, in a short sentence.`},{name:`action`,type:`string`,description:`The label of a button, like "Undo" or "Retry".`},{name:`duration`,type:`number`,default:`5000`,description:"How long the toast shows, in milliseconds, not counting while the pointer or focus is on it. `Infinity` keeps it until it's dismissed."},{name:`signal`,type:`AbortSignal`,description:`Withdraws the toast when aborted, whether it's showing or waiting.`}]}]};export{z as n,B as t};