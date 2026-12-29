import{n as e}from"./BLXQ4ufn.js";import{$ as t,B as n,Dt as r,F as i,H as a,R as o,_t as s,dt as c,ht as l,it as u,k as d,mt as f,n as p,nt as m,p as h,r as g,tt as _}from"./DLTnKaJ4.js";import{t as v}from"./_tK3oCmQ.js";import{t as y}from"./Dj5JRuyA.js";var b={name:`volume-1`,size:24,node:[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`}]]};b.node;var x=new Set([`$$slots`,`$$events`,`$$legacy`]),S={name:`volume-2`,size:24,node:[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`}]]};S.node;var C=new Set([`$$slots`,`$$events`,`$$legacy`]),w={name:`volume-x`,size:24,node:[[`path`,{d:`M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z`}],[`path`,{d:`m16.5 14.5 5-5`}],[`path`,{d:`m16.5 9.5 5 5`}]]};w.node;var T=new Set([`$$slots`,`$$events`,`$$legacy`]),E=n(`<div class="flex w-full max-w-sm flex-col gap-2 pt-8"><label class="text-sm font-medium">Effort</label> <!></div>`),D=n(`<div class="flex w-full max-w-sm flex-col gap-2 pt-8"><div class="flex items-center gap-3"><!> <!></div> <p class="text-sm"> </p></div>`),O=e({docs:()=>k}),k={intro:`Sliders let people pick a number from a range by dragging, like a volume or a price limit.`,examples:[{title:`Volume`,description:"Name a slider with `aria-label` or a `<label>`. Use `oninput` to follow the value as it moves and `onchange` to act when someone lets go.",source:`<script lang="ts">
  import { Slider } from "#lib/index.js";
  import { Volume1, Volume2, VolumeX } from "@lucide/svelte";

  let volume = $state(40);
  let saved = $state(40);
<\/script>

<div class="flex w-full max-w-sm flex-col gap-2 pt-8">
  <div class="flex items-center gap-3">
    {#if volume === 0}
      <VolumeX size={20} aria-hidden="true" />
    {:else if volume < 50}
      <Volume1 size={20} aria-hidden="true" />
    {:else}
      <Volume2 size={20} aria-hidden="true" />
    {/if}
    <Slider
      bind:value={volume}
      format={(v) => \`\${v}%\`}
      aria-label="Volume"
      onchange={() => (saved = volume)}
    />
  </div>
  <p class="text-sm">Saved volume: {saved}%</p>
</div>
`,component:function(e){let n=l(40),a=l(40);var s=D(),h=t(s),E=t(h),O=e=>{{let t=e,n=p({size:20,"aria-hidden":`true`},T);y(t,g(()=>n,{get icon(){return w}}))}},k=e=>{{let t=e,n=p({size:20,"aria-hidden":`true`},x);y(t,g(()=>n,{get icon(){return b}}))}},A=e=>{{let t=e,n=p({size:20,"aria-hidden":`true`},C);y(t,g(()=>n,{get icon(){return S}}))}};d(E,e=>{u(n)===0?e(O):u(n)<50?e(k,1):e(A,-1)});var j=m(E,2);v(j,{format:e=>`${e}%`,"aria-label":`Volume`,onchange:()=>f(a,u(n),!0),get value(){return u(n)},set value(e){f(n,e,!0)}}),r(h);var M=m(h,2),N=_(M);r(s),c(()=>i(N,`Saved volume: ${u(a)??``}%`)),o(e,s)}},{title:`Steps with marks`,description:"A `step` and labeled `marks` turn a slider into a short scale. `format` gives each value a name, which screen readers announce instead of the number.",source:`<script lang="ts">
  import { Slider } from "#lib/index.js";

  const LEVELS = ["None", "Low", "Medium", "High", "Max"];

  const id = $props.id();
  let effort = $state(2);
<\/script>

<div class="flex w-full max-w-sm flex-col gap-2 pt-8">
  <label for="{id}-effort" class="text-sm font-medium">Effort</label>
  <Slider
    id="{id}-effort"
    bind:value={effort}
    min={0}
    max={LEVELS.length - 1}
    marks={LEVELS.map((label, value) => ({ value, label }))}
    format={(v) => LEVELS[v]}
    color="tertiary"
    size="md"
  />
</div>
`,component:function(e){let n=a(),i=[`None`,`Low`,`Medium`,`High`,`Max`],d=l(2);var p=E(),g=t(p),_=m(g,2);{let e=s(()=>i.length-1),t=s(()=>i.map((e,t)=>({value:t,label:e})));v(_,{get id(){return`${n}-effort`},min:0,get max(){return u(e)},get marks(){return u(t)},format:e=>i[e],color:`tertiary`,size:`md`,get value(){return u(d)},set value(e){f(d,e,!0)}})}r(p),c(()=>h(g,`for`,`${n}-effort`)),o(e,p)}}],accessibility:['Slider renders a native `<input type="range">`. Arrow keys move it by a step, Page Up and Page Down by larger jumps, and Home and End to the ends.','Give it a name with a `<label>` or `aria-label`. `format` also sets `aria-valuetext`, so screen readers announce "40%" or "Medium" rather than a bare number.',`The thumb and filled track use the slider's color, including plain and inherit, and keyboard focus draws an outline around the thumb.`,`Marks and the value label are decoration; the input's value text carries their meaning.`],api:[{rows:[{name:`value`,type:`number`,description:`Bindable. The chosen number. Without one, a slider starts in the middle, as a native range input does.`},{name:`min`,type:`number`,default:`0`,description:`The smallest value.`},{name:`max`,type:`number`,default:`100`,description:`The largest value.`},{name:`step`,type:`number | "any"`,default:`1`,description:`The increment between values.`},{name:`marks`,type:`{ value: number; label?: string }[]`,description:`Dots on the track, with optional labels below.`},{name:`format`,type:`(value: number) => string`,description:`Turns the value into text for the value label and for screen readers.`},{name:`showValue`,type:`boolean`,default:`false`,description:`Always show the value label. Otherwise it shows while someone hovers, drags or focuses the slider with the keyboard.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,default:`"primary"`,description:`The color of the thumb and the filled track.`},{name:`size`,type:`"xs" | "sm" | "md" | "lg" | "xl"`,default:`"sm"`,description:`The thumb, 12 to 28 pixels, on an input 20 to 36 pixels tall that sits inside the shared row.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,default:`"full"`,description:`Corner rounding, for the track and the thumb.`},{name:`el`,type:`HTMLInputElement`,description:"Bindable. The `<input>`."},{name:`class`,type:`ClassValue`,description:`Classes for the slider's wrapper, which also holds the marks and value label. Use it to set the width.`}],note:"Every other attribute, event handler and attachment passes through to the `<input>`, including `name`, `disabled`, `oninput` and `onchange`."}]};export{O as n,k as t};