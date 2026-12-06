import{n as e}from"./XKyaHtl9.js";import{E as t,F as n,H as r,K as i,Q as a,U as o,V as s,bt as c,dt as l,ft as u,rt as d,st as f,ut as p,xt as m,yt as h}from"./DE1w6tlj.js";import{n as g}from"./CRQpPrUW.js";import{n as _}from"./DesR8fjG.js";import{n as v,t as y}from"./C138cWVV.js";import{t as b}from"./DSuN7wv7.js";var x=o(`<li class="px-4 py-2 text-sm text-m3-on-surface-variant">No files.</li>`);function S(e,o){c(o,!0);let S=_(),C=u(p([`Budget.xlsx`,`Roadmap.pdf`,`Team photo.jpg`]));async function w(e){let t=a(C).indexOf(e);l(C,a(C).filter(t=>t!==e),!0),await S.show({message:`Deleted ${e}`,action:`Undo`})&&l(C,a(C).toSpliced(t,0,e),!0)}v(e,{"aria-label":`Files`,class:`w-full max-w-sm`,children:(e,o)=>{var c=r(),l=f(c);t(l,16,()=>a(C),e=>e,(e,t)=>{y(e,{trailing:e=>{g(e,{variant:`plain`,get icon(){return b},get"aria-label"(){return`Delete ${t??``}`},onclick:()=>w(t)})},children:(e,r)=>{m();var a=i();d(()=>n(a,t)),s(e,a)},$$slots:{trailing:!0,default:!0}})},e=>{var t=x();s(e,t)}),s(e,c)},$$slots:{default:!0}}),h()}var C=`<script lang="ts">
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
`,w=e({docs:()=>T}),T={intro:"A toast is a brief message at the bottom of the screen about something that just happened, like \"Message archived\". It's Material 3's snackbar. It can offer one action, like Undo, and goes away on its own. It doesn't take focus or block the page, so people can keep working. Put `<ToastProvider>` around your app once, in the root `+layout.svelte`, and call `getToasts().show()` from anywhere inside it.",examples:[{title:`Undo`,description:"`show` returns a promise that resolves with `true` if someone chose the action, and `false` if the toast timed out or was dismissed. Do the work right away and undo it if asked, rather than waiting for the toast to go.",source:C,component:S}],accessibility:[`The message is announced by a \`role="status"\` live region that's always on the page, so screen readers read it when it changes without moving focus. The action and dismiss buttons aren't part of the announcement.`,`Toasts appear in a region named "Notifications", so screen reader users can find one to act on it.`,`The timer pauses while the pointer is over the toast or focus is inside it, so people have time to read it and reach its action. Escape dismisses it while it has focus.`,`Toasts show one at a time; more wait their turn.`,`Don't put anything only in a toast that people need later. Anything with an action should also be possible some other way, since a toast can time out before someone reaches it.`,`With reduced motion, toasts appear and disappear without sliding.`],api:[{name:`ToastProvider`,description:`Shows the toasts for everything inside it. Put it around your app once.`,rows:[{name:`children`,type:`Snippet`,description:`Your app.`}]},{name:`getToasts().show(options)`,description:"Shows a toast, after any already showing or waiting. Returns `Promise<boolean>`: `true` if someone chose the action.",rows:[{name:`message`,type:`string`,description:`What happened, in a short sentence.`},{name:`action`,type:`string`,description:`The label of a button, like "Undo" or "Retry".`},{name:`duration`,type:`number`,default:`5000`,description:"How long the toast shows, in milliseconds, not counting while the pointer or focus is on it. `Infinity` keeps it until it's dismissed."}]}]};export{w as n,T as t};