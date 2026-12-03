import{n as e}from"./XKyaHtl9.js";import{G as t,K as n,St as r,U as i,V as a,lt as o,ot as s,p as c,rt as l,st as u,xt as d}from"./DE1w6tlj.js";import{n as f}from"./LIkNkBxK.js";import{t as p}from"./CpLYwSSs.js";var m=i(`<h3 class="text-lg font-medium">Weekly report</h3> <p class="text-sm">12 tasks done, 3 in progress and 1 blocked.</p> <!>`,1);function h(e){let r=t();p(e,{variant:`elevated`,shape:`md`,role:`region`,get"aria-labelledby"(){return`${r}-title`},class:`flex max-w-sm flex-col gap-2 p-4`,children:(e,t)=>{var i=m(),s=u(i),p=o(s,4);f(p,{variant:`tonal`,class:`self-end`,children:(e,t)=>{d();var r=n(`Open report`);a(e,r)},$$slots:{default:!0}}),l(()=>c(s,`id`,`${r}-title`)),a(e,i)},$$slots:{default:!0}})}var g=i(`<div class="flex items-center gap-2"><span class="font-medium">Sync engine</span> <!> <!></div>`);function _(e){var t=g(),i=o(s(t),2);p(i,{variant:`tonal`,color:`tertiary`,shape:`full`,class:`px-2 text-xs`,children:(e,t)=>{d();var r=n(`Beta`);a(e,r)},$$slots:{default:!0}});var c=o(i,2);p(c,{variant:`filled`,color:`secondary`,shape:`xs`,class:`px-1 text-xs`,children:(e,t)=>{d();var r=n(`+3`);a(e,r)},$$slots:{default:!0}}),r(t),a(e,t)}var v=`<script lang="ts">
  import { Button, Surface } from "#lib/index.js";

  const id = $props.id();
<\/script>

<Surface
  variant="elevated"
  shape="md"
  role="region"
  aria-labelledby="{id}-title"
  class="flex max-w-sm flex-col gap-2 p-4"
>
  <h3 id="{id}-title" class="text-lg font-medium">Weekly report</h3>
  <p class="text-sm">12 tasks done, 3 in progress and 1 blocked.</p>
  <Button variant="tonal" class="self-end">Open report</Button>
</Surface>
`,y=`<script lang="ts">
  import { Surface } from "#lib/index.js";
<\/script>

<div class="flex items-center gap-2">
  <span class="font-medium">Sync engine</span>
  <Surface variant="tonal" color="tertiary" shape="full" class="px-2 text-xs">
    Beta
  </Surface>
  <Surface variant="filled" color="secondary" shape="xs" class="px-1 text-xs">
    +3
  </Surface>
</div>
`,b=e({docs:()=>x}),x={intro:"A Surface is a `<div>` that speaks the [design language](/design-language): it takes `variant`, `color` and `shape`, and everything else is yours to set with `class`. Cards, panels and labels are surfaces, and so are Alert, Avatar, Chip and Skeleton, which are built on it.",examples:[{title:`Card`,description:'A surface that groups content people navigate to can be a landmark: give it `role="region"` and name it after its heading.',source:v,component:h},{title:`Labels`,description:"Small surfaces make labels. Layout, padding and text size come from `class`.",source:y,component:_}],accessibility:['A surface is a `<div>` with no role, so on its own it adds nothing for screen readers. Give it a role when it means something, like `role="region"` with `aria-labelledby`.','The `filled` and `tonal` variants set the text color with the background, from your theme\'s matching "on" color, so text stays readable.'],api:[{rows:[{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,description:`The surface's container style. Without one, the surface has no background or outline.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:`The theme color the surface uses.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,description:`Corner rounding.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The surface's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the surface. Your classes override the surface's.`},{name:`children`,type:`Snippet`,description:`The surface's content.`}],note:"Every other attribute, event handler and attachment passes through to the surface's `<div>`."}]};export{b as n,x as t};