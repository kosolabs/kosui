import{n as e}from"./BLXQ4ufn.js";import{$ as T,Dt as S,Et as r,G as i,H as a,L as o,P,Q as c,R as l,_t as u,bt as d,et as f,mt as p,nt as m,pt as h,rt as g,tt as _,ut as v,w,xt as b,z as x}from"./Cbzvd-rd.js";import{n}from"./BggvQJ47.js";import{n as C}from"./Caix-zxm.js";import{n as y,t}from"./D-cSWiqc.js";import{t as E}from"./DTh-F5n5.js";import{t as D}from"./jCZEr_dv.js";import{t as O}from"./mus9VTd0.js";var k=x(`<li class="px-4 py-2 text-sm text-m3-on-surface-variant">No files.</li>`),A=x(`<div class="flex flex-col items-center gap-3"><div class="flex gap-2"><!> <!></div> <p class="text-sm" aria-live="polite"> </p></div>`),j=x(`<form class="flex items-end gap-2"><label class="flex grow flex-col gap-1">Email <!></label> <!></form>`),M=x(`<div class="flex flex-col items-center gap-3"><!> <p class="text-sm" aria-live="polite"> </p></div> <!>`,1),N=e({docs:()=>s}),s={intro:"A toast is a brief message at the bottom of the screen about something that just happened, like \"Message archived\". It's Material 3's snackbar. It can offer one action, like Undo, and goes away on its own. It doesn't take focus or block the page, so people can keep working. Put `<ToastProvider>` around your app once, in the root `+layout.svelte`, and call `getToasts().show()` from anywhere inside it.",examples:[{title:`Undo`,description:"`show` returns a promise that resolves with `true` if someone chose the action, and `false` if the toast timed out or was dismissed. Do the work right away and undo it if asked, rather than waiting for the toast to go.",source:`<script lang="ts">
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
`,component:function(e,S){b(S,!0);let i=C(),c=p(m([`Budget.xlsx`,`Roadmap.pdf`,`Team photo.jpg`]));async function u(e){let T=g(c).indexOf(e);h(c,g(c).filter(T=>T!==e),!0),await i.show({message:`Deleted ${e}`,action:`Undo`})&&h(c,g(c).toSpliced(T,0,e),!0)}y(e,{"aria-label":`Files`,class:`w-full max-w-sm`,children:(e,S)=>{var i=l(),d=T(i);w(d,16,()=>g(c),e=>e,(e,T)=>{t(e,{trailing:e=>{n(e,{variant:`plain`,get icon(){return E},get"aria-label"(){return`Delete ${T??``}`},onclick:()=>u(T)})},children:(e,S)=>{r();var i=a();v(()=>P(i,T)),o(e,i)},$$slots:{trailing:!0,default:!0}})},e=>{var T=k();o(e,T)}),o(e,i)},$$slots:{default:!0}}),d()}},{title:`Withdraw`,description:"When what a toast offers goes away, abort its `signal`. The toast closes, or never shows if it's still waiting, and `show` resolves `false`.",source:`<script lang="ts">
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
`,component:function(e,T){b(T,!0);let i=C(),l=p(void 0),m=p(`Nothing shared yet`);var w=A(),x=c(w),y=c(x);n(y,{variant:`filled`,onclick:async function(){h(l,g(l)??new AbortController,!0),h(m,`Sam is sharing Roadmap.pdf`),await i.show({message:`Sam shared Roadmap.pdf`,action:`Open`,signal:g(l).signal})&&h(m,`Opened Roadmap.pdf`)},children:(e,T)=>{r();var S=a(`Share as Sam`);o(e,S)},$$slots:{default:!0}});var t=_(y,2);{let e=u(()=>!g(l));n(t,{variant:`outlined`,onclick:function(){g(l)?.abort(),h(l,void 0),h(m,`Sam stopped sharing Roadmap.pdf`)},get disabled(){return g(e)},children:(e,T)=>{r();var S=a(`Stop sharing`);o(e,S)},$$slots:{default:!0}})}S(x);var E=_(x,2),D=f(E,!0);S(w),v(()=>P(D,g(m))),o(e,w),d()}},{title:`In a dialog`,description:`A toast shown while a Dialog, Drawer or other Modal is open appears inside it, so its action can still be reached: a modal makes the rest of the page inert.`,source:`<script lang="ts">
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
`,component:function(e,l){b(l,!0);let u=C(),w=p(!1),x=p(m([]));async function y(e){e.preventDefault();let T=e.currentTarget,S=String(new FormData(T).get(`email`));T.reset(),h(x,[...g(x),S],!0),await u.show({message:`Invited ${S}`,action:`Undo`})&&h(x,g(x).filter(e=>e!==S),!0)}var t=M(),E=T(t),k=c(E);n(k,{variant:`tonal`,onclick:()=>h(w,!0),children:(e,T)=>{r();var S=a(`Invite people`);o(e,S)},$$slots:{default:!0}});var A=_(k,2),N=f(A,!0);S(E);var s=_(E,2);D(s,{title:`Invite people`,get open(){return g(w)},set open(e){h(w,e,!0)},actions:e=>{n(e,{variant:`filled`,onclick:()=>h(w,!1),children:(e,T)=>{r();var S=a(`Done`);o(e,S)},$$slots:{default:!0}})},children:(e,T)=>{var P=j(),l=c(P),u=_(c(l));O(u,{type:`email`,name:`email`,required:!0}),S(l);var d=_(l,2);n(d,{type:`submit`,variant:`tonal`,children:(e,T)=>{r();var S=a(`Invite`);o(e,S)},$$slots:{default:!0}}),S(P),i(`submit`,P,y),o(e,P)},$$slots:{actions:!0,default:!0}}),v(e=>P(N,e),[()=>g(x).length?`Invited ${g(x).join(`, `)}`:`No one invited yet`]),o(e,t),d()}}],accessibility:[`The message is announced by a \`role="status"\` live region that's always on the page, so screen readers read it when it changes without moving focus. The action and dismiss buttons aren't part of the announcement.`,`Toasts appear in a region named "Notifications", so screen reader users can find one to act on it.`,`In the tab order, a toast comes right after whatever had focus when it appeared, so Tab reaches its action from there. When a toast that has focus goes away, focus goes back to where it came from.`,`The timer pauses while the pointer is over the toast or focus is inside it, so people have time to read it and reach its action. Escape dismisses it while it has focus.`,`Toasts show one at a time; more wait their turn.`,`Don't put anything only in a toast that people need later. Anything with an action should also be possible some other way, since a toast can time out before someone reaches it.`,`With reduced motion, toasts appear and disappear without sliding.`],api:[{name:`ToastProvider`,description:`Shows the toasts for everything inside it. Put it around your app once.`,rows:[{name:`children`,type:`Snippet`,description:`Your app.`}]},{name:`getToasts().show(options)`,description:"Shows a toast, after any already showing or waiting. Returns `Promise<boolean>`: `true` if someone chose the action.",rows:[{name:`message`,type:`string`,description:`What happened, in a short sentence.`},{name:`action`,type:`string`,description:`The label of a button, like "Undo" or "Retry".`},{name:`duration`,type:`number`,default:`5000`,description:"How long the toast shows, in milliseconds, not counting while the pointer or focus is on it. `Infinity` keeps it until it's dismissed."},{name:`signal`,type:`AbortSignal`,description:`Withdraws the toast when aborted, whether it's showing or waiting.`}]}]};export{N as n,s as t};