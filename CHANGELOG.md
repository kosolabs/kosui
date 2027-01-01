# kosui

## [0.19.0](https://github.com/kosolabs/kosui/compare/v0.18.0...v0.19.0) (2027-01-01)


### Features

* Toasts tell timing out from being dismissed ([#412](https://github.com/kosolabs/kosui/issues/412)) ([f5a53b6](https://github.com/kosolabs/kosui/commit/f5a53b6abd62d5efe278a3caa1c68b299915ad24))

## [0.18.0](https://github.com/kosolabs/kosui/compare/v0.17.0...v0.18.0) (2027-01-01)


### ⚠ BREAKING CHANGES

* Markdown's snippets receive Kosui's own `MarkdownTokens` instead of marked's `Tokens`. Most fields keep their names. A task list's checkbox is now `task` and `checked` on `listItem`, and `lang` on `code` is only the language, with the rest of the fence's text in `info`.

### Features

* Add MarkdownEditor ([#404](https://github.com/kosolabs/kosui/issues/404)) ([e66a499](https://github.com/kosolabs/kosui/commit/e66a499d158f75e323b27af6e29325aa6a6bedf4))
* Ctrl+Enter or ⌘Enter opens the link at MarkdownEditor's cursor ([#410](https://github.com/kosolabs/kosui/issues/410)) ([c956998](https://github.com/kosolabs/kosui/commit/c95699818de1c3c88b6e03600f30e1fc6f9c212f))
* Links in MarkdownEditor open when clicked ([#409](https://github.com/kosolabs/kosui/issues/409)) ([2e7fbd1](https://github.com/kosolabs/kosui/commit/2e7fbd1fd629a95f9f1d6d61cdd8054c9637d218))
* Markdown plugins can add syntax and draw code blocks ([#403](https://github.com/kosolabs/kosui/issues/403)) ([301035c](https://github.com/kosolabs/kosui/commit/301035cd9ebb7ecd32084f86ca149a0ed9909bc7))


### Bug Fixes

* CommandPalette shows one scroll bar when a long list has shortcuts ([#411](https://github.com/kosolabs/kosui/issues/411)) ([03ff787](https://github.com/kosolabs/kosui/commit/03ff78785d8cf837f3533f98f6a70eebfd81b66d))
* MarkdownEditor takes focus in a dialog and fills its height ([#407](https://github.com/kosolabs/kosui/issues/407)) ([b6854c6](https://github.com/kosolabs/kosui/commit/b6854c64fb1ca55700abdc3961292756f7399ec5))
* MarkdownEditor's caret is one line tall beside a wrapped placeholder ([#408](https://github.com/kosolabs/kosui/issues/408)) ([8b26479](https://github.com/kosolabs/kosui/commit/8b26479dc1dd5886ae8d02bce566be51b736876e))

## [0.17.0](https://github.com/kosolabs/kosui/compare/v0.16.0...v0.17.0) (2026-12-30)


### Features

* CommandPalette groups actions under category headings ([#392](https://github.com/kosolabs/kosui/issues/392)) ([779e6b8](https://github.com/kosolabs/kosui/commit/779e6b80a11169dcd9eda97b7f1e85c34e77b3fe))
* List rows lift and follow the pointer when dragged ([#384](https://github.com/kosolabs/kosui/issues/384)) ([8902485](https://github.com/kosolabs/kosui/commit/890248573e13a3de1e3cf51db690247e80ccedb5))
* Support Safari on iOS 18 with polyfills ([#394](https://github.com/kosolabs/kosui/issues/394)) ([ea4f620](https://github.com/kosolabs/kosui/commit/ea4f6206d4b52a55bf76ff3e7c637d09dca72a1a))


### Bug Fixes

* Buttons hide at the same moment as their container ([#383](https://github.com/kosolabs/kosui/issues/383)) ([015a0f5](https://github.com/kosolabs/kosui/commit/015a0f555da49ec564732c7154fe753edb967188))
* Require Svelte 5.56.5 and replace syntax Svelte deprecated ([#396](https://github.com/kosolabs/kosui/issues/396)) ([a949b36](https://github.com/kosolabs/kosui/commit/a949b3619ff797d2285a124d9ac6cb6f2ae172fa))

## [0.16.0](https://github.com/kosolabs/kosui/compare/v0.15.0...v0.16.0) (2026-12-19)


### Features

* Withdraw a toast by aborting its signal ([#379](https://github.com/kosolabs/kosui/issues/379)) ([b49fd64](https://github.com/kosolabs/kosui/commit/b49fd642e84c7514f89a26ab8611863f4ff228c2))


### Bug Fixes

* A pending dialog from DialogProvider stays above modals opened after it ([#380](https://github.com/kosolabs/kosui/issues/380)) ([b71160a](https://github.com/kosolabs/kosui/commit/b71160a84ec6ace0394b9a50b83eca32bac9fd0f))
* Side sheets move to the bottom at Tailwind's sm breakpoint ([#377](https://github.com/kosolabs/kosui/issues/377)) ([a2f2579](https://github.com/kosolabs/kosui/commit/a2f2579396466e1fd127fc031577c6909a51b3f8))

## [0.15.0](https://github.com/kosolabs/kosui/compare/v0.14.1...v0.15.0) (2026-12-16)


### Features

* Command palette search ignores accents ([#374](https://github.com/kosolabs/kosui/issues/374)) ([9cde014](https://github.com/kosolabs/kosui/commit/9cde014b295780973aaf3a9890733353808ce9ca))
* ListItem rows can be buttons, and take link attributes ([#369](https://github.com/kosolabs/kosui/issues/369)) ([86ccf70](https://github.com/kosolabs/kosui/commit/86ccf7051f00bd631eceed5ab4f1caafd7af2f00))
* Sheet, TopAppBar and FloatingToolbar keep clear of safe areas ([#370](https://github.com/kosolabs/kosui/issues/370)) ([94d5a8c](https://github.com/kosolabs/kosui/commit/94d5a8c5f8777196fe43eab52245bdb96f220a4a))


### Bug Fixes

* A Modal reopened while closing gets focus back ([#376](https://github.com/kosolabs/kosui/issues/376)) ([ca30458](https://github.com/kosolabs/kosui/commit/ca304588194cf7bfbd8e3c15e8057313c2a386e5))
* A modal Sheet takes focus itself when it opens ([#371](https://github.com/kosolabs/kosui/issues/371)) ([f7cd3d6](https://github.com/kosolabs/kosui/commit/f7cd3d66a93f13d4edfc87a34be51493cedc050d))
* A plain or text Button keeps its shape when pressed ([#375](https://github.com/kosolabs/kosui/issues/375)) ([555b75d](https://github.com/kosolabs/kosui/commit/555b75dc55fc6ce143a4a8febb399ba45e7886ff))

## [0.14.1](https://github.com/kosolabs/kosui/compare/v0.14.0...v0.14.1) (2026-12-15)


### Bug Fixes

* A disabled button has a container only if it has one enabled ([#366](https://github.com/kosolabs/kosui/issues/366)) ([e984ddd](https://github.com/kosolabs/kosui/commit/e984dddc9a4f7c6afbe76481799eb6caf4bfdf46))
* A dragged List row has an opaque drag image ([#368](https://github.com/kosolabs/kosui/issues/368)) ([b2cb462](https://github.com/kosolabs/kosui/commit/b2cb462844bbcf6f53afbfc595b77a99d349d50f))

## [0.14.0](https://github.com/kosolabs/kosui/compare/v0.13.1...v0.14.0) (2026-12-15)


### ⚠ BREAKING CHANGES

* ToggleGroup is now ButtonGroup. Its children are still ToggleButton. The chosen button fills with the group's color and rounds fully instead of showing a checkmark. ButtonGroup takes a variant (elevated, filled, tonal or outlined; default filled), and color defaults per variant instead of to secondary.

### Features

* Add Sheet ([#362](https://github.com/kosolabs/kosui/issues/362)) ([6b587a0](https://github.com/kosolabs/kosui/commit/6b587a000d07a698264b0c7a9e50b8a10ba76569))
* Button Group replaces Toggle Group ([#365](https://github.com/kosolabs/kosui/issues/365)) ([0ba339b](https://github.com/kosolabs/kosui/commit/0ba339be7972d8686492954733825fd9c3f15523))

## [0.13.1](https://github.com/kosolabs/kosui/compare/v0.13.0...v0.13.1) (2026-12-13)


### Bug Fixes

* Toggle Group labels stay on one line ([#358](https://github.com/kosolabs/kosui/issues/358)) ([f3f6417](https://github.com/kosolabs/kosui/commit/f3f64176c014d226bec768297bc1a601d3c9af6f))

## [0.13.0](https://github.com/kosolabs/kosui/compare/v0.12.0...v0.13.0) (2026-12-13)


### ⚠ BREAKING CHANGES

* A NavItem's text at lg is 14px rather than 16px, and a horizontal Navigation Bar is 16px shorter.
* Avatar defaults to color="primary"; pass color="secondary" for the old look.
* Chip defaults to variant="outlined" and a color that follows the variant; pass variant="filled" color="primary" for the old look.
* Toggle Group defaults to the secondary color, and the chosen segment fills with <color>-container rather than <color>.
* Tonal, outlined and plain Buttons no longer default to the primary color; pass color="primary" for the old look. Fab defaults to the tonal variant.
* Hover and focus no longer change a button's opacity; they add a background-image layer.
* Size components on Material 3's heights ([#314](https://github.com/kosolabs/kosui/issues/314))

### Features

* A Checkbox's fill and mark grow in when checked ([#353](https://github.com/kosolabs/kosui/issues/353)) ([0d0e014](https://github.com/kosolabs/kosui/commit/0d0e0147bff082c9ef4face0b0d8442efa27e43e))
* A Radio's dot grows in when chosen ([#352](https://github.com/kosolabs/kosui/issues/352)) ([dfb2fcf](https://github.com/kosolabs/kosui/commit/dfb2fcffb6b443e14b06a2b65eea941def6d811c))
* A Switch's handle grows as it turns on ([#356](https://github.com/kosolabs/kosui/issues/356)) ([3a2c8df](https://github.com/kosolabs/kosui/commit/3a2c8dff3152dd47d52cf56bbe570a1b9ded50bc))
* A Toggle Group's check draws in as its label slides over ([#354](https://github.com/kosolabs/kosui/issues/354)) ([d819dc0](https://github.com/kosolabs/kosui/commit/d819dc0017d2a9352d6f8763ad9baa937aac3ee3))
* Avatar defaults to primary-container, like Material 3's ([#337](https://github.com/kosolabs/kosui/issues/337)) ([cfe844f](https://github.com/kosolabs/kosui/commit/cfe844f1291551b66aaf5b80f034a2214a82cf2e))
* Button and Fab follow Material 3's type, icons and colors ([#332](https://github.com/kosolabs/kosui/issues/332)) ([d8b2873](https://github.com/kosolabs/kosui/commit/d8b28733ccdb5a1bdbb47d2be4643e1a43fe9444))
* Button takes a badge, which sits on its icon ([#327](https://github.com/kosolabs/kosui/issues/327)) ([866af41](https://github.com/kosolabs/kosui/commit/866af410997f3b23f026e15930da766a9e758d68))
* Button, Pagination and Chip icons follow Material 3's sizes ([#328](https://github.com/kosolabs/kosui/issues/328)) ([ebe2201](https://github.com/kosolabs/kosui/commit/ebe2201e2e6a492fc3700b373cd85eaa2e5aaee2))
* Chip is outlined by default, like Material 3's input chip ([#334](https://github.com/kosolabs/kosui/issues/334)) ([d59e42a](https://github.com/kosolabs/kosui/commit/d59e42a968d3692ed68c588b22c1c1c501e2ec12))
* Fields have Material 3's 16px leading padding at every size ([#336](https://github.com/kosolabs/kosui/issues/336)) ([474ca90](https://github.com/kosolabs/kosui/commit/474ca90af2cb4e74f36193beecb1d613b632f676))
* Menu and command palette icons follow Material 3's sizes ([#330](https://github.com/kosolabs/kosui/issues/330)) ([756a28f](https://github.com/kosolabs/kosui/commit/756a28f96bd969e0d7ad4189cfa714b9dc85cfca))
* Menus follow Material 3's menu padding, color and type ([#335](https://github.com/kosolabs/kosui/issues/335)) ([7a074cc](https://github.com/kosolabs/kosui/commit/7a074cc5b2a30ff2ac6c71392d31574f8b437fe3))
* Menus round like Material 3's, with nested item corners ([#322](https://github.com/kosolabs/kosui/issues/322)) ([2ff911d](https://github.com/kosolabs/kosui/commit/2ff911d5351e457ddcb40dccea8c1bbe6f83bd55))
* Navigation follows Material 3's drawer items and 64px bar ([#338](https://github.com/kosolabs/kosui/issues/338)) ([0ce2628](https://github.com/kosolabs/kosui/commit/0ce262872a691c7f7ddfc23558d75edd007178e0))
* Size components on Material 3's heights ([#314](https://github.com/kosolabs/kosui/issues/314)) ([700bbe8](https://github.com/kosolabs/kosui/commit/700bbe8bbeadab28b4ff876ec6eab30069ce2fab))
* State layers and elevation levels follow Material 3 ([#331](https://github.com/kosolabs/kosui/issues/331)) ([aa6fe8b](https://github.com/kosolabs/kosui/commit/aa6fe8b9f763ae0875b1a6792d9e244b98497c4d))
* The Navigation Bar pill grows from its center ([#351](https://github.com/kosolabs/kosui/issues/351)) ([3df4e37](https://github.com/kosolabs/kosui/commit/3df4e3750b9c8daa4fa8ab0458534c8f11f81d41))
* The Tabs indicator slides to the chosen tab ([#350](https://github.com/kosolabs/kosui/issues/350)) ([a8686d1](https://github.com/kosolabs/kosui/commit/a8686d174f50c8f0b8e931b71dfde578cfc1d2bc))
* Toggle Group follows Material 3's segmented button ([#333](https://github.com/kosolabs/kosui/issues/333)) ([9e3e307](https://github.com/kosolabs/kosui/commit/9e3e30709041906a6e9437b6fae8f372d89dbe63))
* Toggle Group marks the chosen button with a checkmark ([#347](https://github.com/kosolabs/kosui/issues/347)) ([e1797ea](https://github.com/kosolabs/kosui/commit/e1797eac1b83ab8e6c82f069e83d43dce29e4d66))


### Bug Fixes

* A list row with a drag handle stays 56px ([#339](https://github.com/kosolabs/kosui/issues/339)) ([c615be0](https://github.com/kosolabs/kosui/commit/c615be0ed20940d3c2b9aa47091691aeec8fcc24))
* A rich Tooltip has no border ([#344](https://github.com/kosolabs/kosui/issues/344)) ([327041e](https://github.com/kosolabs/kosui/commit/327041e89998a0e1ed99254a2bc766acad4c41c0))
* Avatar initials are centered on their capitals ([#345](https://github.com/kosolabs/kosui/issues/345)) ([15ef96d](https://github.com/kosolabs/kosui/commit/15ef96d12fa079ff0361a0c6df320d8fc83e903a))
* Badge labels are medium weight ([#341](https://github.com/kosolabs/kosui/issues/341)) ([1cd179c](https://github.com/kosolabs/kosui/commit/1cd179cd3c54d33719ab27a583754d493a43fd3a))
* Filled fields round only their top corners, rich tooltips are 12px ([#323](https://github.com/kosolabs/kosui/issues/323)) ([1074b97](https://github.com/kosolabs/kosui/commit/1074b9796ac441c587ea61148ed6c78b1659dbc5))
* List rows follow Material 3's spacing and two-line height ([#343](https://github.com/kosolabs/kosui/issues/343)) ([af6c9c9](https://github.com/kosolabs/kosui/commit/af6c9c9da7c02b414836815d449e3a9184dc5abb))
* Navigation Bar and Radio stay still when motion is reduced ([#355](https://github.com/kosolabs/kosui/issues/355)) ([23c83ab](https://github.com/kosolabs/kosui/commit/23c83ab28efc8511a4d29bcd6709ea60426c1a85))
* Overlays sit at Material 3's elevation levels ([#340](https://github.com/kosolabs/kosui/issues/340)) ([14ff934](https://github.com/kosolabs/kosui/commit/14ff9340f9761c67164deccffb60b27091d46f9e))

## [0.12.0](https://github.com/kosolabs/kosui/compare/v0.11.0...v0.12.0) (2026-12-08)


### Features

* Add Tree ([#308](https://github.com/kosolabs/kosui/issues/308)) ([cff7484](https://github.com/kosolabs/kosui/commit/cff74841c1aa0126944896ec1fcef4d4a6346560))
* Add TreeGrid ([#311](https://github.com/kosolabs/kosui/issues/311)) ([a386bca](https://github.com/kosolabs/kosui/commit/a386bcab006b7a54d79417563ecbd9b134267c7a))
* Drag List rows with the browser's drag and drop ([#307](https://github.com/kosolabs/kosui/issues/307)) ([19711f9](https://github.com/kosolabs/kosui/commit/19711f926d4a8e3c50067f756c077a5821ae9ecc))
* Move Tree rows by dragging or with Alt and the arrows ([#310](https://github.com/kosolabs/kosui/issues/310)) ([aca34c7](https://github.com/kosolabs/kosui/commit/aca34c7508b5723e55fe9ffff0374ed3150290dd))

## [0.11.0](https://github.com/kosolabs/kosui/compare/v0.10.1...v0.11.0) (2026-12-08)


### Features

* Reorder List rows by dragging a handle ([#305](https://github.com/kosolabs/kosui/issues/305)) ([b7ebc24](https://github.com/kosolabs/kosui/commit/b7ebc24d2e954eef2cb7758dc99e75287feaf130))

## [0.10.1](https://github.com/kosolabs/kosui/compare/v0.10.0...v0.10.1) (2026-12-08)


### Continuous Integration

* Publish the version release-please tagged ([#301](https://github.com/kosolabs/kosui/issues/301)) ([478fc90](https://github.com/kosolabs/kosui/commit/478fc9019e6731351af3aa200d1183b7d3b28240))

## [0.10.0](https://github.com/kosolabs/kosui/compare/v0.9.0...v0.10.0) (2026-12-06)


### Features

* Add List ([#285](https://github.com/kosolabs/kosui/issues/285)) ([5bed6e1](https://github.com/kosolabs/kosui/commit/5bed6e1cbd0b716668d45c83d66ff5cf68bf081d))
* Add Navigation Bar, which is a rail when vertical ([#287](https://github.com/kosolabs/kosui/issues/287)) ([2abca4c](https://github.com/kosolabs/kosui/commit/2abca4c28d5caae4c0071b947252b9972637ae40))
* Add Table ([#284](https://github.com/kosolabs/kosui/issues/284)) ([220dbb1](https://github.com/kosolabs/kosui/commit/220dbb1c490ac5eec1f439a41215c88a6b2f8f24))
* Add Toast ([#288](https://github.com/kosolabs/kosui/issues/288)) ([53f3a34](https://github.com/kosolabs/kosui/commit/53f3a34d50f21a04d4d18c338dffd9e4433db99b))
* Add Top App Bar ([#286](https://github.com/kosolabs/kosui/issues/286)) ([de00dac](https://github.com/kosolabs/kosui/commit/de00dac52d82e22ee76eac2d2bae542b4b82740d))


### Bug Fixes

* Default theme matches Material's current color rules ([#292](https://github.com/kosolabs/kosui/issues/292)) ([6c676e4](https://github.com/kosolabs/kosui/commit/6c676e44883d054148128292eea98e65095ab7da))
* Toasts work over modals, and Tab reaches them from where you were ([#295](https://github.com/kosolabs/kosui/issues/295)) ([f114a5d](https://github.com/kosolabs/kosui/commit/f114a5d0342065e4ef171f48b9071abbb62bf0c4))

## [0.9.0](https://github.com/kosolabs/kosui/compare/v0.8.0...v0.9.0) (2026-12-04)


### Features

* Add Floating Toolbar ([#277](https://github.com/kosolabs/kosui/issues/277)) ([e8427cf](https://github.com/kosolabs/kosui/commit/e8427cf266fff92b9a52ebfc1d6fbd92bbdfcd3f))
* Floating Toolbar can be vertical, or turn at the sides ([#279](https://github.com/kosolabs/kosui/issues/279)) ([325d68a](https://github.com/kosolabs/kosui/commit/325d68a7722a8a59cffd0d1b580dee78bb921dac))
* Toggle Group can be vertical ([#278](https://github.com/kosolabs/kosui/issues/278)) ([d94c989](https://github.com/kosolabs/kosui/commit/d94c989f91494aceb2aadf22f0197c74d703cb94))

## [0.8.0](https://github.com/kosolabs/kosui/compare/v0.7.1...v0.8.0) (2026-12-03)


### Features

* Add Checkbox ([#261](https://github.com/kosolabs/kosui/issues/261)) ([a2c619e](https://github.com/kosolabs/kosui/commit/a2c619ec010e9e1aad1103c51df9f7a2c292ba89))
* Add Disclosure ([#270](https://github.com/kosolabs/kosui/issues/270)) ([d265c19](https://github.com/kosolabs/kosui/commit/d265c192e93f362aaf34dc5df9d744d9a3a168d9))
* Add LinearProgress ([#274](https://github.com/kosolabs/kosui/issues/274)) ([c78f0c7](https://github.com/kosolabs/kosui/commit/c78f0c74083115000b2a38dcca1a0032e46a9405))
* Add Pagination ([#275](https://github.com/kosolabs/kosui/issues/275)) ([974cb09](https://github.com/kosolabs/kosui/commit/974cb09f757b5504d4437794e2d06ce80217b4d3))
* Add Radio Group ([#264](https://github.com/kosolabs/kosui/issues/264)) ([25108b7](https://github.com/kosolabs/kosui/commit/25108b7f0c2f3fd3d71236c3ab02174357de242d))
* Add Tabs ([#266](https://github.com/kosolabs/kosui/issues/266)) ([402de47](https://github.com/kosolabs/kosui/commit/402de476d3d1350ef75b5531a923f5531caae444))
* Docs site has a command palette ([#273](https://github.com/kosolabs/kosui/issues/273)) ([3781e37](https://github.com/kosolabs/kosui/commit/3781e37015a532e8f555bb171996bfa6322940e3))
* Docs theme button cycles light, dark and system ([#272](https://github.com/kosolabs/kosui/issues/272)) ([0937f2d](https://github.com/kosolabs/kosui/commit/0937f2dfe1141ce84142742bd2374d42f994c7aa))


### Bug Fixes

* Field text is 16px at every size ([#271](https://github.com/kosolabs/kosui/issues/271)) ([6f4d836](https://github.com/kosolabs/kosui/commit/6f4d8367e5c1e5b1a515970fafe718ee243450f9))
* Playground settings are selects on narrow screens ([#267](https://github.com/kosolabs/kosui/issues/267)) ([651772e](https://github.com/kosolabs/kosui/commit/651772e016f8b1f9be4d8a5caedc0361f0f48134))

## [0.7.1](https://github.com/kosolabs/kosui/compare/v0.7.0...v0.7.1) (2026-12-01)


### Bug Fixes

* A dismissed Popover shrinks away where it was ([#259](https://github.com/kosolabs/kosui/issues/259)) ([091e4cc](https://github.com/kosolabs/kosui/commit/091e4cc43dfb61066984429ceede567fdfe2cf3c))

## [0.7.0](https://github.com/kosolabs/kosui/compare/v0.6.0...v0.7.0) (2026-11-30)


### Features

* Add m3-menu utilities so Menu, Select and Autocomplete lists match ([#252](https://github.com/kosolabs/kosui/issues/252)) ([3b92620](https://github.com/kosolabs/kosui/commit/3b9262093c79ff8746e77a24bca189b3c3e5848b))
* Add Select ([#247](https://github.com/kosolabs/kosui/issues/247)) ([69c28e1](https://github.com/kosolabs/kosui/commit/69c28e11374fff34582e6e5a66c20a4860b86bbf))
* Avatar takes size from the shared row-height scale ([#245](https://github.com/kosolabs/kosui/issues/245)) ([d7440e6](https://github.com/kosolabs/kosui/commit/d7440e6bb124d6cd46da924188194a27e83dff1a))
* MenuItem keepOpen leaves the menu open when chosen ([#249](https://github.com/kosolabs/kosui/issues/249)) ([b9253ab](https://github.com/kosolabs/kosui/commit/b9253ab2961e285387bbdcf6d786e90b543644de))

## [0.6.0](https://github.com/kosolabs/kosui/compare/v0.5.1...v0.6.0) (2026-11-30)


### ⚠ BREAKING CHANGES

* Rename Box to Surface ([#244](https://github.com/kosolabs/kosui/issues/244))
* Plain is the neutral color and inherit matches its surroundings ([#243](https://github.com/kosolabs/kosui/issues/243))

### Features

* Plain is the neutral color and inherit matches its surroundings ([#243](https://github.com/kosolabs/kosui/issues/243)) ([11a84ef](https://github.com/kosolabs/kosui/commit/11a84ef07400a33dd7c104dfcf57eebdd573f6b1))


### Bug Fixes

* A tap outside a popover only closes it ([#225](https://github.com/kosolabs/kosui/issues/225)) ([867beb4](https://github.com/kosolabs/kosui/commit/867beb4f9f5991724df8436ecdde4296b92d6710))


### Code Refactoring

* Rename Box to Surface ([#244](https://github.com/kosolabs/kosui/issues/244)) ([df6b6a1](https://github.com/kosolabs/kosui/commit/df6b6a160525e6c22f297dfac5f1b2c92b7fe3a4))

## [0.5.1](https://github.com/kosolabs/kosui/compare/v0.5.0...v0.5.1) (2026-11-27)


### Bug Fixes

* Close Modal on backdrop clicks in Safari ([#214](https://github.com/kosolabs/kosui/issues/214)) ([e46460b](https://github.com/kosolabs/kosui/commit/e46460b11bffa690571bebeee2a743f94791f8b5))

## 0.5.0

### Minor Changes

- 403b3ae: Add `Drawer`, `NavItem` and `NavGroup`.

  - `Drawer` is a Modal that slides in from the start or end edge, for navigation on small screens or a panel like filters.
  - `NavItem` is a link in a navigation list. `current` marks it with a filled indicator and `aria-current="page"`. It takes `icon`, `size` and `shape`.
  - `NavGroup` labels a group of nav items.
  - `Modal` takes a `transition` for opening and closing.

## 0.4.0

### Minor Changes

- d0c5602: Alert is a Box with `role="alert"`, so it takes the shared `variant`, `color` and `shape`.

  - **Breaking:** Alert takes all six shared variants, and no longer takes `outlined`, `elevated` or `radius`. Use `variant="outlined"` or `variant="elevated"`, and `shape` for corners. For the old outlined-and-elevated look, use `variant="elevated"` with `class="border"`.
  - **Breaking:** `ALERT_COLORS`, `ALERT_RADII`, `ALERT_VARIANT` and the `AlertColor`, `AlertColorProp`, `AlertElevated`, `AlertElevatedProp`, `AlertOutlined`, `AlertOutlinedProp`, `AlertRadius`, `AlertRadiusProp`, `AlertVariant` and `AlertVariantProp` types are gone. Use the shared types, like `Variant` and `Color`.
  - Alert takes a bindable `el`.
  - Alert's docs show `role="status"` for messages that shouldn't interrupt screen readers.

- 4e24840: Autocomplete is one component that follows the ARIA combobox pattern: pass the matching `options` and it opens, highlights and fills the field itself.

  - The field is a `combobox` with `aria-expanded`, `aria-controls` and `aria-activedescendant`, pointing at a `listbox` of `option`s, so screen readers announce the highlighted suggestion.
  - The list opens while typing when there are options, and Down or Up Arrow opens it too. Escape, Tab or leaving the field closes it.
  - Choosing an option with Enter or a click fills the field with its label, closes the list and calls `onSelect`. With nothing highlighted, Enter submits the form.
  - The list is at least as wide as the field and uses Material 3's menu surface.
  - **Breaking:** `<Autocomplete bind:value options={matches} />` replaces `Autocomplete`, `AutocompleteInput`, `AutocompleteContent` and `AutocompleteItem`. Options can be any type, with `getOptionLabel` for their text and an `option` snippet for custom rendering, and every Input prop passes through to the field.
  - **Breaking:** `AutocompleteContext`, `getAutocompleteContext` and `setAutocompleteContext` are removed.

- 2884bf7: - **Breaking:** `Avatar`'s `alt` now names the avatar itself (`role="img"` with `aria-label`), so the name holds whether it shows the picture or the fallback. Without `alt`, the avatar is decorative and its picture gets `alt=""`.
  - **Breaking:** `Avatar` no longer accepts Box's `centered` and `backdrop` props.
  - After a picture fails to load, a new `src` is tried instead of staying on the fallback.
  - Pictures are cropped to fill the avatar instead of being letterboxed.
  - Fallback text scales with the avatar's size.
- 4d5fb30: - **Breaking:** `Badge` defaults to `color="error"`, as Material 3 badges do. Pass `color="primary"` to keep the old look.
  - **Breaking:** `Badge` no longer accepts Box's `shape`, `backdrop` and `centered` props, which it ignored or always set.
  - `Badge` passes every other attribute, event handler and attachment to the badge's element, and `bind:el` binds it. `BadgeProps` is now exported.
  - `Badge` renders `<span>`s instead of `<div>`s, so it's valid inside a button, and its wrapper fits its element, so the badge stays on the element in any container.
  - The badge comes after its element, so screen readers read the element first, and it grows into a pill for longer content like `999+`.
  - `content` also accepts a snippet, for icons.
- 0a5b243: Box is a `<div>` with the shared `variant`, `color` and `shape`, and nothing else of its own.

  - **Breaking:** Box no longer takes `centered` or `backdrop`. Use `class="flex items-center justify-center"` for `centered` and `class="bg-m3-surface-container"` for `backdrop`. `backdrop` was also silently ignored with the elevated, filled and tonal variants.
  - **Breaking:** Skeleton no longer takes `backdrop`. It keeps its surface background unless you give it a `variant`, and `class` can still change it.
  - Box has a docs page.

- 161e001: Breadcrumbs follow the ARIA breadcrumb pattern and behave like their `<nav>`.

  - **Breaking:** Breadcrumbs render `<nav aria-label="Breadcrumb">` with an ordered list of levels, instead of a `<div>`. Separators are hidden from screen readers, and the last crumb is marked `aria-current="page"` and shown in the surrounding text color.
  - **Breaking:** Attributes, event handlers and attachments go to the `<nav>` instead of to every link, and `el` binds the `<nav>`. Of the old link props, only `color` remains, and it colors the links.
  - Two levels with the same title no longer crash.
  - Long trails wrap between levels.
  - `BreadcrumbsProps` and `Crumb` are exported.

- 71cc665: - **Breaking:** `Link` is for text links only, so its `variant` and `shape` props are gone. To migrate, use `<Button href>` for navigation that should look like a button.
  - `Button` accepts `href` and renders an `<a>` with all of Button's variants. The new `ButtonActionProps` and `ButtonLinkProps` types describe each form, and `ButtonProps` is either.
  - **Breaking (types):** components no longer accept `underline`, `hover` or `focus` props. They had no effect and ended up as attributes on the element. `Link` keeps `underline`. `baseClasses` takes the new `BaseClassOptions` type, while `Variants` is now `variant`, `color` and `shape`.
  - `DialogButton` and `MenuTrigger`'s button accept only button props, since they never navigate.
- b77dbb8: Button and Fab take `size` from the shared `xs`–`xl` scale, where each size is a row height: 28, 36, 44, 52 or 60 pixels, with text, padding and icon to match.

  - **Breaking:** Button's and Fab's `size` no longer sets the icon's pixel size. Replace `size={20}` with the size whose row fits, like `size="md"`, or set the height with `class`.
  - **Breaking:** Icon-only buttons are square and as tall as labeled buttons of the same size, so at the default `sm` they grow from 32 to 36 pixels.
  - Fab defaults to `size="lg"`, 52 pixels, the same as before.

- b145f04: - **Breaking:** `Chip` is larger by default (`size="sm"`: `text-sm`, with `px-3 py-1` padding on its label), the size Koso and Cipherly already set by hand. Its padding moved from the container to the label, so remove `px-*`, `py-*` and `text-*` overrides from your chips. For the old compact look, pass `size="xs"`.
  - **Breaking:** `Chip` no longer has `role="option"`, and a chip without `onClick` renders its label as text instead of a button.
  - `Chip`'s buttons have `type="button"`, so clicking a chip or its remove button no longer submits a surrounding form.
  - The remove button is named after its chip ("Remove ada@example.com"), is at least 24 pixels square from the `sm` size up, and Backspace or Delete on a focused chip calls `onDelete`.
  - New `size` prop (`xs` to `xl`, default `sm`), like Input's and Switch's.
  - `ChipProps` omits Box's `centered` and `backdrop`.
- 09e9a87: The command palette is one accessible `CommandPalette`, registering actions in an effect no longer hangs, and single-key shortcuts don't fire while typing.

  - `Registry.register` and `unregister` no longer track the actions they change, so `$effect(() => registry.register(...))` works instead of re-running forever.
  - `CommandPalette` is a dialog named by `label`, whose search field is a `combobox` controlling a `listbox` of actions with `aria-activedescendant`. Selected actions set `aria-checked`, and "No matching commands" is announced.
  - The first match is highlighted; Down and Up Arrow wrap, and Enter or a click closes the palette and then runs the action.
  - Shortcuts without Ctrl, Alt or ⌘ don't run while focus is in a text field.
  - **Breaking:** `Commander` is now `CommandPalette`, and its `command` prop is now `registry`. It also takes `label` and `placeholder`.
  - **Breaking:** `Command`, `CommandInput`, `CommandSearch`, `CommandContent`, `CommandItem`, `CommandDivider`, `CommandHeader`, `CommandContext`, `getCommandContext` and `setCommandContext` are removed, along with `Header` and `ItemContext`.

- a835edc: Divider and Header bind `el`, and Divider stays inside its container.

  - Divider and Header take a bindable `el`, like every other component. This includes their aliases MenuDivider, MenuHeader, CommandDivider and CommandHeader.
  - Divider no longer has a negative horizontal margin, so it never overflows its container. In menus, separators sit 4 pixels in from each edge.

- fed2122: Dialogs are named by their title, take the theme's surface in dark mode, and the dialog helpers use the web's alert, confirm and prompt vocabulary.

  - Dialog's `title` renders as a heading and names the dialog with `aria-labelledby`. The helpers' message describes it with `aria-describedby`.
  - Modal, and so Dialog, uses Material 3's dialog surface (`surface-container-high`, `on-surface`) with 24px padding and takes a `shape` prop, defaulting to `xl`. Dialogs no longer stay white in dark mode.
  - Closing nested modals together returns focus to the element that opened the first one.
  - A prompt's field is a form, so Enter submits it and validation like `required` applies.
  - Requests made while a dialog is showing wait for it to close instead of leaving the earlier promise unresolved.
  - **Breaking:** `Dialoguer` is now `DialogProvider`, and `getDialoguerContext()` is now `getDialogs()`, returning a `Dialogs`.
  - **Breaking:** `notice()` is now `alert()`, and `input()` is now `prompt()`, whose `props` option is now `input`.
  - **Breaking:** `confirm()` resolves `false` when dismissed, `show<T>()` returns `Promise<T | undefined>`, and `confirm()` and `prompt()` label their accept button "OK" by default.
  - **Breaking:** `DialoguerButtonProps` is now `DialogAction`.
  - **Breaking:** `DialogButton` is removed. Dialog's `actions` snippet receives a `select(value)` function to call from any Button.
  - **Breaking:** Dialog no longer adds `role="dialog"` or `aria-modal`, which the native modal `<dialog>` already provides.

- 1e8f4a9: - **Breaking:** `Fab` floats over the content by default, so at the end of a scroll it covers the last item. Pass `clear` to keep the old behavior, where it makes room and sits below the last item.
  - **Breaking:** `Fab` takes Button's default shape, `rounded`. Pass `shape="circle"` to keep the old circle.
  - `Fab` renders only its button, with no spacer `<div>`.
  - `Fab` now stays in the bottom-right corner in more layouts: when its container scrolls sideways, and in containers that aren't flex columns, even when their content is short.
  - To place `Fab` elsewhere, override its position with classes, for example `class="fixed inset-auto right-4 bottom-4"`.
  - `FabProps` is `ButtonProps` plus `clear`.
- 1daf675: Input shows focus and errors in every variant and color, its edge is easy to see, and it fills the shared row height.

  - Focus draws a 2-pixel outline in the input's color, including the plain and inherit colors, which showed no focus before.
  - Invalid inputs turn the error color, for native validation (after someone edits the field or tries to submit) and for `aria-invalid="true"`.
  - The outlined variant's outline and the filled variant's new bottom line contrast at least 3:1 with the fill. Placeholders use `on-surface-variant`.
  - **Breaking:** sizes are the shared row heights, 28, 36, 44, 52 and 60 pixels, so the default `sm` grows from 32 to 36.
  - **Breaking:** the `inherit` variant is now `plain`.
  - **Breaking:** `INPUT_COLORS`, `INPUT_SIZES`, `InputColor`, `InputColorProp`, `InputSize`, `InputSizeProp` and `InputVariantProp` are removed; use `COLORS`, `SIZES` and their types.
  - **Breaking:** `el` is an `HTMLInputElement`, and so is `AutocompleteContext`'s `anchorEl`.

- f660f4f: - **Breaking:** `Link` always renders an `<a>`, and `href` is required. To migrate, replace a `Link` without `href` with `<Button variant="text">`, since actions belong to Button.
  - **Breaking:** text links are underlined by default (`underline="always"`), so links in text don't rely on color alone. Button-like variants default to no underline. To keep the old look in navigation, pass `underline="hover"`. `Breadcrumbs` does this already.
  - `Button` and button-like `Link`s are now inline-level (`inline-flex`), like native buttons, so they can sit inside a line of text.
- e068f46: `shape` is now Material 3's corner scale, shared by every component that has corners, and each component defaults to its Material 3 shape.

  - **Breaking:** `shape` takes `none`, `xs` (4px), `sm` (8px), `md` (12px), `lg` (16px), `xl` (28px) or `full`. Replace `square` with `none` and `circle` with `full`. `rounded` was 6px; the nearest steps are `xs` and `sm`.
  - **Breaking:** `radius` is replaced by `shape` on Input, Textarea, Switch, SwitchThumb and Slider. `RADII`, `Radius`, `RadiusProp`, `INPUT_RADII`, `TEXTAREA_RADII`, `SWITCH_RADII`, `SLIDER_RADII` and their `*Radius`/`*RadiusProp` types are removed.
  - **Breaking:** Defaults follow Material 3. Button, ToggleButton, Avatar, Switch and Slider are `full`; Fab is `lg`; Alert is `md`; Chip is `sm`; Input, Textarea, Skeleton, Menu, Command and Autocomplete are `xs`. Pass `shape` to keep the old look.

- 08b0abd: Markdown is safe for content people write, styled by default, and one component.

  - Raw HTML and code blocks render as text, so they can't run scripts.
  - Link and image URLs with schemes other than http, https, mailto and tel are dropped, including in tokens passed to snippets.
  - GitHub Flavored Markdown is on by default, and task list items render disabled checkboxes.
  - Every element is styled with theme tokens. Links use `Link`, and tables honor column alignment and scroll when wide.
  - Code spans with double backticks, reference definitions and custom `tableCell` children render correctly.
  - Editing `value` updates elements in place instead of rebuilding the whole document.
  - **Breaking:** `options` is replaced by `gfm` (default `true`) and `breaks` props.
  - **Breaking:** Markdown renders inside a `<div>` that takes `class`, `el` and other attributes.
  - **Breaking:** The per-token components (`MarkdownHeading`, `MarkdownList`, …), `MarkdownToken`, `MarkdownTokens`, `MarkdownContext` and its helpers are removed. Override an element with its snippet instead. `MarkdownComponentProps` is now `MarkdownSnippetProps`.
  - **Breaking:** The `def`, `escape` and `space` snippets are removed.

- c5bb330: Menus follow the ARIA menu button pattern, take a trigger snippet like Tooltip, and expose checked items and labelled groups.

  - Enter, Space or Down Arrow on the trigger opens the menu on its first item, and Up Arrow on its last. A click focuses the menu, so the arrow keys work.
  - The menu is named by its trigger. Items are reached with the arrow keys, Home, End and typeahead, which cycles through items that start with a repeated letter and skips disabled items.
  - Tab closes the menu and moves on, and moving the pointer out of the menu keeps focus in it.
  - `MenuItem` takes `checked`, which renders `menuitemcheckbox` with `aria-checked` and a check mark, and `color`, which defaults to `plain` (on-surface). `MenuActions` uses it for selected actions.
  - The new `MenuGroup` labels a set of items, as a `group` named by its `label`. `MenuActions` groups each category this way.
  - Menus use Material 3's menu surface (`surface-container`) with a shadow, and `Menu` takes `placement` (default `bottom-start`) and `shape` (default `xs`).
  - **Breaking:** `Menu` takes a `trigger` snippet that receives props to spread on any button. `MenuTrigger` and `MenuTriggerButton` are removed.
  - **Breaking:** `MenuContent` is removed. `Menu` renders the menu, with `placement`, `shape`, `class` and other attributes passed to it, and its `el` is now the menu element instead of the anchor.
  - **Breaking:** `MenuHeader` is removed in favor of `MenuGroup`.
  - **Breaking:** `MenuItem`'s `onSelect` no longer receives the element, runs after the menu closes, and `MenuItem` no longer takes `variant` or `shape`.
  - **Breaking:** `MenuContext`, `getMenuContext` and `setMenuContext` are no longer exported.

- a42d062: Modal returns focus to its opener, closes through the dialog's native close requests, and respects reduced motion.

  - Closing a modal returns focus to the element that had it before it opened, where before focus fell to the page body.
  - Escape, backdrop clicks and Android's back gesture close a modal through `<dialog closedby="any">` and its `cancel` event, replacing hand-written key and click handlers.
  - Modals don't animate when reduced motion is requested; the backdrop fades in and out with CSS otherwise.
  - Modal has a docs page.

- 20d3b2e: Popovers are positioned with CSS anchor positioning instead of Floating UI, so kosui no longer depends on `@floating-ui/dom`.

  - The browser places a popover next to its anchor, flips it to the other side when there's no room, and keeps it on screen, with no JavaScript measuring on scroll or resize.
  - A popover reopened while it's closing now shows, where before it stayed hidden while `open` was true.
  - **Breaking:** popovers and tooltips no longer have arrows: `arrow` and `arrowClass` are removed from Popover and Tooltip.
  - **Breaking:** `placement` is typed `PopoverPlacement` (a side, optionally with `-start` or `-end`) instead of Floating UI's `Placement`.

- 27089d0: Popover lets clicks bubble, respects reduced motion, shows its arrow without extra classes, and has a docs page.

  - Clicks inside a popover reach the rest of the page, where before they were stopped, so document listeners never saw them.
  - Popovers, and with them Menu, Tooltip and Autocomplete, don't animate when reduced motion is requested.
  - With `arrow`, the popover is `overflow-visible` itself, so the arrow isn't clipped.
  - **Breaking:** `strategy` is removed; popovers render in the top layer, where they're always fixed.
  - **Breaking:** `el` is an `HTMLDivElement`.

- 7caf6ee: CircularProgress is an accessible progress bar that takes the shared `color` and `size`.

  - **Breaking:** The ring has `role="progressbar"`, named "Loading" unless you pass `aria-label`. A determinate ring reports its value as a percentage. Hide a ring that sits beside text saying the same thing, like a spinner inside a button, with `aria-hidden="true"`.
  - **Breaking:** `size` takes the shared scale, fitting inside each row: `xs` 16, `sm` 24 (the default), `md` 32, `lg` 40 and `xl` 48 pixels. For other sizes, use a class, like `class="size-25"` for `size="100"`.
  - **Breaking:** `color` takes a theme color, defaulting to `primary`. `class="text-m3-primary"` is no longer needed. Inside a filled button, use `color="inherit"`. `trackColor` and `textColor` are gone; the track and text follow the ring's color.
  - Attributes, event handlers and attachments pass through to the `<svg>`. `el` binds it, and `class` takes any class value.

- fa7cd23: - **Breaking:** `Portal` and `Proxy` are removed. Nothing used them, and overlays render in the browser's top layer instead: use the Popover API (as Popover does) or `<dialog>` (as Modal does).
- 234361f: - **Breaking:** the `ref` prop is removed from every component. To run code with the element, pass an attachment, which every component forwards to its element. For example, `ref={(el) => el.focus()}` becomes `{@attach (el) => el.focus()}`. To keep a reference instead, use `bind:el`.
  - **Breaking:** `Modal` and `Dialog` rename their bindable `ref` to `el`, like every other component, so `bind:ref` becomes `bind:el`.
  - **Breaking (types):** `TooltipTriggerProps` no longer has `ref`. Spread the trigger props onto your element with `{...props}`. The tooltip's anchor comes along as an attachment, so `use:ref` is no longer needed.
- dfd3ac3: Shortcuts work across platforms and keyboard layouts, and `ShortcutHint` is readable by screen readers.

  - Add `mod` to `Shortcut`: ⌘ on Apple devices and Ctrl everywhere else.
  - Letters match whatever their case, so `{ key: "k", shift: true }` matches Shift+K.
  - When a key types a character outside ASCII, like Option+L on a Mac or Ctrl+K on a Russian layout, the physical key is matched.
  - Shortcuts show ⌃⌥⇧⌘ in Apple's order on Apple devices and Ctrl, Alt and Shift by name elsewhere.
  - Add `Shortcut.equals` and `Shortcut.keys()`.
  - **Breaking:** `ShortcutBadge` is now `ShortcutHint`. It renders `<kbd>` keys with visually hidden text like "Command+K", passes other attributes to the outer `<kbd>`, and no longer takes `badgeClass`.
  - **Breaking:** `toString()` returns readable text like "Command+K" or "Ctrl+K" instead of glyphs, and `Shortcut` is no longer iterable; use `keys()`.
  - **Breaking:** The `Dead` key no longer displays as ☠️.
  - `MenuActions` shows shortcuts with `ShortcutHint`.

- 43103ae: Skeleton hides its children, respects reduced motion, and is one line tall by default.

  - **Breaking:** Children no longer show. They set the skeleton's size, invisibly, and screen readers don't read them.
  - The pulse stops when people ask for reduced motion.
  - A skeleton without a height class is one line of text tall instead of 0 pixels.
  - Skeleton's docs show how to mark a loading region with `aria-busy`.

- 007c390: Slider is a styled `<input type="range">`, so the keyboard, pointer, touch, forms and screen readers work natively, and it shows its value in every color.

  - Arrow keys, Page Up and Page Down, Home and End work, and the slider takes part in forms with `name`.
  - `format` turns the value into text for the value label and for `aria-valuetext`, so screen readers announce "40%" or "Medium".
  - The thumb and filled track use the slider's color, including plain and inherit, where before they were invisible.
  - Marks and their labels are decoration out of the tab order, where before each label was a hidden button and a Tab stop.
  - Sizes sit inside the shared row: the input is 20 to 36 pixels tall, 24 or more from `sm` up. The default size is now `sm`.
  - **Breaking:** `label` is now `format`, and `labelAlwaysOn` is now `showValue`.
  - **Breaking:** `onChange` and `onChangeEnd` are removed; use the native `oninput` and `onchange`.
  - **Breaking:** `inverted`, `restrictToMarks` and the `sliderHandle`, `sliderHandleLabel`, `sliderHandleLabelArrow`, `sliderMark`, `sliderMarkDot` and `sliderMarkLabel` snippets are removed, along with the `SliderHandle`, `SliderHandleLabel`, `SliderHandleLabelArrow`, `SliderMark`, `SliderMarkDot` and `SliderMarkLabel` components and `SliderContext`, `getSliderContext` and `setSliderContext`.
  - **Breaking:** `Mark` is now `SliderMark`, and `SLIDER_COLORS`, `SLIDER_SIZES`, `SliderColor`, `SliderColorProp`, `SliderSize` and `SliderSizeProp` are removed; use `COLORS`, `SIZES` and their types.
  - **Breaking:** attributes, events and `el` go to the `<input>`; `class` goes to the wrapper that also holds the marks and value label.

- 8d9156e: Switch is a styled `<input type="checkbox" role="switch">`, shows its state in every color, and is easy to see when off.

  - Switch takes part in forms: it submits its `name` and `value` when on, and `required` works. Labels, Space and `bind:checked` are native.
  - On and off look different in every color. Plain and inherit fill the track with the surrounding text color, where before the thumb was invisible.
  - Off, the switch has an outline-colored edge and thumb that contrast at least 3:1, as in Material 3.
  - Sizes sit inside the shared row: 16×28, 24×40, 28×48, 32×52 and 36×60 pixels, so `sm` and up are at least 24 pixels tall.
  - Switch has a bindable `el`, and `checked` can be bound to `undefined`, as on a native checkbox.
  - **Breaking:** Switch renders an `<input>`, not a `<button>`, so its attributes and events are an input's.
  - **Breaking:** `SwitchThumb` and the `thumb` snippet are removed.
  - **Breaking:** `SWITCH_COLORS`, `SWITCH_SIZES`, `SwitchColor`, `SwitchColorProp`, `SwitchSize` and `SwitchSizeProp` are removed; use `COLORS`, `SIZES` and their types.

- e7ab667: Textarea shares Input's field style, so it shows focus and errors in every variant and color, and one row lines up with the shared row height.

  - Focus draws a 2-pixel outline in the textarea's color, the resting edge contrasts at least 3:1, and invalid textareas turn the error color, exactly as Input does.
  - Each size pads one row to the shared row height (28, 36, 44, 52 or 60 pixels), so `rows={1}` lines up with an Input or Button of the same size.
  - Textarea has a bindable `el`.
  - **Breaking:** the `inherit` variant is now `plain`, and the variant's type is `InputVariant`.
  - **Breaking:** `TEXTAREA_COLORS`, `TEXTAREA_SIZES`, `TEXTAREA_VARIANTS`, `TextareaColor`, `TextareaColorProp`, `TextareaSize`, `TextareaSizeProp`, `TextareaVariant` and `TextareaVariantProp` are removed; use `COLORS`, `SIZES`, `INPUT_VARIANTS` and their types.

- e5cede0: Add `kosui/theme.css`. Import it after Tailwind to get the Material 3 color utilities, a default light and dark palette, and scanning of Kosui's components, instead of copying a Tailwind config and the color variables into each app.

  ```css
  @import "tailwindcss";
  @import "kosui/theme.css";
  ```

- a4a8bbd: Toggle Group is a radio group of native radio buttons, shows the chosen option in every color, and fills the shared row.

  - Arrow keys move between buttons and choose them, Tab enters the group once, and with a `name` the group submits its value with a form.
  - The chosen button is visible in every color: plain and inherit tint it and thicken its edge in the text color, where before it looked unselected.
  - Focus draws a 2-pixel outline in the group's color, above the neighboring buttons.
  - Buttons fill the shared row: 28, 36, 44, 52 or 60 pixels.
  - **Breaking:** the group is `role="radiogroup"` and each button a radio `<input>` inside a `<label>`, not `role="listbox"` and `role="option"` buttons. Button attributes, events and `el` now go to the radio; `class` goes to the label.
  - **Breaking:** `color` and `shape` move from ToggleButton to ToggleGroup, which also takes `size` and `name`.
  - **Breaking:** `ToggleContext`, `getToggleContext` and `setToggleContext` are no longer exported.

- 71d1be1: Tooltips can be hovered, work with a mouse on touchscreen computers, and click tooltips behave like disclosures.

  - Moving the pointer from the trigger onto the tooltip keeps it open, as WCAG's Content on Hover or Focus requires.
  - Hover is decided per pointer, so a mouse or pen shows tooltips on touch-capable laptops, where before it never did.
  - With `click`, the trigger toggles the tooltip and has `aria-expanded` and `aria-controls`, the content comes right after the trigger in the tab order, and it has no tooltip role, so it can hold a link.
  - **Breaking:** `TooltipTriggerProps` has `onpointerenter` and `onpointerleave` instead of `onmouseenter` and `onmouseleave`, plus `aria-expanded` and `aria-controls` in click mode.
  - **Breaking:** the tooltip renders after its trigger instead of before it.

### Patch Changes

- c187220: ToggleButton centers its content, so a toggle group laid out as an equal-width grid (`class="inline-grid auto-cols-fr grid-flow-col"`) keeps each label centered.

## 0.3.0

### Minor Changes

- 4bf1f70: - `Button` and `Link` show a focus ring for keyboard focus only: a 3px outline with a 2px offset in the secondary color, following Material 3. Focus styles no longer stay on after a mouse click.
  - Menu items highlight under the pointer and on keyboard focus.
  - `Tooltip` opens immediately on keyboard focus, closes on blur, and is linked to its trigger with `aria-describedby`.
  - An icon-only `Button` with a string `tooltip` uses it as its accessible name.
  - `class` props accept Svelte's object and array class values on every component.
  - Attachments (`{@attach}`) passed to components now reach the element.
  - Adds `cn()`, which resolves class values the way Svelte's `class` attribute does and merges conflicting Tailwind classes.
  - `tailwind-merge` and `clsx` are now declared dependencies. `tailwind-merge` was already required at runtime but wasn't declared.

## 0.2.0

### Minor Changes

- a208cb2: `Markdown` and `Slider` now pick up renderer snippet props that change after mount.

  Breaking: `MarkdownContext` and `SliderContext` constructors take getter functions for renderers instead of snippet values. `new MarkdownContext(renderers, tableCell)` becomes `new MarkdownContext(() => renderers, () => tableCell)`, and each `SliderContext` renderer argument becomes `() => snippet`. Reading renderers from the context is unchanged, but the `SliderContext` renderer properties are now read-only.

## 0.1.2

### Patch Changes

- 1fcf366: - `Link` classes now update when `class`, `variant`, `color`, `shape`, or `underline` change after mount.
  - `Tooltip` now responds to changes to `click` after mount.
  - `Slider` now uses the latest `label`, `onChange`, and `onChangeEnd` props.
  - `Popover` no longer logs to the console when rendered without children.
  - `icon` props on `Button`, `Dialog`, dialoguer, and command actions are typed as `LucideIcon`, which fixes type errors with current `@lucide/svelte`. The minimum `@lucide/svelte` version is now 1.1.0.

## 0.1.1

### Patch Changes

- a041ee2: update all dependencies

## 0.1.0

### Minor Changes

- f6ad965: Bump deps

## 0.0.34

### Patch Changes

- a311a63: Update dependencies

## 0.0.33

### Patch Changes

- 8d64373: Update all depenencies

## 0.0.32

### Patch Changes

- bda4828: Update deps

## 0.0.31

### Patch Changes

- c7a9d4a: "Wrap all CSS in a components @layer"

## 0.0.30

### Patch Changes

- 51d4cd1: Add role="alert" to the Alert component

## 0.0.29

### Patch Changes

- 6c33831: Migrate Alert off of Tailwind

## 0.0.28

### Patch Changes

- 874f154: Auto-merge releases
- d69e9d9: Add support for click slider marks
- dca575f: Add slider component

## 0.0.27

### Patch Changes

- bcb7a3d: Convert to a Svelte library (bundler -> NodeNext)
- ace9cf6: Extract thumb into SwitchThumb component to allow customization

## 0.0.26

### Patch Changes

- 5adc14a: Iterate on the Switch component and simplify tests

## 0.0.25

### Patch Changes

- de2531d: Add a Switch component

## 0.0.24

### Patch Changes

- 8c01a1b: Set repository url in package.json

## 0.0.23

### Patch Changes

- ad2b9d0: Add back oidc token

## 0.0.22

### Patch Changes

- 0153fe9: Use OIDC auth with npmjs

## 0.0.21

### Patch Changes

- f6c747d: Make Input and Textarea follow new Mantine patterns

## 0.0.20

### Patch Changes

- 4ef35b5: Bump dependencies

## 0.0.19

### Patch Changes

- 2e90abb: Make the ToggleButton component default to "button" type

## 0.0.18

### Patch Changes

- 5919991: Make buttons not submit automatically

## 0.0.17

### Patch Changes

- 5fc221b: Add automerge

## 0.0.16

### Patch Changes

- aabb58b: Setup release workflows

## 0.0.15

### Patch Changes

- 11e0356: Make a change to see thing work
