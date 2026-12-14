# Changelog

## [0.25.0](https://github.com/verana-labs/verana-frontend/compare/v0.24.0...v0.25.0) (2026-12-11)


### Features

* [Participants] retry a failed agent transaction from the participant card ([#616](https://github.com/verana-labs/verana-frontend/issues/616)) ([6f54c24](https://github.com/verana-labs/verana-frontend/commit/6f54c2462915a72b45f91a1c0d94037a3094c01a))


### Bug Fixes

* [UI] make every page clean on mobile and tablet ([#613](https://github.com/verana-labs/verana-frontend/issues/613)) ([dc8d23c](https://github.com/verana-labs/verana-frontend/commit/dc8d23cde44dcc5f407589e308149320d337d76e))

## [0.24.0](https://github.com/verana-labs/verana-frontend/compare/v0.23.2...v0.24.0) (2026-11-27)


### Features

* **charts:** publish the public route as an HTTPRoute when asked ([#609](https://github.com/verana-labs/verana-frontend/issues/609)) ([55b7dc7](https://github.com/verana-labs/verana-frontend/commit/55b7dc7af2d899833520592337caf21b3697800d))

## [0.23.2](https://github.com/verana-labs/verana-frontend/compare/v0.23.1...v0.23.2) (2026-11-25)


### Bug Fixes

* [Signing] let unarchive pass amino signature verification ([#603](https://github.com/verana-labs/verana-frontend/issues/603)) ([8c53588](https://github.com/verana-labs/verana-frontend/commit/8c535886e2775548b2b1afd2333d340b71c9c35a))

## [0.23.1](https://github.com/verana-labs/verana-frontend/compare/v0.23.0...v0.23.1) (2026-11-20)


### Bug Fixes

* [UI] reduce the logo avatar radius so square logos show whole ([#606](https://github.com/verana-labs/verana-frontend/issues/606)) ([90b8890](https://github.com/verana-labs/verana-frontend/commit/90b8890a36879f9c7e86ce8649e7578cb46bdb1b))

## [0.23.0](https://github.com/verana-labs/verana-frontend/compare/v0.22.3...v0.23.0) (2026-11-19)


### Features

* redesign the whole ui on shadcn/ui ([#583](https://github.com/verana-labs/verana-frontend/issues/583)) ([68ac6ef](https://github.com/verana-labs/verana-frontend/commit/68ac6ef52afb6bb3f4b124388c649c41f5d95af7))

## [0.22.3](https://github.com/verana-labs/verana-frontend/compare/v0.22.2...v0.22.3) (2026-11-18)


### Bug Fixes

* [Pending Tasks] flag tasks the connected account is not authorized to validate ([#600](https://github.com/verana-labs/verana-frontend/issues/600)) ([89ea0f4](https://github.com/verana-labs/verana-frontend/commit/89ea0f4bfdb6abde42fb3a97c7b78872559b866b))

## [0.22.2](https://github.com/verana-labs/verana-frontend/compare/v0.22.1...v0.22.2) (2026-11-09)


### Bug Fixes

* [Ecosystems] list the acting Corporation's untrusted ecosystems instead of hiding them ([#596](https://github.com/verana-labs/verana-frontend/issues/596)) ([7ec817d](https://github.com/verana-labs/verana-frontend/commit/7ec817d8d9e37d98cd2eda96db99cfd3f35a93fe))

## [0.22.1](https://github.com/verana-labs/verana-frontend/compare/v0.22.0...v0.22.1) (2026-11-06)


### Bug Fixes

* [Corporation] add the missing group amino converters so member updates can be signed ([#591](https://github.com/verana-labs/verana-frontend/issues/591)) ([d060e04](https://github.com/verana-labs/verana-frontend/commit/d060e049e69c24cbc3c191522784c4c38347b326))
* [Ecosystems] make the controlled/joined filter work over the loaded window ([#574](https://github.com/verana-labs/verana-frontend/issues/574)) ([30d216d](https://github.com/verana-labs/verana-frontend/commit/30d216d233b992128a4252294c5b142399f053dd))
* [Forms] keep decimals with a zero after the point while typing ([#586](https://github.com/verana-labs/verana-frontend/issues/586)) ([8eeb0e6](https://github.com/verana-labs/verana-frontend/commit/8eeb0e66fc6a1e6bacb4ea791d42d3ba548179cf))

## [0.22.0](https://github.com/verana-labs/verana-frontend/compare/v0.21.0...v0.22.0) (2026-11-03)


### Features

* [Account] send VNA to another account or to a corporation ([#582](https://github.com/verana-labs/verana-frontend/issues/582)) ([cafbaa4](https://github.com/verana-labs/verana-frontend/commit/cafbaa4d605796685dd17884ae10d583bf254694))

## [0.21.0](https://github.com/verana-labs/verana-frontend/compare/v0.20.0...v0.21.0) (2026-11-03)


### Features

* [Corporation] show the corporation's balance ([#581](https://github.com/verana-labs/verana-frontend/issues/581)) ([0e3ae52](https://github.com/verana-labs/verana-frontend/commit/0e3ae5268ab0fd7c341fdc58a7e401fef0d44f18))


### Bug Fixes

* [Wallet] hand the chain REST endpoint to Keplr instead of a cosmos.directory URL ([#587](https://github.com/verana-labs/verana-frontend/issues/587)) ([cd4041d](https://github.com/verana-labs/verana-frontend/commit/cd4041d4b89efde7a8fc982e91d7c45a2c928eb5))

## [0.20.0](https://github.com/verana-labs/verana-frontend/compare/v0.19.1...v0.20.0) (2026-11-03)


### Features

* [Corporation] show the full policy address with a copy button ([#580](https://github.com/verana-labs/verana-frontend/issues/580)) ([3184ca2](https://github.com/verana-labs/verana-frontend/commit/3184ca249f9b6a1de5b653ca163761167cde9879))
* [Ecosystems] show the acting corporation's roles on the ecosystem and schema cards ([#571](https://github.com/verana-labs/verana-frontend/issues/571)) ([c0d1f3b](https://github.com/verana-labs/verana-frontend/commit/c0d1f3be46c0c282d447389e67b5eb6819dd68ca))
* [Settings] keep the list filters for the session ([#572](https://github.com/verana-labs/verana-frontend/issues/572)) ([55ae61f](https://github.com/verana-labs/verana-frontend/commit/55ae61f0fdd0e93eb3f8640962a02c9073e0bc93))


### Bug Fixes

* [Corporation] show a translated message when a wallet rejects a transaction ([#585](https://github.com/verana-labs/verana-frontend/issues/585)) ([bbd6e9e](https://github.com/verana-labs/verana-frontend/commit/bbd6e9e7a72646a0788a3d0727e78af96d1fac72))

## [0.19.1](https://github.com/verana-labs/verana-frontend/compare/v0.19.0...v0.19.1) (2026-10-27)


### Bug Fixes

* match the chain's amino encoding of durations so periods can be signed ([#573](https://github.com/verana-labs/verana-frontend/issues/573)) ([890c11b](https://github.com/verana-labs/verana-frontend/commit/890c11bea91950adfa4147a494b1af944bb0a379))

## [0.19.0](https://github.com/verana-labs/verana-frontend/compare/v0.18.2...v0.19.0) (2026-10-23)


### Features

* [Corporation] percentage decision policies and the minimum execution period ([#557](https://github.com/verana-labs/verana-frontend/issues/557)) ([0e922fa](https://github.com/verana-labs/verana-frontend/commit/0e922fa20533fb0f7e79d939b40415709a8df521))


### Bug Fixes

* [Account] keep the pending badge next to the chevron in the corporations list ([#567](https://github.com/verana-labs/verana-frontend/issues/567)) ([8d761c3](https://github.com/verana-labs/verana-frontend/commit/8d761c317a9700e48c01bee620f8ea25bf3b00ad))
* [Data] follow keyset pages past the 1024-row windows ([#560](https://github.com/verana-labs/verana-frontend/issues/560)) ([20d309e](https://github.com/verana-labs/verana-frontend/commit/20d309e290f637fdb5ea864649e7c416756528d1))
* [Transactions] read the corporation's spendable balance before it pays the fee ([#564](https://github.com/verana-labs/verana-frontend/issues/564)) ([da77eee](https://github.com/verana-labs/verana-frontend/commit/da77eee8ad1cb69e094c484c3d17c33484b64fe7))
* **chart:** remove hardcoded node selector ([#562](https://github.com/verana-labs/verana-frontend/issues/562)) ([82103bb](https://github.com/verana-labs/verana-frontend/commit/82103bbe8961683d55338c853cda13618fe728bd))

## [0.18.2](https://github.com/verana-labs/verana-frontend/compare/v0.18.1...v0.18.2) (2026-10-20)


### Bug Fixes

* [Participants] join holders by the schema's holder onboarding mode ([#549](https://github.com/verana-labs/verana-frontend/issues/549)) ([d17902e](https://github.com/verana-labs/verana-frontend/commit/d17902e92bac9f3ccdda779f5806687fda866b7c))
* [Pending Tasks] combine the validation and proposal counts in the nav badge ([#551](https://github.com/verana-labs/verana-frontend/issues/551)) ([04b4b6f](https://github.com/verana-labs/verana-frontend/commit/04b4b6feb0fdc00f11aaec68ac9854ea327e2a11))
* [Transactions] pay the fee yourself when the corporation cannot cover it ([#558](https://github.com/verana-labs/verana-frontend/issues/558)) ([455e642](https://github.com/verana-labs/verana-frontend/commit/455e642ae7870e8de1ed71592d3985d9ff48e836))

## [0.18.1](https://github.com/verana-labs/verana-frontend/compare/v0.18.0...v0.18.1) (2026-10-19)


### Bug Fixes

* [Account] keep /account to the connected account and drop the corporation facts ([#533](https://github.com/verana-labs/verana-frontend/issues/533)) ([5e3471e](https://github.com/verana-labs/verana-frontend/commit/5e3471e222e5e66ac0d4a040b2f20beaaffa4a90))
* [Agents] show a pending onboarding process on its accreditation row ([#540](https://github.com/verana-labs/verana-frontend/issues/540)) ([d832644](https://github.com/verana-labs/verana-frontend/commit/d832644eaac0c0e8b16f370bb413147bd8342535))
* [Corporation] reset open forms when the acting corporation switches ([#534](https://github.com/verana-labs/verana-frontend/issues/534)) ([0d228d7](https://github.com/verana-labs/verana-frontend/commit/0d228d78714dbf438b22954d4271ea9893cfac59))
* [Corporation] start a re-grant from the operator's current message types ([#535](https://github.com/verana-labs/verana-frontend/issues/535)) ([b7f5967](https://github.com/verana-labs/verana-frontend/commit/b7f5967b309f5309573539fa192a45c8d4635946))
* [Ecosystems] show the EGF document link as an icon ([#546](https://github.com/verana-labs/verana-frontend/issues/546)) ([cf39271](https://github.com/verana-labs/verana-frontend/commit/cf392719f123fff025f9cee41b8dfaa6b80465f7))
* [Ecosystems] show the holder onboarding mode on the schema cards ([#547](https://github.com/verana-labs/verana-frontend/issues/547)) ([4a7aae4](https://github.com/verana-labs/verana-frontend/commit/4a7aae48a15c225a9e23588b6f70c660516946f5))
* [Participants] keep a selected participant in the tree by fetching its detail with trust_data ([#539](https://github.com/verana-labs/verana-frontend/issues/539)) ([1476059](https://github.com/verana-labs/verana-frontend/commit/147605987cc5d03bd5a027e3538147d14cf8334c))
* [Settings] offer the system theme and show the verana graph ([#548](https://github.com/verana-labs/verana-frontend/issues/548)) ([ca11994](https://github.com/verana-labs/verana-frontend/commit/ca1199410013db98a5a90f9d636626a34db0663e))
* [Trust] show a DID with no evaluation as unresolved, not untrusted ([#532](https://github.com/verana-labs/verana-frontend/issues/532)) ([00950a5](https://github.com/verana-labs/verana-frontend/commit/00950a531b9e2aeee7934eea2a255fd106e36bad))
* [UX] small fixes from the 0.18.0 Keplr pass ([#552](https://github.com/verana-labs/verana-frontend/issues/552)) ([f0faa0a](https://github.com/verana-labs/verana-frontend/commit/f0faa0a895842dbf1b253be6efca2c8f620d7853))

## [0.18.0](https://github.com/verana-labs/verana-frontend/compare/v0.17.0...v0.18.0) (2026-10-13)


### Features

* [Corporation] capability gates and the proposal fallback on every action ([#492](https://github.com/verana-labs/verana-frontend/issues/492)) ([c969831](https://github.com/verana-labs/verana-frontend/commit/c96983167e642ff4f2f37320c0a489a9f3d2514b))
* [Corporation] expiration, spend limits and fee grant on operator grants ([#502](https://github.com/verana-labs/verana-frontend/issues/502)) ([c2b92c5](https://github.com/verana-labs/verana-frontend/commit/c2b92c57bff799af8c4217b22aa8f703b8039b17))
* [Corporation] gate the nav on the acting corporation and surface a lost last corporation ([#512](https://github.com/verana-labs/verana-frontend/issues/512)) ([cdc2dfd](https://github.com/verana-labs/verana-frontend/commit/cdc2dfdae6af88a761773fbd20ab59e63eba5e2c))
* [Corporation] governance framework section ([#511](https://github.com/verana-labs/verana-frontend/issues/511)) ([54e5237](https://github.com/verana-labs/verana-frontend/commit/54e523786c5995fbd20d942a402058275b33fe99))
* [Credential Schema] collect the holder onboarding mode and digest algorithm on creation ([#493](https://github.com/verana-labs/verana-frontend/issues/493)) ([b980165](https://github.com/verana-labs/verana-frontend/commit/b980165d2eb8a5292c3b08427a1f097a4f185ac6))
* [Credential Schema] gate fee-bearing actions on the native pricing asset ([#485](https://github.com/verana-labs/verana-frontend/issues/485)) ([708afe9](https://github.com/verana-labs/verana-frontend/commit/708afe93fc46d2b1e44a9b07a7ddcd5a7e42a9de))
* [Dashboard] chain and indexer health and the participants metric ([#515](https://github.com/verana-labs/verana-frontend/issues/515)) ([d817f89](https://github.com/verana-labs/verana-frontend/commit/d817f89429499929708417c9c5e3fafc6d2a1acf))
* [Data] remove the chain REST dependency ([#486](https://github.com/verana-labs/verana-frontend/issues/486)) ([26331d1](https://github.com/verana-labs/verana-frontend/commit/26331d1bd3cf0838db81877da62186b6d3ad7fbc))
* [Ecosystems] [Credential Schema] activity history and the canonical json schema ([#514](https://github.com/verana-labs/verana-frontend/issues/514)) ([1d1b0e9](https://github.com/verana-labs/verana-frontend/commit/1d1b0e9a42a4ded2d3bc3315208cbd8209b6470f))
* [Governance] verified fetch route and a truthful document viewer ([#484](https://github.com/verana-labs/verana-frontend/issues/484)) ([449b9af](https://github.com/verana-labs/verana-frontend/commit/449b9af91e5e63dd2e47a9446e1761f5a34ee712))
* [Spec] validity period bounds, ecosystem id on the participant card and persona claims ([#516](https://github.com/verana-labs/verana-frontend/issues/516)) ([baf9cf5](https://github.com/verana-labs/verana-frontend/commit/baf9cf5db8dd36ff46db3315552330dcca5dbecd))
* [Transactions] confirmation step with the trust cost preview ([#482](https://github.com/verana-labs/verana-frontend/issues/482)) ([22364b1](https://github.com/verana-labs/verana-frontend/commit/22364b1df9907d1efc60db8d1641ebca31bd047b))
* [Transactions] elect the fee payer from the corporation fee grants ([#487](https://github.com/verana-labs/verana-frontend/issues/487)) ([b91640f](https://github.com/verana-labs/verana-frontend/commit/b91640f87ea30446e800c3930bd59f47c59c14d2))
* [Transactions] link tx notifications to the explorer and retry a sequence mismatch on direct signing ([#513](https://github.com/verana-labs/verana-frontend/issues/513)) ([a9b55b9](https://github.com/verana-labs/verana-frontend/commit/a9b55b96a9466f19ee9eb7b7bfcb5c30c6b9f8ca))
* agents page and agent authorization detail corporation page ([#483](https://github.com/verana-labs/verana-frontend/issues/483)) ([ba34d70](https://github.com/verana-labs/verana-frontend/commit/ba34d700d42a52ed222180670eac75eeb9d63faa))
* keyset cursor pages and inline trust_data enrichment ([#491](https://github.com/verana-labs/verana-frontend/issues/491)) ([5602725](https://github.com/verana-labs/verana-frontend/commit/5602725cb24634b19b23f08eea3522fbda365fd5))
* one subscription for each discovered Corporation with gap recovery ([#489](https://github.com/verana-labs/verana-frontend/issues/489)) ([46ab11b](https://github.com/verana-labs/verana-frontend/commit/46ab11b5e578e61133d7348ac3cd6ce0b3e5ee83))
* render remote content as text never as html ([#490](https://github.com/verana-labs/verana-frontend/issues/490)) ([575446e](https://github.com/verana-labs/verana-frontend/commit/575446ec780c0aab515ea66c45903c033bc622b7))
* settings page locale selection and theme ([#481](https://github.com/verana-labs/verana-frontend/issues/481)) ([aedf14e](https://github.com/verana-labs/verana-frontend/commit/aedf14e1fc5b05a2efaebdeb0ab10bcdbe8cab3c))


### Bug Fixes

* [Account] stop surfacing the trust deposit yield ([#499](https://github.com/verana-labs/verana-frontend/issues/499)) ([d443d80](https://github.com/verana-labs/verana-frontend/commit/d443d805851c1628ccef5db34bf337fadefbc4df))
* [Data] align with chain v0.10.5 ([#495](https://github.com/verana-labs/verana-frontend/issues/495)) ([c8435ed](https://github.com/verana-labs/verana-frontend/commit/c8435ed57a4ebc3f822c36af82a02f85a611555e))
* [Data] align with chain v0.10.6 ([#520](https://github.com/verana-labs/verana-frontend/issues/520)) ([13e217e](https://github.com/verana-labs/verana-frontend/commit/13e217e0c12a1fec0b1fb9ab56d2860d24f1f3d1))
* [Participants] badge palettes and the expires-soon indicator ([#473](https://github.com/verana-labs/verana-frontend/issues/473)) ([e93f0da](https://github.com/verana-labs/verana-frontend/commit/e93f0da7f71f6c4eab74afc1610e6fb85c5c28ba))
* [Transactions] sign with the uint64 account numbers of chain v0.10.6 ([#531](https://github.com/verana-labs/verana-frontend/issues/531)) ([012fe14](https://github.com/verana-labs/verana-frontend/commit/012fe14251c9abb14db8a82bcc65815d74ec21f8))
* keep the corporation wizard mounted through creation so the grant step shows ([#498](https://github.com/verana-labs/verana-frontend/issues/498)) ([71fa733](https://github.com/verana-labs/verana-frontend/commit/71fa7330e9d317a9e39baa4777e13dd5092cc2ab))

## [0.17.0](https://github.com/verana-labs/verana-frontend/compare/v0.16.0...v0.17.0) (2026-09-19)


### Features

* [Account] address affordances and the membership list ([#477](https://github.com/verana-labs/verana-frontend/issues/477)) ([f3d643a](https://github.com/verana-labs/verana-frontend/commit/f3d643afbdb6417f9e8db242f37ff5e19bd9c569))
* faucet client with the ADR-036 challenge and token exchange ([#478](https://github.com/verana-labs/verana-frontend/issues/478)) ([422b8cb](https://github.com/verana-labs/verana-frontend/commit/422b8cb732b1be6b56f71471c54628e7f19f36c7))
* get vna the in page faucet flow vfe page acct 4 vfe page acct 6 vfe page acct 7 ([#480](https://github.com/verana-labs/verana-frontend/issues/480)) ([ca5d470](https://github.com/verana-labs/verana-frontend/commit/ca5d470caa1c039934647d499f7c7abf45a01461))
* replace NEXT_PUBLIC_VERANA_TOPUP_VS with NEXT_PUBLIC_VERANA_FAUCET_URL and gate the Get VNA action ([#476](https://github.com/verana-labs/verana-frontend/issues/476)) ([6364a9e](https://github.com/verana-labs/verana-frontend/commit/6364a9e556433056fe9fb136ab33cb4825ce8572))


### Bug Fixes

* [Pending Tasks] explain empty, loading and failed task lists ([#475](https://github.com/verana-labs/verana-frontend/issues/475)) ([2643b0e](https://github.com/verana-labs/verana-frontend/commit/2643b0ea045c5f076bbb105c7039afab25e7ec24))
* read the dashboard stats from the indexer snapshot route ([#442](https://github.com/verana-labs/verana-frontend/issues/442)) ([733dbf1](https://github.com/verana-labs/verana-frontend/commit/733dbf1154d0ba8218b27f25a0fd0b8b2619c5ba))

## [0.16.0](https://github.com/verana-labs/verana-frontend/compare/v0.15.0...v0.16.0) (2026-09-10)


### ⚠ BREAKING CHANGES

* bump verana-types to v0.10.3 (v4 support) ([#371](https://github.com/verana-labs/verana-frontend/issues/371))

### Features

* bump verana-types to v0.10.3 (v4 support) ([#371](https://github.com/verana-labs/verana-frontend/issues/371)) ([799c548](https://github.com/verana-labs/verana-frontend/commit/799c5488b0d5af8dc402c99747ad564524329d65))
* corporation context, discovery and the acting selector ([#434](https://github.com/verana-labs/verana-frontend/issues/434)) ([ffce239](https://github.com/verana-labs/verana-frontend/commit/ffce239ea63c80cb82ce28ddcf5d4d45244c52bf))
* corporation page, creation wizard and proposals ([#443](https://github.com/verana-labs/verana-frontend/issues/443)) ([15bd7fb](https://github.com/verana-labs/verana-frontend/commit/15bd7fb14aa131435cb26175fd3190999711a8e4))
* unresolvable-services and disabled-participants filters on participant tree ([#433](https://github.com/verana-labs/verana-frontend/issues/433)) ([6c1fcc2](https://github.com/verana-labs/verana-frontend/commit/6c1fcc2f84a305528739f32b70a7422774ed16b3))


### Bug Fixes

* derive the indexer routes from the base url and drop the chart network defaults ([#451](https://github.com/verana-labs/verana-frontend/issues/451)) ([0dc2470](https://github.com/verana-labs/verana-frontend/commit/0dc2470853af281954c961da70c83b481eeb261c))
* re-run build ([bb666d4](https://github.com/verana-labs/verana-frontend/commit/bb666d410f1196eb194c885fce9291a90d6eecde))
* read the app version literally so the footer shows it ([#435](https://github.com/verana-labs/verana-frontend/issues/435)) ([4917d1a](https://github.com/verana-labs/verana-frontend/commit/4917d1acb0dc30d1185018b20b782776f10ab6eb))
* seed the dashboard block height before the first indexer event ([#452](https://github.com/verana-labs/verana-frontend/issues/452)) ([c73e20b](https://github.com/verana-labs/verana-frontend/commit/c73e20b6c3841cb0e0ebb417416da1f84cf33449))

## [0.15.0](https://github.com/verana-labs/verana-frontend/compare/v0.14.1...v0.15.0) (2026-08-10)


### Features

* identifiable, verifiable-only ecosystems on Discover & Join ([#432](https://github.com/verana-labs/verana-frontend/issues/432)) ([1368d1d](https://github.com/verana-labs/verana-frontend/commit/1368d1dbaed16ec761061333535b9e0eb18b16a4))
* render EGF PDF/Markdown inline in the join popup, with download ([#430](https://github.com/verana-labs/verana-frontend/issues/430)) ([d6092f9](https://github.com/verana-labs/verana-frontend/commit/d6092f91db2ad89d31aed85dfde6b790ef927c14))


### Bug Fixes

* language-options API 500 in standalone (Docker) deployments ([#429](https://github.com/verana-labs/verana-frontend/issues/429)) ([eda46f7](https://github.com/verana-labs/verana-frontend/commit/eda46f73a40c705b3a16a367096906c4e1692d9a))

## [0.14.1](https://github.com/verana-labs/verana-frontend/compare/v0.14.0...v0.14.1) (2026-08-08)


### Bug Fixes

* [Ecosystem] show credential issuer DID instead of controller account ([#408](https://github.com/verana-labs/verana-frontend/issues/408)) ([2a58d3d](https://github.com/verana-labs/verana-frontend/commit/2a58d3dd134f9e23d51e5746d68274538a1a1b89))
* release please ([#411](https://github.com/verana-labs/verana-frontend/issues/411)) ([85b73fa](https://github.com/verana-labs/verana-frontend/commit/85b73fa6c7803c12ba313687425cc34b731e5d1b))
* render real service/org logos from resolver claims on cards ([#428](https://github.com/verana-labs/verana-frontend/issues/428)) ([2226953](https://github.com/verana-labs/verana-frontend/commit/2226953d2c0a0d44b8befb389c454fff43cfe85c))
* replace codefish semantic release by cycjimmy/semantic-release and fix versions ([#418](https://github.com/verana-labs/verana-frontend/issues/418)) ([8c51002](https://github.com/verana-labs/verana-frontend/commit/8c51002c5a20162e24bb7d1216e6fadac672349a))
* truncate EGF document links on mobile table ([#420](https://github.com/verana-labs/verana-frontend/issues/420)) ([3d7302b](https://github.com/verana-labs/verana-frontend/commit/3d7302b4686335c1cc6d70a998afb9d83631ec25))

## [0.14.0](https://github.com/verana-labs/verana-frontend/compare/v0.13.0...v0.14.0) (2026-06-02)


### Features

* [Account] replace placeholder stats with real data ([#404](https://github.com/verana-labs/verana-frontend/issues/404)) ([3f2bba3](https://github.com/verana-labs/verana-frontend/commit/3f2bba323f822cb9f06020f66dba05d3927a7244))
* use BCP-47 tags for language fields ([#401](https://github.com/verana-labs/verana-frontend/issues/401)) ([1dba7b8](https://github.com/verana-labs/verana-frontend/commit/1dba7b8ede24d53f06f26b88f353d0c5efe6457d))


### Bug Fixes

* [Credential Schema] source JSON schema max size from the chain ([#400](https://github.com/verana-labs/verana-frontend/issues/400)) ([d1e0371](https://github.com/verana-labs/verana-frontend/commit/d1e037186747c702377ed13963a0fe7487516318))
* validate URL fields are http/https only ([#399](https://github.com/verana-labs/verana-frontend/issues/399)) ([7ad7731](https://github.com/verana-labs/verana-frontend/commit/7ad77311cb015dd4fe079438aa1f82f5c999bed1))

## [0.13.0](https://github.com/verana-labs/verana-frontend/compare/v0.12.0...v0.13.0) (2026-05-26)


### Features

* [Credential Schema] v4 layout ([#365](https://github.com/verana-labs/verana-frontend/issues/365)) ([0962c98](https://github.com/verana-labs/verana-frontend/commit/0962c989731a2f31f6e9ccb1da9d583bedfd291a))
* [Ecosystem] v4 layout ([#374](https://github.com/verana-labs/verana-frontend/issues/374)) ([9433157](https://github.com/verana-labs/verana-frontend/commit/9433157fea13166e7e5046a4379d438ead3f8f53))
* [Ecosystems] v4 layout ([#369](https://github.com/verana-labs/verana-frontend/issues/369)) ([3f720a2](https://github.com/verana-labs/verana-frontend/commit/3f720a298fff9e952a9b485cdf2e4b060a398a50))
* [Participants] v4 layout ([#364](https://github.com/verana-labs/verana-frontend/issues/364)) ([56b6f09](https://github.com/verana-labs/verana-frontend/commit/56b6f09330bb2836f91fdfe3ac8f19d9d450ef47))
* [Pending Tasks] v4 layout ([#367](https://github.com/verana-labs/verana-frontend/issues/367)) ([8cd9e2a](https://github.com/verana-labs/verana-frontend/commit/8cd9e2a279c165b2441f19448bc570000509535d))
* wire permission card visualizer actions ([#375](https://github.com/verana-labs/verana-frontend/issues/375)) ([8012c90](https://github.com/verana-labs/verana-frontend/commit/8012c901ea768f4a14212cf810e08988ff7f9ce5))


### Bug Fixes

* [Dashboard] handle renamed block-indexed event from indexer ([#390](https://github.com/verana-labs/verana-frontend/issues/390)) ([29ca924](https://github.com/verana-labs/verana-frontend/commit/29ca9240fcf81ec7c12693de35d2a4083b7f1c2c))
* [Ecosystems] prevent untrusted-card flash on /tr initial load ([#381](https://github.com/verana-labs/verana-frontend/issues/381)) ([ecd55b6](https://github.com/verana-labs/verana-frontend/commit/ecd55b6732e2fd7d64239f09f64eedcddcb195f2))
* [Participants][Pending Tasks] align permission tree node row + lowercase state badge ([#380](https://github.com/verana-labs/verana-frontend/issues/380)) ([e045fd0](https://github.com/verana-labs/verana-frontend/commit/e045fd044863cba15925f09a8398a6bd673a2446)), closes [#358](https://github.com/verana-labs/verana-frontend/issues/358) [#360](https://github.com/verana-labs/verana-frontend/issues/360)
* [Permission Card] ACTIVE badge blue in detail header per spec v4 ([#372](https://github.com/verana-labs/verana-frontend/issues/372)) ([5ed7633](https://github.com/verana-labs/verana-frontend/commit/5ed7633a1284de82e2a97ed11574936e1cd7aed4))
* create provider to handle versioning ([#361](https://github.com/verana-labs/verana-frontend/issues/361)) ([2c30e81](https://github.com/verana-labs/verana-frontend/commit/2c30e81458de49ce93a19055815a42ae2917fc20))
* drop unused .npmrc from Dockerfile COPY ([#385](https://github.com/verana-labs/verana-frontend/issues/385)) ([0d46189](https://github.com/verana-labs/verana-frontend/commit/0d46189ebc015ad551e55c81221d246db5830b01))
* new permission must show the permission when transaction finishes ([#362](https://github.com/verana-labs/verana-frontend/issues/362)) ([4d44995](https://github.com/verana-labs/verana-frontend/commit/4d4499573b87faa3b1ce8f0c5afa5426096d9f7a))

## [0.12.0](https://github.com/verana-labs/verana-frontend/compare/v0.11.1...v0.12.0) (2026-03-28)


### Features

* [Navigation Improvement] ([#350](https://github.com/verana-labs/verana-frontend/issues/350)) ([b8a1579](https://github.com/verana-labs/verana-frontend/commit/b8a15798075b442f9edf068ab144d494ef7bc7c4))
* consume published verana-types package ([#327](https://github.com/verana-labs/verana-frontend/issues/327)) ([d468520](https://github.com/verana-labs/verana-frontend/commit/d4685207319c96531d8ac009321a35c977a596f9))


### Bug Fixes

* add loading resources ([#345](https://github.com/verana-labs/verana-frontend/issues/345)) ([35d4575](https://github.com/verana-labs/verana-frontend/commit/35d4575cfb39dac2f1b8db66074e4723e20fe97e))
* easy way to match Verana-front image with the chart version ([#346](https://github.com/verana-labs/verana-frontend/issues/346)) ([eb6d130](https://github.com/verana-labs/verana-frontend/commit/eb6d130ca273c5b932602dbff7515e5ea9590b28))

## [0.11.1](https://github.com/verana-labs/verana-frontend/compare/v0.11.0...v0.11.1) (2026-03-24)


### Bug Fixes

* correct YAML syntax for NEXT_PUBLIC_VERANA_WEBSOCKET in values.yaml ([#341](https://github.com/verana-labs/verana-frontend/issues/341)) ([c25feb5](https://github.com/verana-labs/verana-frontend/commit/c25feb54db13f83d8578a496d38b283eb29cdeb0))

## [0.11.0](https://github.com/verana-labs/verana-frontend/compare/v0.10.0...v0.11.0) (2026-03-24)


### Features

* [Verana Chain Provider] Update walletConnectOptions in ChainProvider ([#337](https://github.com/verana-labs/verana-frontend/issues/337)) ([1d9e2f6](https://github.com/verana-labs/verana-frontend/commit/1d9e2f6ef4282eb0254ea0bd9d4bbc842ebd1fc0))
* Simplifying websocket event listener ([#339](https://github.com/verana-labs/verana-frontend/issues/339)) ([6a1ba34](https://github.com/verana-labs/verana-frontend/commit/6a1ba349acc043eb023ddc4c00895f5f2489490a))


### Bug Fixes

* [Join] Responsive Issue ([#335](https://github.com/verana-labs/verana-frontend/issues/335)) ([fb42b58](https://github.com/verana-labs/verana-frontend/commit/fb42b580de14ba8139357ce566a77841a95ad839))

## [0.10.0](https://github.com/verana-labs/verana-frontend/compare/v0.9.0...v0.10.0) (2026-03-19)


### Features

* [Permission] Improvements & adjustments ([#328](https://github.com/verana-labs/verana-frontend/issues/328)) ([26e6d3c](https://github.com/verana-labs/verana-frontend/commit/26e6d3cc7725349d65a91858e3f7e39063639af8))
* [Permission] Join Ecosystem ([#312](https://github.com/verana-labs/verana-frontend/issues/312)) ([bef3ade](https://github.com/verana-labs/verana-frontend/commit/bef3ade2458b08f8c51c949840d691c22ddc0652))
* [User not Connected] Available actions ([#316](https://github.com/verana-labs/verana-frontend/issues/316)) ([c35a9b2](https://github.com/verana-labs/verana-frontend/commit/c35a9b2e6d8165c95d9b99e7a5f0ba139461cf63))
* [View Schema] JCS canonization for schema normalization ([#284](https://github.com/verana-labs/verana-frontend/issues/284)) ([#315](https://github.com/verana-labs/verana-frontend/issues/315)) ([552c680](https://github.com/verana-labs/verana-frontend/commit/552c68069108aa2fb387b7dd434e55090447249b))
* [Websocket] Use the event listener for getting block ready events ([#334](https://github.com/verana-labs/verana-frontend/issues/334)) ([51eb66d](https://github.com/verana-labs/verana-frontend/commit/51eb66d34ac1d0620d4559b8fd9eb09a2fbf2442))
* Add dashboard link to logo in navbar ([#329](https://github.com/verana-labs/verana-frontend/issues/329)) ([1e043e3](https://github.com/verana-labs/verana-frontend/commit/1e043e326bf5d692baf1a1cf60381e49df68422c))
* Make explorer URL configurable per environment ([#311](https://github.com/verana-labs/verana-frontend/issues/311)) ([dd85dc1](https://github.com/verana-labs/verana-frontend/commit/dd85dc11977cc9fd1ff9c07e4ef22a3518afe97b))
* replace hardcoded language selector with full BCP 47 support ([#286](https://github.com/verana-labs/verana-frontend/issues/286)) ([#326](https://github.com/verana-labs/verana-frontend/issues/326)) ([94f8199](https://github.com/verana-labs/verana-frontend/commit/94f8199eaedead1ab57845d727061a3efb372453))
* Use verana-types library ([#330](https://github.com/verana-labs/verana-frontend/issues/330)) ([a31a312](https://github.com/verana-labs/verana-frontend/commit/a31a3120a65d7a6655f4c3ddaa47a4fe5e593b72))


### Bug Fixes

* [Participants] Creating a new permission must show the permission when transaction finishes ([#325](https://github.com/verana-labs/verana-frontend/issues/325)) ([5f3c6e1](https://github.com/verana-labs/verana-frontend/commit/5f3c6e1ecae0e40224ec818dca17be6c09c0dabc))
* [Participants] Inconsistency in tree behavior ([#332](https://github.com/verana-labs/verana-frontend/issues/332)) ([b866a09](https://github.com/verana-labs/verana-frontend/commit/b866a09f9be45428103f0d1311246bf44e1b7b6c))
* [Participants] Issue when showing issuance mode ([#321](https://github.com/verana-labs/verana-frontend/issues/321)) ([a5fdab3](https://github.com/verana-labs/verana-frontend/commit/a5fdab3f939d71066f90e903cba3df00be0e37c8))
* update totalLockedTrustDeposit calculation in useDashboardData hook ([#314](https://github.com/verana-labs/verana-frontend/issues/314)) ([67400f6](https://github.com/verana-labs/verana-frontend/commit/67400f6a104c11bf2c41f66b6229ee00992ac1dc)), closes [#274](https://github.com/verana-labs/verana-frontend/issues/274)

## [0.9.0](https://github.com/verana-labs/verana-frontend/compare/v0.8.0...v0.9.0) (2026-03-04)


### Features

* [Pending Tasks] Bubble with pending task number and preload ([#303](https://github.com/verana-labs/verana-frontend/issues/303)) ([471f962](https://github.com/verana-labs/verana-frontend/commit/471f962c94651e7288fa6b4ee015796491c0778d))
* [Pending Tasks] Expand all directories by default ([#302](https://github.com/verana-labs/verana-frontend/issues/302)) ([b9421e6](https://github.com/verana-labs/verana-frontend/commit/b9421e6af284f079abfdfd03f534b4109a3732d9))
* [Transactions] Simplification of messages and modal windows. ([#309](https://github.com/verana-labs/verana-frontend/issues/309)) ([3f215a1](https://github.com/verana-labs/verana-frontend/commit/3f215a167ac7a7aebbabf97d71d16d5ba4a6a910))
* [Tx Fee Msg] Displays an approximate value to the real transaction fee. ([#308](https://github.com/verana-labs/verana-frontend/issues/308)) ([5961631](https://github.com/verana-labs/verana-frontend/commit/59616313c0b319ef779f89476139ad724db38e82))


### Bug Fixes

* [Ecosystem] Alignment problem when editing mutable configuration ([#310](https://github.com/verana-labs/verana-frontend/issues/310)) ([20671f6](https://github.com/verana-labs/verana-frontend/commit/20671f648a765651489232b32857414390341d89))

## [0.8.0](https://github.com/verana-labs/verana-frontend/compare/v0.7.0...v0.8.0) (2026-02-25)


### Features

* [My Ecosystem] Immediate loading ([#298](https://github.com/verana-labs/verana-frontend/issues/298)) ([21f59f4](https://github.com/verana-labs/verana-frontend/commit/21f59f4858ca65cffcd83cd553065ddbcc3b813d))
* [Page Loading] remove loading message ([#301](https://github.com/verana-labs/verana-frontend/issues/301)) ([de5df1b](https://github.com/verana-labs/verana-frontend/commit/de5df1b4d132b72d045b31c96387d2de737ee68d))
* [View Ecosystem] Modify layout to match the View Schema layout ([#296](https://github.com/verana-labs/verana-frontend/issues/296)) ([1b5f2aa](https://github.com/verana-labs/verana-frontend/commit/1b5f2aabffe964834a30e335abc6ccfa273f9075))
* [View Schema] trust registry id propagation ([#299](https://github.com/verana-labs/verana-frontend/issues/299)) ([0e3bd1e](https://github.com/verana-labs/verana-frontend/commit/0e3bd1e7502665b6340881e11c0045ce501b5f34))
* Dashboard fill in global metrics ([#287](https://github.com/verana-labs/verana-frontend/issues/287)) ([d7a6278](https://github.com/verana-labs/verana-frontend/commit/d7a627837dd752e7916fab92a5c488e0f18619ed)), closes [#274](https://github.com/verana-labs/verana-frontend/issues/274)

## [0.7.0](https://github.com/verana-labs/verana-frontend/compare/v0.6.0...v0.7.0) (2026-02-20)


### Features

* [Schema] If schema is archived, show a tag "archived" on the right ([#289](https://github.com/verana-labs/verana-frontend/issues/289)) ([e78930d](https://github.com/verana-labs/verana-frontend/commit/e78930dc446be313765369f3441de16901e6ecab))
* [tables, my ecosystem,  view ecosytem, unarchive schema] Related Issues:  [#210](https://github.com/verana-labs/verana-frontend/issues/210), [#258](https://github.com/verana-labs/verana-frontend/issues/258), [#259](https://github.com/verana-labs/verana-frontend/issues/259), [#260](https://github.com/verana-labs/verana-frontend/issues/260), [#263](https://github.com/verana-labs/verana-frontend/issues/263), [#264](https://github.com/verana-labs/verana-frontend/issues/264) ([#267](https://github.com/verana-labs/verana-frontend/issues/267)) ([86c9ca1](https://github.com/verana-labs/verana-frontend/commit/86c9ca1ec01f036188f0f3e8fda6cd1002445760))
* Faucet devnet support, remove DID management, footer versions ([#266](https://github.com/verana-labs/verana-frontend/issues/266)) ([95e2f68](https://github.com/verana-labs/verana-frontend/commit/95e2f68d4301b010ba566afe8543c6b7f34e129a))


### Bug Fixes

* [Participants] When I revoke a root permission, it is properly revoked but permission state not updated [#237](https://github.com/verana-labs/verana-frontend/issues/237) ([#288](https://github.com/verana-labs/verana-frontend/issues/288)) ([ee60a52](https://github.com/verana-labs/verana-frontend/commit/ee60a52d50edd369c0495d797874b5641cdc116a))

## [0.6.0](https://github.com/verana-labs/verana-frontend/compare/v0.5.1...v0.6.0) (2026-02-16)


### Features

* register Verana in WalletConnect Cloud / Reown with projectId and metadata ([#248](https://github.com/verana-labs/verana-frontend/issues/248)) ([74f1707](https://github.com/verana-labs/verana-frontend/commit/74f1707512aa4454cf8f94ffaaaef3b7e4c2f543)), closes [#247](https://github.com/verana-labs/verana-frontend/issues/247)


### Bug Fixes

* Update util.ts ([#255](https://github.com/verana-labs/verana-frontend/issues/255)) ([5b2a6bd](https://github.com/verana-labs/verana-frontend/commit/5b2a6bdfd74cc9f2203ee4d7d99f9142fe6994c8))

## [0.5.1](https://github.com/verana-labs/verana-frontend/compare/v0.5.0...v0.5.1) (2026-02-14)


### Bug Fixes

* [Participants, Permission, Pending Tasks, Ecosystem] Related issues: [#159](https://github.com/verana-labs/verana-frontend/issues/159), [#230](https://github.com/verana-labs/verana-frontend/issues/230), [#231](https://github.com/verana-labs/verana-frontend/issues/231), [#232](https://github.com/verana-labs/verana-frontend/issues/232), [#233](https://github.com/verana-labs/verana-frontend/issues/233), [#234](https://github.com/verana-labs/verana-frontend/issues/234), [#235](https://github.com/verana-labs/verana-frontend/issues/235), [#237](https://github.com/verana-labs/verana-frontend/issues/237),  [#238](https://github.com/verana-labs/verana-frontend/issues/238), [#240](https://github.com/verana-labs/verana-frontend/issues/240), [#241](https://github.com/verana-labs/verana-frontend/issues/241), [#242](https://github.com/verana-labs/verana-frontend/issues/242), [#244](https://github.com/verana-labs/verana-frontend/issues/244), [#245](https://github.com/verana-labs/verana-frontend/issues/245), [#246](https://github.com/verana-labs/verana-frontend/issues/246) ([#250](https://github.com/verana-labs/verana-frontend/issues/250)) ([57cc98a](https://github.com/verana-labs/verana-frontend/commit/57cc98a5f668e804caf865b7a73d0681e460a333))

## [0.5.0](https://github.com/verana-labs/verana-frontend/compare/v0.4.0...v0.5.0) (2026-02-12)


### Features

* [View Credential Schema] Reorganize page with new design ([#239](https://github.com/verana-labs/verana-frontend/issues/239)) ([4329bda](https://github.com/verana-labs/verana-frontend/commit/4329bdab4af89cad43f3ebf58525c66ed9e5ab53))

## [0.4.0](https://github.com/verana-labs/verana-frontend/compare/v0.3.0...v0.4.0) (2026-02-12)


### Features

* add show archived filter to participants page ([#221](https://github.com/verana-labs/verana-frontend/issues/221)) ([c7b2d42](https://github.com/verana-labs/verana-frontend/commit/c7b2d42dfad4d0705dc9c19607f424b2e236852d))
* update credential schemas table — columns, filter and mobile ([#170](https://github.com/verana-labs/verana-frontend/issues/170)) ([#227](https://github.com/verana-labs/verana-frontend/issues/227)) ([48e6844](https://github.com/verana-labs/verana-frontend/commit/48e68448403fd76f76ee17fbbc5d11d401f73d6b))


### Bug Fixes

* Related-to-Bugs:-[#222](https://github.com/verana-labs/verana-frontend/issues/222),-[#225](https://github.com/verana-labs/verana-frontend/issues/225),-[#226](https://github.com/verana-labs/verana-frontend/issues/226) ([#228](https://github.com/verana-labs/verana-frontend/issues/228)) ([6a9ff76](https://github.com/verana-labs/verana-frontend/commit/6a9ff76c924eaa85322b8895ec85e95937b56fdc))

## [0.3.0](https://github.com/verana-labs/verana-frontend/compare/v0.2.0...v0.3.0) (2026-02-07)


### Features

* 145 participants, actions tx permissions ([#220](https://github.com/verana-labs/verana-frontend/issues/220)) ([7eda8ea](https://github.com/verana-labs/verana-frontend/commit/7eda8ea99f5a13afca8dc0583fcb8166571e7515))
* pending-tasks ([#197](https://github.com/verana-labs/verana-frontend/issues/197)) ([f883cd3](https://github.com/verana-labs/verana-frontend/commit/f883cd3c031a0e92c7fd22741623f8d9187ebab0))
* replace role filter with ecosystem stats columns in TR table ([#218](https://github.com/verana-labs/verana-frontend/issues/218)) ([3859fc9](https://github.com/verana-labs/verana-frontend/commit/3859fc9ff879a4e4da77d260faacfa0aa4386590))


### Bug Fixes

* Add config to generate ingress in chart into deployment ([#185](https://github.com/verana-labs/verana-frontend/issues/185)) ([16203a6](https://github.com/verana-labs/verana-frontend/commit/16203a6e5a21da09a384ff83ddaf068410b642d0))
* add helm registry ([#194](https://github.com/verana-labs/verana-frontend/issues/194)) ([1d4a04a](https://github.com/verana-labs/verana-frontend/commit/1d4a04ade812c3a8790d6cbc1f7e9ec43d99c558))
* align bottom elements in featured services cards ([#211](https://github.com/verana-labs/verana-frontend/issues/211)) ([7ddf85e](https://github.com/verana-labs/verana-frontend/commit/7ddf85ec3b5c1a84ac4801941f11402d9876c451)), closes [#150](https://github.com/verana-labs/verana-frontend/issues/150)
* align service port with app port ([#186](https://github.com/verana-labs/verana-frontend/issues/186)) ([8cba548](https://github.com/verana-labs/verana-frontend/commit/8cba548a909302f9f00d6b6739ae047385bf503d))
* ApiErrorResponse ([#204](https://github.com/verana-labs/verana-frontend/issues/204)) ([567fac0](https://github.com/verana-labs/verana-frontend/commit/567fac043fa5c46aa7170ce73ffbe36fa42c371e))
* create direct deploy with version ([#198](https://github.com/verana-labs/verana-frontend/issues/198)) ([ff2e058](https://github.com/verana-labs/verana-frontend/commit/ff2e05829ddef45bac248ed811284633569e7542))
* deployemnt control by verana-deploy repository ([#219](https://github.com/verana-labs/verana-frontend/issues/219)) ([87e934c](https://github.com/verana-labs/verana-frontend/commit/87e934cd62541a38b95cbb18aa98918e1223f634))
* deployment version accortding to helm chart ([#214](https://github.com/verana-labs/verana-frontend/issues/214)) ([5fd84d7](https://github.com/verana-labs/verana-frontend/commit/5fd84d75d98a89a29939183da865bb2883e20d17))
* handle null trustUnitPrice and locale-formatted numbers in USD conversion ([#212](https://github.com/verana-labs/verana-frontend/issues/212)) ([6099649](https://github.com/verana-labs/verana-frontend/commit/6099649d7d8c2534e13fc51a18ed9af819dcf202)), closes [#205](https://github.com/verana-labs/verana-frontend/issues/205)
* json_schema validation and credential schema view  ([#203](https://github.com/verana-labs/verana-frontend/issues/203)) ([2562c86](https://github.com/verana-labs/verana-frontend/commit/2562c860f6a5aff56d07bf780a31cf6d8ce2f43f))
* **main:** resolves error trust deposit not found ([#195](https://github.com/verana-labs/verana-frontend/issues/195)) ([e068e11](https://github.com/verana-labs/verana-frontend/commit/e068e11266a76acd4f0bff7e4e06479d28ca7b28))
* resolve ETXTBSY error and pod memory pressure ([#191](https://github.com/verana-labs/verana-frontend/issues/191)) ([686d16c](https://github.com/verana-labs/verana-frontend/commit/686d16c8b71acc846072ad01d7d4ba033d26f0ba))
* return old version self deployment ([#217](https://github.com/verana-labs/verana-frontend/issues/217)) ([52ae482](https://github.com/verana-labs/verana-frontend/commit/52ae48268f8a557525c2213cb2c807a9110d4242))
* testing readme ([#183](https://github.com/verana-labs/verana-frontend/issues/183)) ([c6c7253](https://github.com/verana-labs/verana-frontend/commit/c6c7253142c57b534ed0c8d65a7c111bf2491180))
* trId error build ([#196](https://github.com/verana-labs/verana-frontend/issues/196)) ([2ab4f04](https://github.com/verana-labs/verana-frontend/commit/2ab4f04f0dffcf9ae69e4fdcbb076eeede8f58a1))
* update ci to point to current version ([#216](https://github.com/verana-labs/verana-frontend/issues/216)) ([44f600f](https://github.com/verana-labs/verana-frontend/commit/44f600f0e1eed9cd1346fd4381dc5f46bc4dea37))
* Update endpoint charts testnet ([#187](https://github.com/verana-labs/verana-frontend/issues/187)) ([242b279](https://github.com/verana-labs/verana-frontend/commit/242b279bc9670640063f4731379099f9b61812c7))

## [0.2.0](https://github.com/verana-labs/verana-frontend/compare/v0.1.1...v0.2.0) (2026-01-22)


### Features

* **main:** participants  ([#181](https://github.com/verana-labs/verana-frontend/issues/181)) ([6e78711](https://github.com/verana-labs/verana-frontend/commit/6e78711ba0385c90ce7317c19778b5891bbda3ea))
* **main:** participants ([#176](https://github.com/verana-labs/verana-frontend/issues/176)) ([e3f0eba](https://github.com/verana-labs/verana-frontend/commit/e3f0eba0b98deb4ecf0cddb2016879311c95f623))


### Bug Fixes

* fix build failure caused by recursive chown ([#178](https://github.com/verana-labs/verana-frontend/issues/178)) ([28aa7c6](https://github.com/verana-labs/verana-frontend/commit/28aa7c6efa022bfc47b6a933dd0220faf3e170e0))

## [0.1.1](https://github.com/verana-labs/verana-frontend/compare/v0.1.0...v0.1.1) (2026-01-20)


### Features

* Add release automation continous deployment and helm chart ([43938e8](https://github.com/verana-labs/verana-frontend/commit/43938e8e308dda2161e8a82010221ef63e0408fe))
* Add release automation continous deployment and helm chart ([755b59d](https://github.com/verana-labs/verana-frontend/commit/755b59d14d9754d217276844640dccfbdb5ff839))
* added Toño's variables as of 24/07 ([6e81b9a](https://github.com/verana-labs/verana-frontend/commit/6e81b9a1b7ae7fa61f886a9aecb161385decadd9))
* adding trigger for automatic deploy ([b15be31](https://github.com/verana-labs/verana-frontend/commit/b15be312ec76077406d9e3f131cbc59b74cba1c5))
* addint the workflow_dispath to be able to run the github action from the button ([#5](https://github.com/verana-labs/verana-frontend/issues/5)) ([ad734ee](https://github.com/verana-labs/verana-frontend/commit/ad734ee5ba4fc75b555ac20f692a3fbcc6495e3c))
* trigger docker deploy  on merge to main ([#14](https://github.com/verana-labs/verana-frontend/issues/14)) ([775fd34](https://github.com/verana-labs/verana-frontend/commit/775fd34e19c584d1cc3faee0d7e35db352642d0e))
