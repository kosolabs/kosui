import{n as e}from"./BLXQ4ufn.js";import{$ as t,Et as n,H as r,L as i,Q as a,Tt as o,V as s,f as c,tt as l,ut as u,z as d}from"./ItJrAwJh.js";import{n as f}from"./axD4XGDC.js";import{t as p}from"./qMaP7gN1.js";var m=d(`<h3 class="text-lg font-medium">Weekly report</h3> <p class="text-sm">12 tasks done, 3 in progress and 1 blocked.</p> <!>`,1),h=d(`<div class="flex items-center gap-2"><span class="font-medium">Sync engine</span> <!> <!></div>`),g=e({docs:()=>_}),_={intro:"A Surface is a `<div>` that speaks the [design language](/design-language): it takes `variant`, `color` and `shape`, and everything else is yours to set with `class`. Cards, panels and labels are surfaces, and so are Alert, Avatar, Chip and Skeleton, which are built on it.",examples:[{title:`Card`,description:'A surface that groups content people navigate to can be a landmark: give it `role="region"` and name it after its heading.',source:`<script lang="ts">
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
`,component:function(e){let n=s();p(e,{variant:`elevated`,shape:`md`,role:`region`,get"aria-labelledby"(){return`${n}-title`},class:`flex max-w-sm flex-col gap-2 p-4`,children:(e,a)=>{var s=m(),d=t(s),p=l(d,4);f(p,{variant:`tonal`,class:`self-end`,children:(e,t)=>{o();var n=r(`Open report`);i(e,n)},$$slots:{default:!0}}),u(()=>c(d,`id`,`${n}-title`)),i(e,s)},$$slots:{default:!0}})}},{title:`Labels`,description:"Small surfaces make labels. Layout, padding and text size come from `class`.",source:`<script lang="ts">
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
`,component:function(e){var t=h(),s=l(a(t),2);p(s,{variant:`tonal`,color:`tertiary`,shape:`full`,class:`px-2 text-xs`,children:(e,t)=>{o();var n=r(`Beta`);i(e,n)},$$slots:{default:!0}});var c=l(s,2);p(c,{variant:`filled`,color:`secondary`,shape:`xs`,class:`px-1 text-xs`,children:(e,t)=>{o();var n=r(`+3`);i(e,n)},$$slots:{default:!0}}),n(t),i(e,t)}}],accessibility:['A surface is a `<div>` with no role, so on its own it adds nothing for screen readers. Give it a role when it means something, like `role="region"` with `aria-labelledby`.','The `filled` and `tonal` variants set the text color with the background, from your theme\'s matching "on" color, so text stays readable.'],api:[{rows:[{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,description:`The surface's container style. Without one, the surface has no background or outline.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:`The theme color the surface uses.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,description:`Corner rounding.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The surface's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the surface. Your classes override the surface's.`},{name:`children`,type:`Snippet`,description:`The surface's content.`}],note:"Every other attribute, event handler and attachment passes through to the surface's `<div>`."}]};export{g as n,_ as t};