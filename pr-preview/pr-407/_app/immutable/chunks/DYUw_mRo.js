import{n}from"./BLXQ4ufn.js";import{$ as p,B as e,H as r,Ot as i,R as a,U as o,dt as s,et as c,f,kt as u,nt as d}from"./DJf6i8BK.js";import{n as l}from"./_iRIJbyT.js";import{t}from"./DFbizW3G.js";var m=e(`<h3 class="text-lg font-medium">Weekly report</h3> <p class="text-sm">12 tasks done, 3 in progress and 1 blocked.</p> <!>`,1),h=e(`<div class="flex items-center gap-2"><span class="font-medium">Sync engine</span> <!> <!></div>`),g=n({docs:()=>_}),_={intro:"A Surface is a `<div>` that speaks the [design language](/design-language): it takes `variant`, `color` and `shape`, and everything else is yours to set with `class`. Cards, panels and labels are surfaces, and so are Alert, Avatar, Chip and Skeleton, which are built on it.",examples:[{title:`Card`,description:'A surface that groups content people navigate to can be a landmark: give it `role="region"` and name it after its heading.',source:`<script lang="ts">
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
`,component:function(n){let p=r();t(n,{variant:`elevated`,shape:`md`,role:`region`,get"aria-labelledby"(){return`${p}-title`},class:`flex max-w-sm flex-col gap-2 p-4`,children:(n,e)=>{var r=m(),u=c(r),t=d(u,4);l(t,{variant:`tonal`,class:`self-end`,children:(n,p)=>{i();var e=o(`Open report`);a(n,e)},$$slots:{default:!0}}),s(()=>f(u,`id`,`${p}-title`)),a(n,r)},$$slots:{default:!0}})}},{title:`Labels`,description:"Small surfaces make labels. Layout, padding and text size come from `class`.",source:`<script lang="ts">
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
`,component:function(n){var e=h(),r=d(p(e),2);t(r,{variant:`tonal`,color:`tertiary`,shape:`full`,class:`px-2 text-xs`,children:(n,p)=>{i();var e=o(`Beta`);a(n,e)},$$slots:{default:!0}});var s=d(r,2);t(s,{variant:`filled`,color:`secondary`,shape:`xs`,class:`px-1 text-xs`,children:(n,p)=>{i();var e=o(`+3`);a(n,e)},$$slots:{default:!0}}),u(e),a(n,e)}}],accessibility:['A surface is a `<div>` with no role, so on its own it adds nothing for screen readers. Give it a role when it means something, like `role="region"` with `aria-labelledby`.','The `filled` and `tonal` variants set the text color with the background, from your theme\'s matching "on" color, so text stays readable.'],api:[{rows:[{name:`variant`,type:`"elevated" | "filled" | "tonal" | "outlined" | "plain" | "text"`,description:`The surface's container style. Without one, the surface has no background or outline.`},{name:`color`,type:`"primary" | "secondary" | "tertiary" | "error" | "plain" | "inherit"`,description:`The theme color the surface uses.`},{name:`shape`,type:`"none" | "xs" | "sm" | "md" | "lg" | "xl" | "full"`,description:`Corner rounding.`},{name:`el`,type:`HTMLElement`,description:"Bindable. The surface's `<div>`."},{name:`class`,type:`ClassValue`,description:`Classes for the surface. Your classes override the surface's.`},{name:`children`,type:`Snippet`,description:`The surface's content.`}],note:"Every other attribute, event handler and attachment passes through to the surface's `<div>`."}]};export{g as n,_ as t};