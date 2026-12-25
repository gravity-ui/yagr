### master

## [5.4.1](https://github.com/gravity-ui/yagr/compare/v5.4.0...v5.4.1) (2026-12-25)


### Bug Fixes

* **axes:** respect the chart font family for axis labels and tick values ([#333](https://github.com/gravity-ui/yagr/issues/333)) ([7af32f0](https://github.com/gravity-ui/yagr/commit/7af32f0eeaf5a64b72a0dc30c725a75ec596735e))

## [5.4.0](https://github.com/gravity-ui/yagr/compare/v5.3.1...v5.4.0) (2026-12-18)


### Features

* export labels plugin and stylesheet ([#326](https://github.com/gravity-ui/yagr/issues/326)) ([#325](https://github.com/gravity-ui/yagr/issues/325)) ([e53cb69](https://github.com/gravity-ui/yagr/commit/e53cb699f0d9095719046be5a7571d79d1e90cb8))


### Bug Fixes

* **aggregates:** skip undefined values in min, max and sum ([#328](https://github.com/gravity-ui/yagr/issues/328)) ([41ae40d](https://github.com/gravity-ui/yagr/commit/41ae40d35d8ab91af2684b70d90c6ec7f92618bb))
* **colors:** parse hex colors when shading unfocused series ([#331](https://github.com/gravity-ui/yagr/issues/331)) ([ae495d0](https://github.com/gravity-ui/yagr/commit/ae495d00e542e236e191b8e616473a6fa3eb4eef))
* keep the react entry from bundling the core ([#323](https://github.com/gravity-ui/yagr/issues/323)) ([34117e3](https://github.com/gravity-ui/yagr/commit/34117e3efcb8ac42f2158c158ff845c100bfcd57))

## [5.3.1](https://github.com/gravity-ui/yagr/compare/v5.3.0...v5.3.1) (2026-09-02)


### Bug Fixes

* track horizontal cursors at tooltip ([#320](https://github.com/gravity-ui/yagr/issues/320)) ([fbf0fb4](https://github.com/gravity-ui/yagr/commit/fbf0fb4270dd84fa3119d26161070ae8058eee66))

## [5.3.0](https://github.com/gravity-ui/yagr/compare/v5.2.0...v5.3.0) (2026-09-01)


### Features

* **scales:** add ori and dir settings for charts ([#318](https://github.com/gravity-ui/yagr/issues/318)) ([9fb55a4](https://github.com/gravity-ui/yagr/commit/9fb55a4c247222f6168cae9ae8b05fa27a760d40))

## [5.2.0](https://github.com/gravity-ui/yagr/compare/v5.1.0...v5.2.0) (2026-08-21)


### Features

* add fill option for line ([#316](https://github.com/gravity-ui/yagr/issues/316)) ([96092c6](https://github.com/gravity-ui/yagr/commit/96092c6b6fe13b3d929a1b377b85c3e50a6abec0))

## [5.1.0](https://github.com/gravity-ui/yagr/compare/v5.0.1...v5.1.0) (2026-08-12)


### Features

* export legend helpers ([#314](https://github.com/gravity-ui/yagr/issues/314)) ([0ef7976](https://github.com/gravity-ui/yagr/commit/0ef79765d89b251d9ae5a4748039085a0fc08f6a))

## [5.0.1](https://github.com/gravity-ui/yagr/compare/v5.0.0...v5.0.1) (2026-08-11)


### Bug Fixes

* clip dots outside the renderer block ([#311](https://github.com/gravity-ui/yagr/issues/311)) ([ff407d5](https://github.com/gravity-ui/yagr/commit/ff407d5963e55c83c53ae6aad2ba0eb1bd43bbc0))

## [5.0.0](https://github.com/gravity-ui/yagr/compare/v4.14.1...v5.0.0) (2026-07-24)


### ⚠ BREAKING CHANGES

* direct imports from dist and deprecated package subpaths are no longer supported.

### Features

* [BREAKING CHANGE] restrict package exports and add ESM/CJS builds ([#307](https://github.com/gravity-ui/yagr/issues/307)) ([177f7d3](https://github.com/gravity-ui/yagr/commit/177f7d3719b1860f0b19cecb3b473a7a926f40ac))

## [4.14.1](https://github.com/gravity-ui/yagr/compare/v4.14.0...v4.14.1) (2026-07-24)


### Bug Fixes

* exports files extensions ([#308](https://github.com/gravity-ui/yagr/issues/308)) ([5ab2385](https://github.com/gravity-ui/yagr/commit/5ab23858e9953754caddecc14aae68dab4257faf))

## [4.14.0](https://github.com/gravity-ui/yagr/compare/v4.13.9...v4.14.0) (2026-07-23)


### Features

* updated esbuild and package json for plugings aggregates ([#304](https://github.com/gravity-ui/yagr/issues/304)) ([1d1e476](https://github.com/gravity-ui/yagr/commit/1d1e476624a1abc8cc58124921c31ce67886bb67))

## [4.13.9](https://github.com/gravity-ui/yagr/compare/v4.13.8...v4.13.9) (2026-07-15)


### Bug Fixes

* remove baseUrl, use relative imports ([#302](https://github.com/gravity-ui/yagr/issues/302)) ([eb92a79](https://github.com/gravity-ui/yagr/commit/eb92a79e986bcb87107b0587a07c26e93506c3c5))

## [4.13.8](https://github.com/gravity-ui/yagr/compare/v4.13.7...v4.13.8) (2026-07-07)


### Bug Fixes

* fix release issues ([#300](https://github.com/gravity-ui/yagr/issues/300)) ([23b5947](https://github.com/gravity-ui/yagr/commit/23b5947a84a6bbdca3c466f234a1d3087c33c3cb))

## [4.13.6](https://github.com/gravity-ui/yagr/compare/v4.13.5...v4.13.6) (2026-06-23)


### Performance Improvements

* tooltip optimization ([#297](https://github.com/gravity-ui/yagr/issues/297)) ([f3a267c](https://github.com/gravity-ui/yagr/commit/f3a267c815e9300f63c22d932e00ada1f2d5210c))

## [4.13.5](https://github.com/gravity-ui/yagr/compare/v4.13.4...v4.13.5) (2026-05-21)


### Bug Fixes

* rewrite show false for uplot when showInGraph false ([#295](https://github.com/gravity-ui/yagr/issues/295)) ([65def47](https://github.com/gravity-ui/yagr/commit/65def478af6e7ca00f063fbbda8722cee79736ba))

## [4.13.4](https://github.com/gravity-ui/yagr/compare/v4.13.3...v4.13.4) (2026-05-07)


### Bug Fixes

* **cursor:** cursor points visibility ([#292](https://github.com/gravity-ui/yagr/issues/292)) ([912eb02](https://github.com/gravity-ui/yagr/commit/912eb020a202a55eac31bdcdde754949494f8c44))

## [4.13.3](https://github.com/gravity-ui/yagr/compare/v4.13.2...v4.13.3) (2026-04-16)


### Bug Fixes

* do not disable line if show is false ([#290](https://github.com/gravity-ui/yagr/issues/290)) ([58d3162](https://github.com/gravity-ui/yagr/commit/58d31621f7cfd815155ca8a3e212120ed34ac6b0))

## [4.13.2](https://github.com/gravity-ui/yagr/compare/v4.13.1...v4.13.2) (2026-04-06)


### Bug Fixes

* recalculate area on line visibility with showInGraph change ([#287](https://github.com/gravity-ui/yagr/issues/287)) ([787de13](https://github.com/gravity-ui/yagr/commit/787de1312fa403da11e41f22fc78b00e9a21e223))

## [4.13.1](https://github.com/gravity-ui/yagr/compare/v4.13.0...v4.13.1) (2026-04-01)


### Bug Fixes

* disable legend only for showInGraph false setting ([#285](https://github.com/gravity-ui/yagr/issues/285)) ([ca3acc8](https://github.com/gravity-ui/yagr/commit/ca3acc8992f4136c92686d30ab334977981c47ae))

## [4.13.0](https://github.com/gravity-ui/yagr/compare/v4.12.0...v4.13.0) (2026-04-01)


### Features

* disable legend option if showInGraph true ([#283](https://github.com/gravity-ui/yagr/issues/283)) ([dccb47c](https://github.com/gravity-ui/yagr/commit/dccb47cc5dfa6b146e3e3a2255b0fc5674e53a73))

## [4.12.0](https://github.com/gravity-ui/yagr/compare/v4.11.0...v4.12.0) (2026-01-27)


### Features

* adds ability hide serie from chart only ([#281](https://github.com/gravity-ui/yagr/issues/281)) ([08cedde](https://github.com/gravity-ui/yagr/commit/08ceddea1a3d888f4b29cb93ad9ad69d02bd3dd7))

## [4.11.0](https://github.com/gravity-ui/yagr/compare/v4.10.0...v4.11.0) (2025-12-11)


### Features

* **core:** add new hook for scale update ([#279](https://github.com/gravity-ui/yagr/issues/279)) ([f2482c2](https://github.com/gravity-ui/yagr/commit/f2482c2ba52be8d9ab9478588662e67d19557f69))

## [4.10.0](https://github.com/gravity-ui/yagr/compare/v4.9.2...v4.10.0) (2025-11-20)


### Features

* adds optional setting for scale "time" ([#277](https://github.com/gravity-ui/yagr/issues/277)) ([3c7ea9f](https://github.com/gravity-ui/yagr/commit/3c7ea9fb4e64d965a40a62fe1238673f67eb3a8f))

## [4.9.2](https://github.com/gravity-ui/yagr/compare/v4.9.1...v4.9.2) (2025-11-17)


### Bug Fixes

* declarative and immutable chart config ([#275](https://github.com/gravity-ui/yagr/issues/275)) ([4447b00](https://github.com/gravity-ui/yagr/commit/4447b0029d2a9c2d270aeeaddba8a1478ab0bf21))

## [4.9.1](https://github.com/gravity-ui/yagr/compare/v4.9.0...v4.9.1) (2025-10-06)


### Bug Fixes

* **tooltip:** fix YagrConfig.TooltipOptions.title defined as a function ([#273](https://github.com/gravity-ui/yagr/issues/273)) ([5203730](https://github.com/gravity-ui/yagr/commit/52037305a89f8ba31d42e4b588ec69ea8afac115))

## [4.9.0](https://github.com/gravity-ui/yagr/compare/v4.8.5...v4.9.0) (2025-07-24)


### Features

* added lineCap option for line style ([#271](https://github.com/gravity-ui/yagr/issues/271)) ([9751c21](https://github.com/gravity-ui/yagr/commit/9751c21862cae60fd8155c12566cf9658dff9969))

## [4.8.5](https://github.com/gravity-ui/yagr/compare/v4.8.4...v4.8.5) (2025-07-10)


### Bug Fixes

* built-in (default) tooltip visibility after data changed ([#269](https://github.com/gravity-ui/yagr/issues/269)) ([428713a](https://github.com/gravity-ui/yagr/commit/428713a178ec1d80c3b7ad5d7d1cf8919797dced))

## [4.8.4](https://github.com/gravity-ui/yagr/compare/v4.8.3...v4.8.4) (2025-07-09)


### Bug Fixes

* **legend:** escape quotes in data-serie-id attributes ([#267](https://github.com/gravity-ui/yagr/issues/267)) ([01f412d](https://github.com/gravity-ui/yagr/commit/01f412daa398965c3673c3dc43b42e5ea53e9473))

## [4.8.3](https://github.com/gravity-ui/yagr/compare/v4.8.2...v4.8.3) (2025-07-08)


### Bug Fixes

* **tooltip:** yarg tooltip ([#265](https://github.com/gravity-ui/yagr/issues/265)) ([8129d0a](https://github.com/gravity-ui/yagr/commit/8129d0aa84fe20d4d2eb8fcddaecc474744cb608))

## [4.8.2](https://github.com/gravity-ui/yagr/compare/v4.8.1...v4.8.2) (2025-07-08)


### Bug Fixes

* **tooltip:** yarg tooltip position when page scale changed ([#263](https://github.com/gravity-ui/yagr/issues/263)) ([ca846f6](https://github.com/gravity-ui/yagr/commit/ca846f6a2cbe3a66868b4f4021e5980710cb2547))

## [4.8.1](https://github.com/gravity-ui/yagr/compare/v4.8.0...v4.8.1) (2025-05-13)


### Bug Fixes

* **legend:** do not change visibility for hidden series in legend ([#260](https://github.com/gravity-ui/yagr/issues/260)) ([b5ee582](https://github.com/gravity-ui/yagr/commit/b5ee582863134adc9a63ab76afadcad14ded9bb9))

## [4.8.0](https://github.com/gravity-ui/yagr/compare/v4.7.2...v4.8.0) (2025-05-12)


### Features

* (legend) support showInLegend option ([#258](https://github.com/gravity-ui/yagr/issues/258)) ([19d9a7a](https://github.com/gravity-ui/yagr/commit/19d9a7adcd489225556ed9dcf04b7ac0b96ffcf3))

## [4.7.2](https://github.com/gravity-ui/yagr/compare/v4.7.1...v4.7.2) (2025-04-10)


### Bug Fixes

* imports from @gravity-ui/yagr/types ([#256](https://github.com/gravity-ui/yagr/issues/256)) ([e775e5e](https://github.com/gravity-ui/yagr/commit/e775e5eb7a26219d43e506b67c3318bd38cc8ca9))

## [4.7.1](https://github.com/gravity-ui/yagr/compare/v4.7.0...v4.7.1) (2025-04-07)


### Bug Fixes

* order of default import at package.json ([#253](https://github.com/gravity-ui/yagr/issues/253)) ([108ee86](https://github.com/gravity-ui/yagr/commit/108ee860b7609a1fa70a5cbf94a3c414c4c347fb))

## [4.7.0](https://github.com/gravity-ui/yagr/compare/v4.6.1...v4.7.0) (2025-04-04)


### Features

* update uplot to v1.6.32 ([#249](https://github.com/gravity-ui/yagr/issues/249)) ([45ccf1e](https://github.com/gravity-ui/yagr/commit/45ccf1e8c2b4e8f04396b5ebaf578f5ab7e23bbb))

## [4.6.1](https://github.com/gravity-ui/yagr/compare/v4.6.0...v4.6.1) (2025-03-04)


### Bug Fixes

* `dist` exports ([#247](https://github.com/gravity-ui/yagr/issues/247)) ([11a821f](https://github.com/gravity-ui/yagr/commit/11a821f95a7f2eea05ece0735965579ad495fc2b))
* fix clientHeight calculation ([#245](https://github.com/gravity-ui/yagr/issues/245)) ([0ac3eda](https://github.com/gravity-ui/yagr/commit/0ac3eda0d95787a6ac9b28e05802f87eae98de77))

## [4.6.0](https://github.com/gravity-ui/yagr/compare/v4.5.0...v4.6.0) (2025-02-06)


### Features

* Added uplot bands settings ([#242](https://github.com/gravity-ui/yagr/issues/242)) ([56c7128](https://github.com/gravity-ui/yagr/commit/56c71281d59f1c65cee2a52a2f09b9be070f336d))

## [4.5.0](https://github.com/gravity-ui/yagr/compare/v4.4.1...v4.5.0) (2025-01-30)


### Features

* add legendColorKey property to series options ([#239](https://github.com/gravity-ui/yagr/issues/239)) ([87f590b](https://github.com/gravity-ui/yagr/commit/87f590b9e4dd48a06ab241b66b37a3c63347ad6a))

## [4.4.1](https://github.com/gravity-ui/yagr/compare/v4.4.0...v4.4.1) (2025-01-27)


### Bug Fixes

* baseline align for legend items ([#236](https://github.com/gravity-ui/yagr/issues/236)) ([bb62787](https://github.com/gravity-ui/yagr/commit/bb62787ef2e8db8458050701830d1f93c0f67113))

## [4.4.0](https://github.com/gravity-ui/yagr/compare/v4.3.5...v4.4.0) (2025-01-09)


### Features

* use map for plot lines ([e80c0a5](https://github.com/gravity-ui/yagr/commit/e80c0a59909717bec62df29df0dac0d55214820a))


### Bug Fixes

* id generation ([eaf5595](https://github.com/gravity-ui/yagr/commit/eaf55952845f2524e4334d7c37fd897dbeb9a857))
* id generation ([d7fece3](https://github.com/gravity-ui/yagr/commit/d7fece37b83657358432c8d93a7b8e107d352e41))
* id generation ([a3f8e6a](https://github.com/gravity-ui/yagr/commit/a3f8e6a546a2794cd3ce1f42ef066c85eee705bf))
* id generation ([0bfe4d0](https://github.com/gravity-ui/yagr/commit/0bfe4d03b890425844bdc7b2909628eb035573fb))
* id generation func ([ec18654](https://github.com/gravity-ui/yagr/commit/ec18654e036c9306eda3e190a04db754a19717cd))
* moved to incremental id generator ([ed2def1](https://github.com/gravity-ui/yagr/commit/ed2def1d255e51f3486e12de9c9ba87a604e076e))
* review changes ([1699c82](https://github.com/gravity-ui/yagr/commit/1699c825f36e4039367bbc3b52e0101935c6f5db))
* use nanoid for id generations ([a26c10f](https://github.com/gravity-ui/yagr/commit/a26c10f7dadbddbb148bad7fe6bb316d9b9d0a77))

## [4.3.5](https://github.com/gravity-ui/yagr/compare/v4.3.4...v4.3.5) (2024-11-05)


### Bug Fixes

* tooltip position calculation ([#229](https://github.com/gravity-ui/yagr/issues/229)) ([26876d7](https://github.com/gravity-ui/yagr/commit/26876d7c1966a6a1d9f1ba089b2156e14b5f6bf0))

## [4.3.4](https://github.com/gravity-ui/yagr/compare/v4.3.3...v4.3.4) (2024-10-07)


### Bug Fixes

* update uplot to v1.6.31 ([#226](https://github.com/gravity-ui/yagr/issues/226)) ([b069208](https://github.com/gravity-ui/yagr/commit/b069208789cc02975d1dfc7c917c0c23f48b76ee))

## [4.3.3](https://github.com/gravity-ui/yagr/compare/v4.3.2...v4.3.3) (2024-09-27)


### Bug Fixes

* bug with focus in stacking column chart ([#222](https://github.com/gravity-ui/yagr/issues/222)) ([c04ac11](https://github.com/gravity-ui/yagr/commit/c04ac115217bd8df59d095cbf767dc096457a3a3))

## [4.3.2](https://github.com/gravity-ui/yagr/compare/v4.3.1...v4.3.2) (2024-09-19)


### Bug Fixes

* tooltip memory leak ([ec80853](https://github.com/gravity-ui/yagr/commit/ec80853d7cabe41ff4df129120e1e206cff36f9e))

## [4.3.1](https://github.com/gravity-ui/yagr/compare/v4.3.0...v4.3.1) (2024-08-13)


### Bug Fixes

* overscreen tooltip ([08e3337](https://github.com/gravity-ui/yagr/commit/08e33378c4f5f3b79486cc931d10336a594d28cd))

## [4.3.0](https://github.com/gravity-ui/yagr/compare/v4.2.4...v4.3.0) (2024-04-09)


### Features

* rebuild 4.5 ([#216](https://github.com/gravity-ui/yagr/issues/216)) ([a28e124](https://github.com/gravity-ui/yagr/commit/a28e124020bcf4d0f50acd0842a60f0e918a7eef))


### Bug Fixes

* fixed series transform for non stacked areas ([#214](https://github.com/gravity-ui/yagr/issues/214)) ([211c653](https://github.com/gravity-ui/yagr/commit/211c65354dd290ca28ba64bf565238ce672d7fca))

## [4.2.4](https://github.com/gravity-ui/yagr/compare/v4.2.3...v4.2.4) (2024-03-27)


### Bug Fixes

* fixed integral calculation ([#211](https://github.com/gravity-ui/yagr/issues/211)) ([888b483](https://github.com/gravity-ui/yagr/commit/888b48347d05a0592bb8f065dc0d5249bf9b7683))

## [4.2.3](https://github.com/gravity-ui/yagr/compare/v4.2.2...v4.2.3) (2024-01-29)


### Bug Fixes

* fixed axes update ([#209](https://github.com/gravity-ui/yagr/issues/209)) ([6dafbb1](https://github.com/gravity-ui/yagr/commit/6dafbb17b712ad83240f055db44e84eeac1119e7))

## [4.2.2](https://github.com/gravity-ui/yagr/compare/v4.2.1...v4.2.2) (2024-01-26)


### Bug Fixes

* fixed points rendering for devices with DPR &lt; 2 ([#207](https://github.com/gravity-ui/yagr/issues/207)) ([af61f6e](https://github.com/gravity-ui/yagr/commit/af61f6ed3f5a2be14d8fad73ea9b75c8b5c98b23))

## [4.2.1](https://github.com/gravity-ui/yagr/compare/v4.2.0...v4.2.1) (2024-01-24)


### Bug Fixes

* fixed fully redrawing updates in .setSeries ([#205](https://github.com/gravity-ui/yagr/issues/205)) ([e86f2cd](https://github.com/gravity-ui/yagr/commit/e86f2cd935638ec015b2f45972fdf5f4c5cd00ae))

## [4.2.0](https://github.com/gravity-ui/yagr/compare/v4.1.1...v4.2.0) (2024-01-18)


### Features

* added 'dispose' stage and fixed legend discard when chart is updating ([#203](https://github.com/gravity-ui/yagr/issues/203)) ([990c965](https://github.com/gravity-ui/yagr/commit/990c9651a5e5499b0081a4e822956f7ce6748d8d))

## [4.1.1](https://github.com/gravity-ui/yagr/compare/v4.1.0...v4.1.1) (2024-01-17)


### Bug Fixes

* fixed chart updatewhen legend changes ([700cfce](https://github.com/gravity-ui/yagr/commit/700cfceb01b2b30b8ee9a0cc00e2ffe2f4619d1c))

## [4.1.0](https://github.com/gravity-ui/yagr/compare/v4.0.4...v4.1.0) (2023-12-26)


### Features

* adding tooltip.showEmpty to allow show tooltip when there's no data ([#199](https://github.com/gravity-ui/yagr/issues/199)) ([83b66ee](https://github.com/gravity-ui/yagr/commit/83b66eefa0f538648c9d1dcd625a95dcce414e49))

## [4.0.4](https://github.com/gravity-ui/yagr/compare/v4.0.3...v4.0.4) (2023-12-25)


### Bug Fixes

* fixed tooltip positioning when synced with different scale ([#196](https://github.com/gravity-ui/yagr/issues/196)) ([100c472](https://github.com/gravity-ui/yagr/commit/100c472ee27e9c334a393e252d7cef7b46ac80d8))

## [4.0.3](https://github.com/gravity-ui/yagr/compare/v4.0.2...v4.0.3) (2023-12-11)


### Bug Fixes

* added option serieIndicies to CustomTrackingFunctionOptions ([#193](https://github.com/gravity-ui/yagr/issues/193)) ([79fcc3e](https://github.com/gravity-ui/yagr/commit/79fcc3e27594d6d45a07f11725584dca76a7bdcb))

## [4.0.2](https://github.com/gravity-ui/yagr/compare/v4.0.1...v4.0.2) (2023-12-11)


### Bug Fixes

* fixed inifinite loop in series traverse in tooltip's setCursor ([#191](https://github.com/gravity-ui/yagr/issues/191)) ([f7c0b2e](https://github.com/gravity-ui/yagr/commit/f7c0b2ef28392fd569cadc91e083ab2bd0e88413))

## [4.0.1](https://github.com/gravity-ui/yagr/compare/v4.0.0...v4.0.1) (2023-12-04)


### Bug Fixes

* fixed plotlines updates on uplot change ([#189](https://github.com/gravity-ui/yagr/issues/189)) ([ca268da](https://github.com/gravity-ui/yagr/commit/ca268da72f80560904dab0d8e6089b3ba84d7efb))

## [4.0.0](https://github.com/gravity-ui/yagr/compare/v3.11.4...v4.0.0) (2023-11-27)


### ⚠ BREAKING CHANGES

* bump version ([#187](https://github.com/gravity-ui/yagr/issues/187))

### Features

* bump version ([#187](https://github.com/gravity-ui/yagr/issues/187)) ([049b307](https://github.com/gravity-ui/yagr/commit/049b307e68684e371c36411ba5bee864bdf75799))

## [3.11.4](https://github.com/gravity-ui/yagr/compare/v3.11.3...v3.11.4) (2023-11-22)


### Bug Fixes

* persist subsribe state on full update ([#184](https://github.com/gravity-ui/yagr/issues/184)) ([b0721d9](https://github.com/gravity-ui/yagr/commit/b0721d92e82dec187afa0f7a918176d4a9e20825))

## [3.11.3](https://github.com/gravity-ui/yagr/compare/v3.11.2...v3.11.3) (2023-11-21)


### Bug Fixes

* persist cursor position on full update ([#182](https://github.com/gravity-ui/yagr/issues/182)) ([939e29b](https://github.com/gravity-ui/yagr/commit/939e29bb4036657a297100b9899b52002131697e))

## [3.11.2](https://github.com/gravity-ui/yagr/compare/v3.11.1...v3.11.2) (2023-11-17)


### Bug Fixes

* fixed react component to drop ref on disposing ([#179](https://github.com/gravity-ui/yagr/issues/179)) ([c419cb9](https://github.com/gravity-ui/yagr/commit/c419cb9119c5cb08057bc02973700ce9acb167e6))

## [3.11.1](https://github.com/gravity-ui/yagr/compare/v3.11.0...v3.11.1) (2023-11-08)


### Bug Fixes

* fixed tooltip render on pin with empty data ([#176](https://github.com/gravity-ui/yagr/issues/176)) ([52a0847](https://github.com/gravity-ui/yagr/commit/52a0847e8ff4a653ab34194c54af5a24870a6193))

## [3.11.0](https://github.com/gravity-ui/yagr/compare/v3.10.6...v3.11.0) (2023-10-23)


### Features

* added options for custom tooltip tracking fn ([#171](https://github.com/gravity-ui/yagr/issues/171)) ([03697d0](https://github.com/gravity-ui/yagr/commit/03697d03990957a7ca744845f5550b77ef00b133))


### Bug Fixes

* fixed empty chart updating ([#174](https://github.com/gravity-ui/yagr/issues/174)) ([05f9964](https://github.com/gravity-ui/yagr/commit/05f99646e8ef2e6ea930cea86556f562e96b2784))

## [3.10.6](https://github.com/gravity-ui/yagr/compare/v3.10.5...v3.10.6) (2023-10-10)


### Bug Fixes

* fixed tooltip render when a lot of lines ([#168](https://github.com/gravity-ui/yagr/issues/168)) ([8fff973](https://github.com/gravity-ui/yagr/commit/8fff9735395ac3df754e84ea73fe69364106f3f7))

## [3.10.5](https://github.com/gravity-ui/yagr/compare/v3.10.4...v3.10.5) (2023-10-09)


### Bug Fixes

* fixed pagination infinity pages ([#166](https://github.com/gravity-ui/yagr/issues/166)) ([4de5b30](https://github.com/gravity-ui/yagr/commit/4de5b30b603b3db4072f7f31e2ea865dcdbf49c0))

## [3.10.4](https://github.com/gravity-ui/yagr/compare/v3.10.3...v3.10.4) (2023-10-05)


### Bug Fixes

* fixed width and height of plotlines for filling full rect ([#164](https://github.com/gravity-ui/yagr/issues/164)) ([a6e94c6](https://github.com/gravity-ui/yagr/commit/a6e94c6f7610628564d0ffab0721b563258c35af))

## [3.10.3](https://github.com/gravity-ui/yagr/compare/v3.10.2...v3.10.3) (2023-10-05)


### Bug Fixes

* fixed drawMarkersIfRequired in case if timeline.length == 1 ([#163](https://github.com/gravity-ui/yagr/issues/163)) ([9a506f4](https://github.com/gravity-ui/yagr/commit/9a506f491814b5145ea98498a91e383ab2e98859))
* fixed update point cursro in case if it's empty ([#161](https://github.com/gravity-ui/yagr/issues/161)) ([25c1da4](https://github.com/gravity-ui/yagr/commit/25c1da420c5f5f8e66c072d27048b23b771ddfd3))

## [3.10.2](https://github.com/gravity-ui/yagr/compare/v3.10.1...v3.10.2) (2023-10-02)


### Bug Fixes

* changed legends totalSpace calculation formula ([#159](https://github.com/gravity-ui/yagr/issues/159)) ([900193c](https://github.com/gravity-ui/yagr/commit/900193cae53f4b69948ce328a5027064999e3851))

## [3.10.1](https://github.com/gravity-ui/yagr/compare/v3.10.0...v3.10.1) (2023-09-30)


### Bug Fixes

* set option "updateLegend" to false in "extended" behaviour ([#157](https://github.com/gravity-ui/yagr/issues/157)) ([7f5d065](https://github.com/gravity-ui/yagr/commit/7f5d06568a9eff4df51d29ddd3a642e2017d9ed0))

## [3.10.0](https://github.com/gravity-ui/yagr/compare/v3.9.0...v3.10.0) (2023-09-28)


### Features

* added 'extended' legends item onClick behaviour ([#154](https://github.com/gravity-ui/yagr/issues/154)) ([13e19d3](https://github.com/gravity-ui/yagr/commit/13e19d3e1d01cab152ed7782b71e38868ce88758))

## [3.9.0](https://github.com/gravity-ui/yagr/compare/v3.8.1...v3.9.0) (2023-09-27)


### Features

* added tooltip.omitBy option to omit arbitrary line from tooltip by predicate ([#152](https://github.com/gravity-ui/yagr/issues/152)) ([735e62b](https://github.com/gravity-ui/yagr/commit/735e62bcec95a856a27578fefe69351710538255))

## [3.8.1](https://github.com/gravity-ui/yagr/compare/v3.8.0...v3.8.1) (2023-09-15)


### Bug Fixes

* fixed cursor points updating on series update ([#147](https://github.com/gravity-ui/yagr/issues/147)) ([1185d21](https://github.com/gravity-ui/yagr/commit/1185d218b10df12d7822f024eacc60584f862df6))

## [3.8.0](https://github.com/gravity-ui/yagr/compare/v3.7.13...v3.8.0) (2023-09-11)


### Features

* add tooltip.strategy = 'drag' ([#145](https://github.com/gravity-ui/yagr/issues/145)) ([2d102f0](https://github.com/gravity-ui/yagr/commit/2d102f05801d5ac3ad5e66095e378bf15e407553))

## [3.7.13](https://github.com/gravity-ui/yagr/compare/v3.7.12...v3.7.13) (2023-09-05)


### Bug Fixes

* forced plot bands to draw only inside plotting area ([#140](https://github.com/gravity-ui/yagr/issues/140)) ([72839b1](https://github.com/gravity-ui/yagr/commit/72839b1c3ceac884230ff21806b5892283109c29))

## [3.7.12](https://github.com/gravity-ui/yagr/compare/v3.7.11...v3.7.12) (2023-08-31)


### Bug Fixes

* fixed default bars width passing ([#138](https://github.com/gravity-ui/yagr/issues/138)) ([7dd18e5](https://github.com/gravity-ui/yagr/commit/7dd18e512132b4ca867fea16a7d3f423f6a33985))

## [3.7.11](https://github.com/gravity-ui/yagr/compare/v3.7.10...v3.7.11) (2023-08-26)


### Bug Fixes

* fixed common spanGaps option passing ([#130](https://github.com/gravity-ui/yagr/issues/130)) ([b71905f](https://github.com/gravity-ui/yagr/commit/b71905f282c6f1deb10440a9fd0d2268607ce0d2))

## [3.7.10](https://github.com/gravity-ui/yagr/compare/v3.7.9...v3.7.10) (2023-08-23)


### Bug Fixes

* fixed data aggregation plugin ([#135](https://github.com/gravity-ui/yagr/issues/135)) ([d4ae62c](https://github.com/gravity-ui/yagr/commit/d4ae62c31ed20171e28174a04420024789f378f2))

## [3.7.9](https://github.com/gravity-ui/yagr/compare/v3.7.8...v3.7.9) (2023-08-18)


### Bug Fixes

* fixed markers plugin initiation ([#133](https://github.com/gravity-ui/yagr/issues/133)) ([ed82236](https://github.com/gravity-ui/yagr/commit/ed822362f9acb3001505ed25265bb62f2531be3e))

## [3.7.8](https://github.com/gravity-ui/yagr/compare/v3.7.7...v3.7.8) (2023-08-15)


### Bug Fixes

* fixed tooltip pin/unpin for all strategies ([#131](https://github.com/gravity-ui/yagr/issues/131)) ([f1d5c28](https://github.com/gravity-ui/yagr/commit/f1d5c287cd02a3e35227da600763bad3dabea452))

## [3.7.7](https://github.com/gravity-ui/yagr/compare/v3.7.6...v3.7.7) (2023-08-10)


### Bug Fixes

* fixed data-refs plugin ([#128](https://github.com/gravity-ui/yagr/issues/128)) ([f7de2a9](https://github.com/gravity-ui/yagr/commit/f7de2a92a6a33d12f2b899847a81d1860e74c188))
* updated uplot ([#127](https://github.com/gravity-ui/yagr/issues/127)) ([642cda1](https://github.com/gravity-ui/yagr/commit/642cda1b03ea1fba0f7af101a71927691ec99d8b))

## [3.7.6](https://github.com/gravity-ui/yagr/compare/v3.7.5...v3.7.6) (2023-08-09)


### Bug Fixes

* fixed plotlines removes, update bug with cached uHook ([#125](https://github.com/gravity-ui/yagr/issues/125)) ([9709797](https://github.com/gravity-ui/yagr/commit/9709797f9f79f5308ff5b25d7c7ef8c45cf19e3d))

## [3.7.5](https://github.com/gravity-ui/yagr/compare/v3.7.4...v3.7.5) (2023-08-03)


### Bug Fixes

* fixed plotlines update ([#123](https://github.com/gravity-ui/yagr/issues/123)) ([d3f24d4](https://github.com/gravity-ui/yagr/commit/d3f24d452f8d86beedf9139fd091f4de7452f2a2))

## [3.7.4](https://github.com/gravity-ui/yagr/compare/v3.7.3...v3.7.4) (2023-08-02)


### Bug Fixes

* fixed cursor pin in case if uplot not rendered yet ([#121](https://github.com/gravity-ui/yagr/issues/121)) ([3b7e58c](https://github.com/gravity-ui/yagr/commit/3b7e58c1d102d7b90423ecc1a5d918fa78387b6b))

## [3.7.3](https://github.com/gravity-ui/yagr/compare/v3.7.2...v3.7.3) (2023-08-01)


### Bug Fixes

* fixde setScales method ([#119](https://github.com/gravity-ui/yagr/issues/119)) ([e693065](https://github.com/gravity-ui/yagr/commit/e69306532eeda4c55be0ddaae73f48d76cb3fb5b))

## [3.7.2](https://github.com/gravity-ui/yagr/compare/v3.7.1...v3.7.2) (2023-07-31)


### Bug Fixes

* fixed series update ([#117](https://github.com/gravity-ui/yagr/issues/117)) ([d5afe05](https://github.com/gravity-ui/yagr/commit/d5afe05d4ba4d8e9598496149b3209bcefc8213f))

## [3.7.1](https://github.com/gravity-ui/yagr/compare/v3.7.0...v3.7.1) (2023-07-28)


### Bug Fixes

* fixed hooks update ([#113](https://github.com/gravity-ui/yagr/issues/113)) ([9272e5e](https://github.com/gravity-ui/yagr/commit/9272e5e7016b5a7ef781c8c2c5e1c60b97a70b5f))

## [3.7.0](https://github.com/gravity-ui/yagr/compare/v3.6.1...v3.7.0) (2023-07-24)


### Features

* added tooltip on update strategy ([#111](https://github.com/gravity-ui/yagr/issues/111)) ([41f0c10](https://github.com/gravity-ui/yagr/commit/41f0c105eb3e42fc18644797e5fe113f146f3217))

## [3.6.1](https://github.com/gravity-ui/yagr/compare/v3.6.0...v3.6.1) (2023-07-21)


### Bug Fixes

* react and refs ([#109](https://github.com/gravity-ui/yagr/issues/109)) ([de8058d](https://github.com/gravity-ui/yagr/commit/de8058d85aea1390f9270c507fc7b3243388de59))

## [3.6.0](https://github.com/gravity-ui/yagr/compare/v3.5.5...v3.6.0) (2023-07-17)


### Features

* add new tooltip actions + reset method ([#104](https://github.com/gravity-ui/yagr/issues/104)) ([f02c3e8](https://github.com/gravity-ui/yagr/commit/f02c3e812b7b45f528c01369fa7724d69777ec64))
* added  hard-update option for setConfig and react component ([#105](https://github.com/gravity-ui/yagr/issues/105)) ([104334f](https://github.com/gravity-ui/yagr/commit/104334fe4ce9754193495337086aa50929edac78))


### Bug Fixes

* ensure unique ticks ([#106](https://github.com/gravity-ui/yagr/issues/106)) ([67bd3d0](https://github.com/gravity-ui/yagr/commit/67bd3d0d6c58802468e7de631637af4a1e5d1f20))

## [3.5.5](https://github.com/gravity-ui/yagr/compare/v3.5.4...v3.5.5) (2023-07-13)


### Bug Fixes

* tooltip pinnig ([#102](https://github.com/gravity-ui/yagr/issues/102)) ([2d2b4a4](https://github.com/gravity-ui/yagr/commit/2d2b4a4ac26c2e4be1c203a4d9cfca452b4e8eef))

## [3.5.4](https://github.com/gravity-ui/yagr/compare/v3.5.3...v3.5.4) (2023-07-13)


### Bug Fixes

* fixed drawMarkersIfRequired ([#100](https://github.com/gravity-ui/yagr/issues/100)) ([0dee458](https://github.com/gravity-ui/yagr/commit/0dee45812240ab4c9c9107d4c415b39525bfaf9d))

## [3.5.3](https://github.com/gravity-ui/yagr/compare/v3.5.2...v3.5.3) (2023-07-13)


### Bug Fixes

* fixed pinning tooltip on range selection ([#98](https://github.com/gravity-ui/yagr/issues/98)) ([2762387](https://github.com/gravity-ui/yagr/commit/2762387c361104b9175651c827f83972ae59212b))

## [3.5.2](https://github.com/gravity-ui/yagr/compare/v3.5.1...v3.5.2) (2023-07-13)


### Bug Fixes

* fixed typings for tooltip and plotLines ([#96](https://github.com/gravity-ui/yagr/issues/96)) ([fe2f59b](https://github.com/gravity-ui/yagr/commit/fe2f59bac91915eef8a939a2e4d076322618ec6e))

## [3.5.1](https://github.com/gravity-ui/yagr/compare/v3.5.0...v3.5.1) (2023-07-12)


### Bug Fixes

* fixed setSeries for dots ([#94](https://github.com/gravity-ui/yagr/issues/94)) ([5fedb3d](https://github.com/gravity-ui/yagr/commit/5fedb3de41b07017c0a96c3ef9feeb82cb913e62))

## [3.5.0](https://github.com/gravity-ui/yagr/compare/v3.4.1...v3.5.0) (2023-07-12)


### Features

* added tooltip pin strategy + fixed dynamic updates of dot-series ([#92](https://github.com/gravity-ui/yagr/issues/92)) ([3babd4b](https://github.com/gravity-ui/yagr/commit/3babd4bf8d4dd65c2c3a9a8b0bd2eb8d61360da2))

## [3.4.1](https://github.com/gravity-ui/yagr/compare/v3.4.0...v3.4.1) (2023-07-11)


### Bug Fixes

* updated data refs notations ([#90](https://github.com/gravity-ui/yagr/issues/90)) ([79437df](https://github.com/gravity-ui/yagr/commit/79437df91917e352a777c00859778da3eca0a66f))

## [3.4.0](https://github.com/gravity-ui/yagr/compare/v3.3.6...v3.4.0) (2023-07-10)


### Features

* added .setTitle method, subscription state, data refs and range tracking ([8fbbb5c](https://github.com/gravity-ui/yagr/commit/8fbbb5ccfcb2ab7b78e78da108bba83c1e0e4d04))

## [3.3.6](https://github.com/gravity-ui/yagr/compare/v3.3.5...v3.3.6) (2023-07-10)


### Bug Fixes

* **dynamic-updates:** fixed series options override ([#86](https://github.com/gravity-ui/yagr/issues/86)) ([9fdd83e](https://github.com/gravity-ui/yagr/commit/9fdd83e3430b5380db2fb7d14aaa1885a6574407))

## [3.3.5](https://github.com/gravity-ui/yagr/compare/v3.3.4...v3.3.5) (2023-07-06)


### Bug Fixes

* removed redundant reinit after full update + fixed batch series update ([#84](https://github.com/gravity-ui/yagr/issues/84)) ([5f181ec](https://github.com/gravity-ui/yagr/commit/5f181ec76dff76be93a8c811a2f69cb4fbfbf384))

## [3.3.4](https://github.com/gravity-ui/yagr/compare/v3.3.3...v3.3.4) (2023-07-05)


### Bug Fixes

* fixed dynamic updates of series in case if changed only data ([#82](https://github.com/gravity-ui/yagr/issues/82)) ([9ff1979](https://github.com/gravity-ui/yagr/commit/9ff1979aa280b9f77272ba62134a4dcc4948424d))

## [3.3.3](https://github.com/gravity-ui/yagr/compare/v3.3.2...v3.3.3) (2023-07-05)


### Bug Fixes

* **react:** fixed react typings ([#80](https://github.com/gravity-ui/yagr/issues/80)) ([532d1f4](https://github.com/gravity-ui/yagr/commit/532d1f46b8c2c0a7e50e0601962ce154ba52dea6))

## [3.3.2](https://github.com/gravity-ui/yagr/compare/v3.3.1...v3.3.2) (2023-07-04)


### Bug Fixes

* fixed setConfig config update ([#78](https://github.com/gravity-ui/yagr/issues/78)) ([0c43ac1](https://github.com/gravity-ui/yagr/commit/0c43ac1bd568bb248da4b29f6cc5882ee076e3c2))

## [3.3.1](https://github.com/gravity-ui/yagr/compare/v3.3.0...v3.3.1) (2023-07-02)


### Bug Fixes

* fixed initRender to support updates without legend dom node change ([c8810d6](https://github.com/gravity-ui/yagr/commit/c8810d632dda66901f776bd372d4304868d25deb))

## [3.3.0](https://github.com/gravity-ui/yagr/compare/v3.2.1...v3.3.0) (2023-06-30)


### Features

* version bump ([#74](https://github.com/gravity-ui/yagr/issues/74)) ([e2d6743](https://github.com/gravity-ui/yagr/commit/e2d6743f05bb836fed77e98cbf926717e110d771))

## [3.2.1](https://github.com/gravity-ui/yagr/compare/v3.2.0...v3.2.1) (2023-06-30)


### Bug Fixes

* fixed setAxes method ([68ce5c1](https://github.com/gravity-ui/yagr/commit/68ce5c122ef1cbd7c748df7fdeef9e7998361677))

## [3.2.0](https://github.com/gravity-ui/yagr/compare/v3.1.0...v3.2.0) (2023-06-23)

### Features

-   version bump ([e89d01c](https://github.com/gravity-ui/yagr/commit/e89d01c20222e6ab1d1afedccb0150d1d63c3297))

## [3.1.0](https://github.com/gravity-ui/yagr/compare/v3.0.0...v3.1.0) (2023-06-23)

### Features

-   added single-ton tooltip, fixed package config ([55ffc2b](https://github.com/gravity-ui/yagr/commit/55ffc2b52da7c9c86b8cc317ee84cf98dcfd5164))

### Bug Fixes

-   remove tooltip handlers on dispose + don't reiniit hooks ([a33f666](https://github.com/gravity-ui/yagr/commit/a33f666d3a939f761fb3577c7d18357873c7bc6d))
-   removed redundant typings and .d.ts reexporter ([cb291bd](https://github.com/gravity-ui/yagr/commit/cb291bd496d016e65d8d45dc4ba44acd0765b31d))

## [3.0.0](https://github.com/gravity-ui/yagr/compare/v2.2.6...v3.0.0) (2023-06-21)

### Configuratoin

-   Fixed typo `appereance` -> `appearance` in `YagrConfig['chart']`

### Refactor

-   Refactored `YagrCore` class to use mixins.
-   Refactored batch mechanism to support multiple Yagr change calls in single batch
-   Refactored Yagr React component to support `setConfig` instead of re-initialization of Yagr instance on every config update
-   Got rid of Rollup, using ESBuild instead

### Scales

-   Fixed `setVisible` method for stacked areas

### Methods

-   Removed workaround to fix [uPlot issue](https://github.com/leeoniya/uPlot/issues/680) in `setVisible` method
-   Added `setScales` method
-   Added generic `setConfig` method. Currently in expriemental mode

### Tooltip

-   Fixed tooltip render initial position (now it renders in `boundClassName` element)
-   Added virtual tooltip mode
-   Added useCustomTooltip hook for React

### Legend

-   Fixed legend series mark background-color

## [2.2.6](https://github.com/gravity-ui/yagr/compare/v2.2.5...v2.2.6) (2023-06-19)

### Bug Fixes

-   fixed legend rendering ([176a25d](https://github.com/gravity-ui/yagr/commit/176a25d8ba0c273c34b468b56656dfe1edc04fea))

## [2.2.5](https://github.com/gravity-ui/yagr/compare/v2.2.4...v2.2.5) (2023-06-02)

> > > > > > > main

## Examples

-   Added React + Custom React tooltip examples
-   Added `setScales`, dynamic updates and hooks examples

## [2.2.5](https://github.com/gravity-ui/yagr/compare/v2.2.4...v2.2.5) (2023-06-02)

### Bug Fixes

-   **YagrCore:** fix resize handling ([#57](https://github.com/gravity-ui/yagr/issues/57)) ([3ae9b43](https://github.com/gravity-ui/yagr/commit/3ae9b436324fd1ec7a9585f48a82d436a7fb468c))

## [2.2.4](https://github.com/gravity-ui/yagr/compare/v2.2.3...v2.2.4) (2023-04-13)

### Bug Fixes

-   change background color in case of dark-hc theme ([#53](https://github.com/gravity-ui/yagr/issues/53)) ([a647216](https://github.com/gravity-ui/yagr/commit/a647216f0c527b6bfdb9a0cfc630bd07acea3302))

## [2.2.3](https://github.com/gravity-ui/yagr/compare/v2.2.2...v2.2.3) (2022-12-13)

### Bug Fixes

-   columns render options ([#48](https://github.com/gravity-ui/yagr/issues/48)) ([034d652](https://github.com/gravity-ui/yagr/commit/034d65279595b8971a6fb7c03a3e5c9619127123))

## [2.2.2](https://github.com/gravity-ui/yagr/compare/v2.2.1...v2.2.2) (2022-12-12)

### Bug Fixes

-   legend show and hide all button ([da98045](https://github.com/gravity-ui/yagr/commit/da98045ee8f98ab3b3633deff0425c89ab1c6699))

## [2.2.1](https://github.com/gravity-ui/yagr/compare/v2.2.0...v2.2.1) (2022-12-09)

### Bug Fixes

-   build dist with new release flow ([8da1b5d](https://github.com/gravity-ui/yagr/commit/8da1b5d0710d7ea3378fc6a5a6374a3b7a1d0ae2))

## [2.2.0](https://github.com/gravity-ui/yagr/compare/v2.1.1...v2.2.0) (2022-12-09)

### Features

-   move yagr to gravity-ui organization ([24b3c27](https://github.com/gravity-ui/yagr/commit/24b3c27ac9902bab824b2897150e246c7c3541bf))
-   test release flow ([#34](https://github.com/gravity-ui/yagr/issues/34)) ([97baa13](https://github.com/gravity-ui/yagr/commit/97baa1336df66982b83250b0e1d9a578db1ddc8f))

### Bug Fixes

-   try fix release flow ([516b329](https://github.com/gravity-ui/yagr/commit/516b32976c4b352bd361515905f444997932555e))

### 2.1.0 (08-12-2022)

#### Column Series

-   Added pass column render options to `series`

#### PlotLines

-   Added posibility to render dashed lines

### 2.0.0 (19-04-2022)

#### Documentation

-   Updated documentation to meet new major version.

#### Breaking changes

##### Yagr instances

-   Make charts adaptive by default.
-   All utility helpers (such as `theme`, `i18n`, `colorParser`) moved into `yagr.utils`.
-   Removed `refPoints` and simplified scale min/max calculations.
-   Renamed `toggleSerieVisibility` to `setVisible`, and changed signature to `setVisible(lineId: string | null, show: boolean): void`.
-   Changed `setFocus` signature to `setFocus(lineId: string | null, focus: boolean): void`.

##### ColorParser

-   `ColorParser` now is not a singleton and moved into `yagr.utils.colors`.

##### ThemeDefaults

-   `ThemeDefaults` now is not a singleton and moved into `yagr.utils.theme`.

##### Config

-   Removed `settings` fields.
-   Refactored `chart` field, now it includes all settings from `settings` field, and diverged fields by domains.

##### Hooks

-   All extended `yagr.hooks` now passing consistent `{chart: Yagr}` argument to handlers.

##### Scales

-   Removed `maxTicks` field. It was never worked.

##### Typings

-   Splited different series options by `type`, which allows to enable more comprehensible completions in TypeScript.
-   Renamed: `InterpolationSetting` -> `InterpolationType`.

##### PlotLines

-   Removed `setThreshold` (looks like duplicate for `addPlotLines`).
-   Renamed `addPlotLines` to `add`.

#### New features

##### Config

-   Added custom Yagr plugins support.

##### Yagr methods

-   Added `yagr.setSeries` method which updates/sets series and redraws them.
-   Added `yagr.setAxes` method which updates/adds axes and redraws them if required.
-   Added `yagr.setLocale` method which changes locale and redraws all i18n-including elements.
-   Added `yagr.setTheme` method which changes theme and redraws chart.
-   Added `yagr,getSeriesById` which returns uPlot's `Series` type by Yagr's series ID.
-   Added `yagr.batch` which allows to run multiple changes in single redraw.

##### Axes

-   Added `splitsCount` which helps to render axes with given number of splits.

##### Hooks

-   Add `stage` hook which fires when `yagr.state.stage` changes.
-   All hooks' types redesigned to support hook arguments completeions.

##### Theme

-   Themes now not shared between Yagr instances, they now can be different per instance.
-   Added theme customization docs.

##### Tooltip

-   Combined `tooltip.enabled` with `tooltip.show` (removed `enabled`).
-   Tooltip now support `.on('<action>', <handler>)` which allows to subsribe on tooltip action emitting insted of single `onStateChange` callback. Also `.off` method is available.
-   Added `yagr.plugins.tooltip.display()` method which allows to display tooltip in given place with given X-axis index programmaticaly.

##### Cursor

-   Add `updatePoints` method which redraws cursor points in case of series options was changed.

##### PlotLines

-   Add `yagr.plugins.plotLines.get` method which returns current plotlines

#### Fixes

#### Yagr

-   Fixed Yagr ID generation to avoid IDs starting with numbers

#### Tooltip

-   Fixed tooltip's HTML ID generation
-   Removed redundant `draw` hook calling on `setFocus(null)` via tooltip

### 1.4.1 (15-03-2022)

-   Exporting hooks's signature typings

### 1.4.0 (11-02-2022)

#### Hooks

-   Add new parameter `chart` into the `onSelect` hook
-   use `timeMultiplier` to correctly evaluate `from` and `to` values

### 1.3.8 (26-01-2022)

#### Processing

-   Fixed normalization in case of row sum equals zero

### 1.3.7 (21-12-2021)

#### Scales

-   Properly define logarithmic scale values

#### Legend

-   Fixed legend series toggle

### 1.3.6 (02-12-2021)

#### Legend

-   Fixed legend items' `seried-idx` attribute

### 1.3.5 (30-11-2021)

#### Processing

-   Fixed `left` interpolation

### 1.3.4 (13-10-2021)

#### Tooltip

-   Properly render serie name by escaping html

#### Legend

-   Fix a problem with quoted series names

### 1.3.3 (11-10-2021)

#### Tooltip

-   Store tooltip plugin in `yagr.plugins` for direct access to methods
-   Unpin and hide tooltip when plot resizing.

#### Processing

-   Added `snapToValues = false` for interpolation cursor snapping
