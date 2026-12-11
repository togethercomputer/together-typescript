# Changelog

## [1.4.0](https://github.com/togethercomputer/together-typescript/compare/v1.3.0...v1.4.0) (2026-12-10)


### Features

* **billing:** add organization billing usage endpoint ([10db883](https://github.com/togethercomputer/together-typescript/commit/10db8838d35daed5b235076856b98f25fe4a6327))
* **configs:** add release channel filter and membership to model config listing ([21c8faa](https://github.com/togethercomputer/together-typescript/commit/21c8faa3a53be9539709cfdbbc9dce5682887092))
* **files:** document account standing errors on file upload ([28e54e1](https://github.com/togethercomputer/together-typescript/commit/28e54e150c2e729bab996b26eae94724a5f28eef))
* **responses:** add OpenAI Responses API endpoint spec ([0475628](https://github.com/togethercomputer/together-typescript/commit/0475628936b578af50741392b72817179742f545))
* split billing usage line items into usage and fixed variants ([e5f5abe](https://github.com/togethercomputer/together-typescript/commit/e5f5abe87d344d585a6b1ce48596b1251499a284))


### Bug Fixes

* pin STLC trunk refs so forged origin/main tags cannot hijack promote ([#25](https://github.com/togethercomputer/together-typescript/issues/25)) ([bae0b7c](https://github.com/togethercomputer/together-typescript/commit/bae0b7c1d9bf6c26445d1c982d6d9513b1048d11))
* reject unsafe ChatCompletionStream indexes (MYTH-1377) ([#27](https://github.com/togethercomputer/together-typescript/issues/27)) ([597f287](https://github.com/togethercomputer/together-typescript/commit/597f2878210ecf3ce64392a078539eca323b4701))
* **whoami:** remove the unused 504 response ([b92b932](https://github.com/togethercomputer/together-typescript/commit/b92b9325868fb4f10ea0040f0f5e7eeb5c62468f))
* wrap non-SDK runner errors instead of crashing the host process ([#26](https://github.com/togethercomputer/together-typescript/issues/26)) ([519888e](https://github.com/togethercomputer/together-typescript/commit/519888e1a94a2252b4eb94cf3ea80b69bccc6d00))


### Chores

* remove together-ai migrate CLI ([#267](https://github.com/togethercomputer/together-typescript/issues/267)) ([15db92c](https://github.com/togethercomputer/together-typescript/commit/15db92c7aee6eee5eb93cf5bb3bc4c3debf85d93))


### Documentation

* remove deprecated Orpheus model from speech schema (MLE-9662) ([#829](https://github.com/togethercomputer/together-typescript/issues/829)) ([111800d](https://github.com/togethercomputer/together-typescript/commit/111800dda372f22a7fba08f0de2374107a5638a9))
* **responses:** set store and background response examples to false ([f96da5e](https://github.com/togethercomputer/together-typescript/commit/f96da5ebafff7707322fe95efd2e4de48a954e09))
* **responses:** shorten the stateless note on create response ([5a2a359](https://github.com/togethercomputer/together-typescript/commit/5a2a35908a7812927fd3b4f05d4a02598a4c31a8))

## [1.3.0](https://github.com/togethercomputer/together-typescript/compare/v1.2.0...v1.3.0) (2026-12-01)


### Features

* **jig:** add model_name to deployment create, update, and response ([6a05467](https://github.com/togethercomputer/together-typescript/commit/6a05467610ec1db6fc29b5d8eadee992a6d66127))
* **jig:** add traffic_weight to deployments ([0ac3ece](https://github.com/togethercomputer/together-typescript/commit/0ac3eceb321127213dd6e744ddf876cfd01cc91a))
* **endpoints:** add ipAllowlist to endpoint create and update ([c4fef6a](https://github.com/togethercomputer/together-typescript/commit/c4fef6a250996fb9fb24c08cfc2f8f3d0605b188))
* **videos:** tell callers when their video will likely be ready ([702c726](https://github.com/togethercomputer/together-typescript/commit/702c726e425b52280e8830e9247ac4bb5b346773))


### Chores

* **billing:** deprecate the ignored organization_id usage filter ([4fd687c](https://github.com/togethercomputer/together-typescript/commit/4fd687c7251a8095a3c01f42d6a550d2debe8f68))
* **evals:** mark evaluation endpoints deprecated with 410 Gone ([f6afe87](https://github.com/togethercomputer/together-typescript/commit/f6afe87499a6183e74c571d1c958889515313996))

## [1.2.0](https://github.com/togethercomputer/together-typescript/compare/v1.1.0...v1.2.0) (2026-11-16)


### Features

* **deployments:** add placement_group and regions to deployment config ([fab262a](https://github.com/togethercomputer/together-typescript/commit/fab262a6162f5195e1ffc0fe6039daeb24497348))
* **deployments:** add servingState to deployment adapter entries ([c145550](https://github.com/togethercomputer/together-typescript/commit/c145550ab06b4bf837b4abf16f723864d4bc7179))
* **models:** add created_at sort and model timestamps ([3ff2a6a](https://github.com/togethercomputer/together-typescript/commit/3ff2a6a42a12cac4dd16a73b55bbcaaf1ab3bfeb))
* **rl:** add num_trainer_replicas for generator-only model resources ([4cab5e0](https://github.com/togethercomputer/together-typescript/commit/4cab5e044efd2518fc7049c5715e74774f6f4c8f))
* **rl:** add rollout time and price estimate ([caa6243](https://github.com/togethercomputer/together-typescript/commit/caa624327b939e8db544e849fa98007d87418c1c))
* **rollout:** bound a step's target raise with maxSurge ([32b9999](https://github.com/togethercomputer/together-typescript/commit/32b99998e3b7cfe70f344066b7e94bb5ca9d740e))
* **rollout:** document maxUnavailable serving allowance ([43ce226](https://github.com/togethercomputer/together-typescript/commit/43ce2262e266444c6ddb8ea6ff4b5e4731801016))
* **supported-models:** expose unitPrices for non-token serverless pricing ([590e825](https://github.com/togethercomputer/together-typescript/commit/590e8254c549c623eb049a178dcefd70bce09d72))


### Bug Fixes

* **clusters:** rename GB200_SXM GPU type to GB200_NVL ([8fedb8e](https://github.com/togethercomputer/together-typescript/commit/8fedb8e78d6f35646a0d7085c3bff20a65ca3ae2))

## [1.1.0](https://github.com/togethercomputer/together-typescript/compare/v1.0.0...v1.1.0) (2026-11-09)


### Features

* **clusters:** add GB200 GPU cluster type ([3df31b6](https://github.com/togethercomputer/together-typescript/commit/3df31b680a3cd083c34ddd69903de3284ce5fe49))
* **models:** add organization model retrieve endpoint to SDK ([82ab34d](https://github.com/togethercomputer/together-typescript/commit/82ab34d25e9366a2fbe5a19692354a9d4feb247a))
* **openapi:** add applied_credit to billing usage line items ([0d8e88b](https://github.com/togethercomputer/together-typescript/commit/0d8e88bc0fb8a772143156d78222e279331011c0))
* **rl:** add methods to extend and manage model resources expiry ([a7356fe](https://github.com/togethercomputer/together-typescript/commit/a7356fe172cc60c0ec518b4acb8f48f7bfc7ffab))
* **rl:** inactive_timeout and extend-expiry in seconds ([9635d70](https://github.com/togethercomputer/together-typescript/commit/9635d70c41359bf33c589a29ad20545ebc617bd4))
* **secrets:** Add parameters for secret expiry ttl ([63be18a](https://github.com/togethercomputer/together-typescript/commit/63be18a8aaa246248b1e0b9b9711e1650dd53da5))


### Bug Fixes

* **clusters:** Update add-on specs ([4b03e75](https://github.com/togethercomputer/together-typescript/commit/4b03e754dce146a267556cdc61d83d5c8a3b7898))


### Chores

* **rl:** Drop the stale expert-module note from lora_trainable_modules ([488006d](https://github.com/togethercomputer/together-typescript/commit/488006d90b67d589034d8323a11cfab9b588abca))

## [1.0.0](https://github.com/togethercomputer/together-typescript/compare/v0.58.0...v1.0.0) (2026-10-22)


### ⚠ BREAKING CHANGES

* **sdk:** Remove all previously deprecated parameters
* **sdk:** Promote `organization` resources to stable. If you previously accessed this via `beta.organization` you will now access directly as `.organization`
* **sdk:** Update `.whoami` version which now supports different auth identities
* **sdk:** Remove decommissioned Together Code Interpreter APIs
* **sdk:** Removed `/v1` from the client baseURL. This will affect users who have used an override of the baseURL on the client.
* **models:** Promoted the prior `beta.models` our of beta. The prior versions SDK methods and CLI commands have been removed.
* **endpoints:** Promoted the prior `beta.endpoints` our of beta. The prior versions SDK methods and CLI commands have been removed.
* **sdk:** Removed the temporary beta clusters import shim.

## Features

* **chat.completions:** Move chat completions to the faster `https://api-inference.together.ai/` host.
* **sdk:** This library now supports a [tree-shaking[(https://github.com/togethercomputer/together-typescript#tree-shaking)

## [0.58.0](https://github.com/togethercomputer/together-typescript/compare/v0.57.0...v0.58.0) (2026-10-07)


### Features

* **clusters:** Promote GPU clusters off beta! ([536582d](https://github.com/togethercomputer/together-typescript/commit/536582db8661ec4d1de56f5c9c60c73582cca481))
* **endpoint:** Add adapter validation status fields ([3bf5001](https://github.com/togethercomputer/together-typescript/commit/3bf5001fb37bb51a8240f1e84dae68acb7f9d337))
* **endpoints:** add supported model adapter mode field ([171c3c6](https://github.com/togethercomputer/together-typescript/commit/171c3c6ad58369ed2913ce0f569a6703128d6933))
* **openapi:** expose deployment adapter id ([684ac3e](https://github.com/togethercomputer/together-typescript/commit/684ac3e1b2334f7e53ab151c5faa11868247ec98))
* **projects:** add public list projects endpoint ([9a7e67b](https://github.com/togethercomputer/together-typescript/commit/9a7e67ba6305c65ed3d7bb5ee45a8705b3fd562e))
* **rl:** expose checkpoint type filter ([6b7f56b](https://github.com/togethercomputer/together-typescript/commit/6b7f56bfea5812d1d04b1b93af2d289b69e21a38))
* **rl:** remove resume_from_hf_checkpoint from training sessions (MOSH-5276) ([8bad6ec](https://github.com/togethercomputer/together-typescript/commit/8bad6ecdb3351afa46d4f33a910e6243aab49ae8))


### Bug Fixes

* **stlc:** re-anchor custom-code tracking to staging main; seal partial builds ([bdfa4e3](https://github.com/togethercomputer/together-typescript/commit/bdfa4e3d8dedf38c94525bfb39539082e30be19d))


### Chores

* Remove generated beta code for clusters and integrate SDK level shim ([57a7f34](https://github.com/togethercomputer/together-typescript/commit/57a7f3423cc385d3cbc2cab7d23e83e685415b0e))


### Documentation

* **endpoints:** Update rolling rollout description ([c981d73](https://github.com/togethercomputer/together-typescript/commit/c981d73bb96e1b0755cb25f55720d06ff176666e))
* **files:** document file upload filename limits ([17c4552](https://github.com/togethercomputer/together-typescript/commit/17c455285425b55816ca9b847db81be01235a712))
* **finetuning:** document fine-tune teardown response ([db858a8](https://github.com/togethercomputer/together-typescript/commit/db858a8a7db29856a3620cea3bb62391b0e4d110))
* **rl:** document model resource quota rejection error code ([2a39b7d](https://github.com/togethercomputer/together-typescript/commit/2a39b7d32c48d2205eeb40831fd5b12c0e895b63))

## [0.57.0](https://github.com/togethercomputer/together-typescript/compare/v0.56.0...v0.57.0) (2026-10-01)


### Features

* **containers:** expose deployment model mounts field ([357599e](https://github.com/togethercomputer/together-typescript/commit/357599e52ec09716b9c55cc3b9f9eb80bf78781b))
* **endpoints:** expose deployment concurrency limit response ([4ccae5a](https://github.com/togethercomputer/together-typescript/commit/4ccae5a43158f8d5a76fbeca5f72ba0cfea56b94))
* **jig:** add deployment revision and rollback APIs ([15b1845](https://github.com/togethercomputer/together-typescript/commit/15b18456ce98c7a47a90e87406f6b8725918a312))
* **jig:** add S3 volume origins ([46f4617](https://github.com/togethercomputer/together-typescript/commit/46f4617939102f3759b5cec6781b231a1efb273f))

## [0.56.0](https://github.com/togethercomputer/together-typescript/compare/v0.55.0...v0.56.0) (2026-09-25)


### Features

* add deployment capacity type ([4a0a274](https://github.com/togethercomputer/together-typescript/commit/4a0a274ee86d3f0c3910697f29b8a47833c28c92))
* add DPPO loss to RL OpenAPI ([058dc85](https://github.com/togethercomputer/together-typescript/commit/058dc8509278a8ae871641ea8ef8ffff0be5e1d1))
* **supported-models:** expose serverless pricing ([1c96d54](https://github.com/togethercomputer/together-typescript/commit/1c96d542aebe74fa865125b4d8e8948b53ae97a7))
* sync rollout preview landing band fields ([6a6a365](https://github.com/togethercomputer/together-typescript/commit/6a6a36590a84ec177258c71457c9e48325c4d1f5))
* sync shared volume cluster pinning ([d2a5b7c](https://github.com/togethercomputer/together-typescript/commit/d2a5b7c5e3aa829391cb1e277f4c7f98027adf05))


### Bug Fixes

* **endpoints:** Drop unsupported `enableLora` parameter from deployment schemas ([7503a96](https://github.com/togethercomputer/together-typescript/commit/7503a966a7e79ef075e8c42da52723d8764d2f19))
* use valid metric in rollout preview examples ([7f91f8a](https://github.com/togethercomputer/together-typescript/commit/7f91f8a382e7c0d08995b1ae3657248ea0124497))


### Documentation

* **openapi:** clarify expert LoRA merge output ([44502b7](https://github.com/togethercomputer/together-typescript/commit/44502b72cdfa80998045a750667d86a2cb5657ce))

## [0.55.0](https://github.com/togethercomputer/together-typescript/compare/v0.54.0...v0.55.0) (2026-09-17)


### Features

* **deployments:** Add inactiveTimeout to deployments ([#644](https://github.com/togethercomputer/together-typescript/issues/644)) ([0d2f428](https://github.com/togethercomputer/together-typescript/commit/0d2f428c6cec4af8e826afd269a3a47771ab7ffb))

## [0.54.0](https://github.com/togethercomputer/together-typescript/compare/v0.53.0...v0.54.0) (2026-09-16)


### Features

* **deployments:** expose autoscaling policies and reset semantics (MLE-7727) ([29079bc](https://github.com/togethercomputer/together-typescript/commit/29079bc22cc5240fe2288e9a8617514ce4694a4f))

## [0.53.0](https://github.com/togethercomputer/together-typescript/compare/v0.52.0...v0.53.0) (2026-09-15)


### Features

* Add Rollouts SDK code for endpoint deployments management ([7d864db](https://github.com/togethercomputer/together-typescript/commit/7d864dbdc9e51d02c7d06a9f4ef98434ba7e1efa))


## [0.52.0](https://github.com/togethercomputer/together-typescript/compare/v0.51.0...v0.52.0) (2026-09-11)


### Features

* **deployments:** add deployment compliance policy for hipaa requirements ([a7dc28d](https://github.com/togethercomputer/together-typescript/commit/a7dc28d28e955847826b45f3465442a7a592d82f))

## [0.51.0](https://github.com/togethercomputer/together-typescript/compare/v0.50.0...v0.51.0) (2026-09-08)


### Features

* **rollouts:** Add new step states enum values ([41f00f5](https://github.com/togethercomputer/together-typescript/commit/41f00f59a1fe2ab08fb79f5c09d6bdf83b1c483f))


### Documentation

* **rollouts:** Update description for landing ceiling ([7a64eb0](https://github.com/togethercomputer/together-typescript/commit/7a64eb0a9c99bb172d70e12e2cc4a53367602e32))
* **rollouts:** Update descriptions for metric gates ([0f68ffd](https://github.com/togethercomputer/together-typescript/commit/0f68ffdb85e33c07d338b7334a95e0f9d34d0f1d))

## [0.50.0](https://github.com/togethercomputer/together-typescript/compare/v0.49.0...v0.50.0) (2026-08-27)


### Features

* **endpoints:** List enum values for endpoint scaling metric values ([fe03ec2](https://github.com/togethercomputer/together-typescript/commit/fe03ec2170d75e8a5ecd675903193f11c93cc395))


## [0.49.0](https://github.com/togethercomputer/together-typescript/compare/v0.48.0...v0.49.0) (2026-08-14)


### Features

* sync rollout partial capacity status ([bd3d67c](https://github.com/togethercomputer/together-typescript/commit/bd3d67c0e0d000625134a876b975ce735180df2c))

## [0.48.0](https://github.com/togethercomputer/together-typescript/compare/v0.47.1...v0.48.0) (2026-08-11)


### Features

* **rollout:** add PreviewRolloutDefaults endpoint ([6e7d24a](https://github.com/togethercomputer/together-typescript/commit/6e7d24ab7ee07aea4dd91479408761b38be1265e))


### Bug Fixes

* **openapi:** add request examples for CreateRollout so generated samples are valid ([005f04e](https://github.com/togethercomputer/together-typescript/commit/005f04ea83aa7628637a7423f654ba754aaddaad))


### Documentation

* sync rollout OpenAPI defaults ([c8825c2](https://github.com/togethercomputer/together-typescript/commit/c8825c25120c84a5bbd0e7b671fd149b4efc882a))

## [0.47.1](https://github.com/togethercomputer/together-typescript/compare/v0.47.0...v0.47.1) (2026-08-10)


### Chores

* Enable trusted publishing for npm ([0cfc3f8](https://github.com/togethercomputer/together-typescript/commit/0cfc3f820662ee2487a34290873e762615f5d929))


### Documentation

* **audio:** correct direct-upload limit to 80 MB in descriptions ([c7c6cc3](https://github.com/togethercomputer/together-typescript/commit/c7c6cc3f10c4c234f2f617597cf124257177b71f))

## [0.47.0](https://github.com/togethercomputer/together-typescript/compare/v0.46.0...v0.47.0) (2026-08-07)


### Features

* **fine-tuning:** sync tokenized dataset download OpenAPI ([69e0336](https://github.com/togethercomputer/together-typescript/commit/69e033657a840a57b622df4b7150e852d4722d16))


### Bug Fixes

* **clusters:** Mark id/os as required properties ([6e38355](https://github.com/togethercomputer/together-typescript/commit/6e383557ff49fd1d4e974764c27e544e72771f93))

## [0.46.0](https://github.com/togethercomputer/together-typescript/compare/v0.45.0...v0.46.0) (2026-08-03)


### Features

* **clusters:** Add canonical NVIDIA version selector ([798ee66](https://github.com/togethercomputer/together-typescript/commit/798ee66a0a466393ee8c68326eb0e7a5c4ba3ab4))
* **endpoints:** Update endpoint active rollout id description ([7608dab](https://github.com/togethercomputer/together-typescript/commit/7608dab1973b62b66c03af07ff5788be0aa7e156))
* **endpoints:** Update rollout create defaults per server changes ([66ef107](https://github.com/togethercomputer/together-typescript/commit/66ef107c7b4c7152fbe811ce97f5b301c4e707a9))
* **models:** Add model profile name to supported models api for each deployment profile ([10ef53e](https://github.com/togethercomputer/together-typescript/commit/10ef53ed8b52ac3a9794aca7754f777290c2f0e8))

## [0.45.0](https://github.com/togethercomputer/together-typescript/compare/v0.44.1...v0.45.0) (2026-07-30)


### Features

* **clusters** add B300 GPU cluster type ([b6f29ad](https://github.com/togethercomputer/together-typescript/commit/b6f29ad2f9e18bcbdafb7bc328395c7dccdbd53b))
* **endpoints** sync reserved endpoint enums ([24c45a3](https://github.com/togethercomputer/together-typescript/commit/24c45a3bd2f736b6739687c6249a37d1838bcc17))
* **clusters** sync passive health check alert ordering ([867c503](https://github.com/togethercomputer/together-typescript/commit/867c503e4683f63258b65c6522d3d9da1b1c739d))
* **endpoints** sync rollout pausing spec ([f80831b](https://github.com/togethercomputer/together-typescript/commit/f80831b2a15fc0f4e5985ac3acc934a4f8ea9e5c))

### Documentation

* **endpoints** document shadow target rollout guard ([28634b4](https://github.com/togethercomputer/together-typescript/commit/28634b469067b4def9716853168cd9e8f1fc9f82))

## [0.44.1](https://github.com/togethercomputer/together-typescript/compare/v0.44.0...v0.44.1) (2026-07-29)


### Bug Fixes

* Remove rollout abort route ([ed81cbe](https://github.com/togethercomputer/together-typescript/commit/ed81cbe6e1d538d54e12795dd7ed5448d3ed2736))
* Update types for deployment summary to acknowledge optionality on hardware property ([3e49b97](https://github.com/togethercomputer/together-typescript/commit/3e49b97dbbfcf940b7df1a06e3c70b17e4fbfa5e))


### Documentation

* sync endpoint events limit ([64da19c](https://github.com/togethercomputer/together-typescript/commit/64da19c1ccbd7560cabcc76b2ef4d75448936890))

## [0.44.0](https://github.com/togethercomputer/together-typescript/compare/v0.43.0...v0.44.0) (2026-07-22)


### Features

* add fine-tunes preview endpoint ([052cc2b](https://github.com/togethercomputer/together-typescript/commit/052cc2b8a82805609a55195a818716ace61d7982))

## [0.43.0](https://github.com/togethercomputer/together-typescript/compare/v0.42.0...v0.43.0) (2026-07-21)


### Features

* add headlamp add-on to gpu cluster ([a9f2ab0](https://github.com/togethercomputer/together-typescript/commit/a9f2ab006b750a313f13289b17c73d34a0b3cbbf))
* add Slurm Web addon to gpu cluster ([a06e94d](https://github.com/togethercomputer/together-typescript/commit/a06e94d8149c1af07896616c3bc6363ca3de805a))


### Documentation

* expose fine-tune artifact ids ([689b0db](https://github.com/togethercomputer/together-typescript/commit/689b0db50ded48db8ae0a1c8657d8565c971e88a))
* expose fine-tune artifact ids ([6d40fa4](https://github.com/togethercomputer/together-typescript/commit/6d40fa4286d5d77cf5b32a2deac8624266072595))

## [0.42.0](https://github.com/togethercomputer/together-typescript/compare/v0.41.2...v0.42.0) (2026-07-16)


### Features

* add /v1/whoami endpoint to OpenAPI spec ([b77b00c](https://github.com/togethercomputer/together-typescript/commit/b77b00c948d2dfaf3a041b8b0e6d3fde98769e92))
* expose GPU cluster reserved counts ([e62075b](https://github.com/togethercomputer/together-typescript/commit/e62075baea6fa9f98f36764fe5b0423ed4c6c666))
* **openapi:** add force stop parameter ([bf20e48](https://github.com/togethercomputer/together-typescript/commit/bf20e487c238b0b6204b62b45fcff93c6ffe8a3c))
* **openapi:** expose remediation linked alerts ([c1c10d0](https://github.com/togethercomputer/together-typescript/commit/c1c10d0769c7250d59737837ff13533307623ce1))
* **openapi:** sync passive health check alerts ([162191f](https://github.com/togethercomputer/together-typescript/commit/162191f300654bbb080f68d8a3580be8a6cbd672))
* **openapi:** sync RL model resources stop API ([042c1f5](https://github.com/togethercomputer/together-typescript/commit/042c1f5eb481d54178d4cfbed5bc9633cc31c46c))
* **openapi:** sync RL Muon optimizer API ([01a090a](https://github.com/togethercomputer/together-typescript/commit/01a090ad9a2fdcad47b22146cd3f2ed09bd45f28))


### Bug Fixes

* **openapi:** remove duplicate supports_full_training key ([5cbd9e9](https://github.com/togethercomputer/together-typescript/commit/5cbd9e9b91ed8b4671fd932bdc03bd4095487385))


### Chores

* Add npm support metadata ([#223](https://github.com/togethercomputer/together-typescript/issues/223)) ([0076c63](https://github.com/togethercomputer/together-typescript/commit/0076c6333a873ba5f0ca8ac44d596d3acd3565d8))
* export finetune model limits type name preoperly ([de2f10e](https://github.com/togethercomputer/together-typescript/commit/de2f10e4d0709a5e196edc2e303edd0d51c2ce35))
* fix yaml ([ee2b319](https://github.com/togethercomputer/together-typescript/commit/ee2b31944db8e7653122120b090f79f7cf50931f))


### Documentation

* **adapters:** align endpoint adapter code samples with the SDK ([6ccddec](https://github.com/togethercomputer/together-typescript/commit/6ccddec09bceaa541f83ea1f3d0fb5edbf3accee))

## [0.41.2](https://github.com/togethercomputer/together-typescript/compare/v0.41.1...v0.41.2) (2026-06-17)


### Chores

* Add staging CI syncing ([#3](https://github.com/togethercomputer/together-typescript/issues/3)) ([aa0f6cd](https://github.com/togethercomputer/together-typescript/commit/aa0f6cd7ad27e1db0b2e9a47abd95b882a9a437d))
* Add stlc promote action ([506f26f](https://github.com/togethercomputer/together-typescript/commit/506f26ff42aa8b782a569bf38ee7d6ffc08fe6ec))
* Add stlc promote action ([a406a99](https://github.com/togethercomputer/together-typescript/commit/a406a99dae3ab8454eb06f9a483c6fff041bb7fa))
* Bring back script changes that were lost by code seals ([ad85198](https://github.com/togethercomputer/together-typescript/commit/ad851981a3f4d2b7060f594dc009297cba7c2ca0))
* fix production repo reference ([3c76ebc](https://github.com/togethercomputer/together-typescript/commit/3c76ebcbbb9788b08ad5e08d4a204441e59aec94))
* fix production repo reference ([7e51b1a](https://github.com/togethercomputer/together-typescript/commit/7e51b1a1f77d9b53898f457980d279a48185936a))
* Improve summary docs for remediations ([e72cc01](https://github.com/togethercomputer/together-typescript/commit/e72cc0118b91e74bb1306968fd35f26f7fe0ba1f))
* integrate production changes to staging repo ([9552ea1](https://github.com/togethercomputer/together-typescript/commit/9552ea155a2c8261ee70172b29b10cef097acfe9))
* rebuild sync code ([2ce12cb](https://github.com/togethercomputer/together-typescript/commit/2ce12cba1140b2ca9a2af0690fca6a5632bcc7f3))
* simplify release-please script ([1214db5](https://github.com/togethercomputer/together-typescript/commit/1214db509ce3305ee4f029749b546a0c22830cad))
* stlc integrate ([76d23e0](https://github.com/togethercomputer/together-typescript/commit/76d23e00bc150e867da20e3cc449eb45a7d42807))
* sync custom code ([3003122](https://github.com/togethercomputer/together-typescript/commit/300312268e9cfea123d01bc8ae8befd57a2c76a8))
* sync SDKs via stlc ([ae1bab7](https://github.com/togethercomputer/together-typescript/commit/ae1bab724708692cb2cd86ed960b5a6469f36d20))
* update scripts to use github app ([ca3c884](https://github.com/togethercomputer/together-typescript/commit/ca3c884604374be2b505afa5837a3c70ea67328b))

## 0.41.1 (2026-05-22)

Full Changelog: [v0.41.0...v0.41.1](https://github.com/togethercomputer/together-typescript/compare/v0.41.0...v0.41.1)

### Documentation

* **api:** update file parameter docs in audio transcriptions/translations ([89955d1](https://github.com/togethercomputer/together-typescript/commit/89955d175b16b4c0291f5ba6631f1db979171c68))

## 0.41.0 (2026-05-20)

Full Changelog: [v0.40.0...v0.41.0](https://github.com/togethercomputer/together-typescript/compare/v0.40.0...v0.41.0)

### Features

* **api:** add disable_position_bias_correction, remove num_samples from evals ([9b84610](https://github.com/togethercomputer/together-typescript/commit/9b846104ae9cb157c424b0cca7cf490e38bf4a5d))
* **api:** add h200-140gb GPU type option to jig resource ([84855a3](https://github.com/togethercomputer/together-typescript/commit/84855a355af582d28477a3771b96d966e2ac427d))
* **api:** add instance_name field to Remediation model ([dcbecdf](https://github.com/togethercomputer/together-typescript/commit/dcbecdf7dee2080d9df6b1bc5dfba1635835b69e))
* **api:** Add node remediation APIs to clusters sdks ([a70223c](https://github.com/togethercomputer/together-typescript/commit/a70223c5f31720ab6aef7a9e0d0c9ef2229ebedb))
* **api:** add params to list methods, update clusters/storage types ([e2d6e64](https://github.com/togethercomputer/together-typescript/commit/e2d6e640ed1c5201e4f1b679dae8da9d1ec99619))
* **api:** add storage file/multipart operations, logs method, rename response types ([09b71bc](https://github.com/togethercomputer/together-typescript/commit/09b71bc93c96f1e83d525c4f5bf222169af62044))
* **api:** add trigger param, update mode to array in remediations list ([5975b85](https://github.com/togethercomputer/together-typescript/commit/5975b8530ab0719fcf896c491d8c1f3efc883a82))
* **api:** Integrate fine_tuning.list_metrics from stainless ([08c66e8](https://github.com/togethercomputer/together-typescript/commit/08c66e8043be75831ffa0dbbffd1c174563204f6))
* **api:** manual updates ([d1782a2](https://github.com/togethercomputer/together-typescript/commit/d1782a2791b23ca07f1b1e5db8ae5de4f8c8f294))
* **api:** manual updates ([0090346](https://github.com/togethercomputer/together-typescript/commit/009034659e0e986fb5355df4f67336efd586b3d7))
* **api:** remove node_name field from ClusterNode ([43a6806](https://github.com/togethercomputer/together-typescript/commit/43a6806fc6eb76c952bcc3b225e0c54f33674f54))


### Bug Fixes

* **api:** remove trigger parameter from remediations list method ([72b7cb8](https://github.com/togethercomputer/together-typescript/commit/72b7cb899ef411e8ec19e2a8d38852b057184f4d))
* **types:** change status to enum in cluster storage ([cf4f87b](https://github.com/togethercomputer/together-typescript/commit/cf4f87b4bdef72daf7228159cccefccbf3bfe4e8))
* **typescript:** upgrade tsc-multi so that it works with Node 26 ([06d9a67](https://github.com/togethercomputer/together-typescript/commit/06d9a67b24273d69622381d7ea9b11660a4c350d))
* **types:** make duration_days and size_tib optional in clusters ([733450c](https://github.com/togethercomputer/together-typescript/commit/733450c79034609b749ce7a8a9255dc63dd031c1))
* **types:** remove error field, make requestId required in queue QueueSubmitResponse ([88adf97](https://github.com/togethercomputer/together-typescript/commit/88adf97945ffb851fb7248c586dc40e46f9c7ff1))
* **types:** restrict endpoint to specific values in batches create ([c65be59](https://github.com/togethercomputer/together-typescript/commit/c65be590b14e2da807110160e6d87f07b7c5ff55))


### Chores

* temp deletion ([a89bc6a](https://github.com/togethercomputer/together-typescript/commit/a89bc6a4ad3973bdd5c69f72d9b2c0e54fcb9c0d))
* temp undeletion ([ad924d9](https://github.com/togethercomputer/together-typescript/commit/ad924d976a9d1e79119db8aef2ae7667033e6ea6))
* **tests:** remove redundant File import ([fac1032](https://github.com/togethercomputer/together-typescript/commit/fac1032d9ae4720162e16df09dbed9865b8b4494))


### Documentation

* **api:** add field documentation to clusters and storage ([4623a4b](https://github.com/togethercomputer/together-typescript/commit/4623a4be3ce06321b63c3240623ffe7d0f184373))
* **api:** clarify max_seq_length parameter documentation in fine-tuning ([adc6bbf](https://github.com/togethercomputer/together-typescript/commit/adc6bbf87b396fe14898c92ae4ddad941b78ad37))
* **api:** clarify suffix parameter max length in fine-tuning ([1dd29f9](https://github.com/togethercomputer/together-typescript/commit/1dd29f9f54e659b3f39b9f8b0e20f53eb6623216))
* **api:** improve docstring clarity and grammar across resources ([3fff4b6](https://github.com/togethercomputer/together-typescript/commit/3fff4b65ebf0a6e409a1325f4b0c39ccb453526a))
* **api:** update gradient_accumulation_steps description in fine-tuning ([5dfdd3f](https://github.com/togethercomputer/together-typescript/commit/5dfdd3fec16bbdeabbcf774d1e2866a7f7fd7fd1))

## 0.40.0 (2026-05-11)

Full Changelog: [v0.39.0...v0.40.0](https://github.com/togethercomputer/together-typescript/compare/v0.39.0...v0.40.0)

### Features

* add the pronunciation dict ([4f60c77](https://github.com/togethercomputer/together-typescript/commit/4f60c77da4808fbf857f1a22e187547278b7c4c1))
* **api:** accept string URLs for audio_inputs and source_video in videos ([9313762](https://github.com/togethercomputer/together-typescript/commit/93137622f3c3fe9158c5692a69a7a191aee27d45))
* **api:** add cached_input field to model pricing ([497b932](https://github.com/togethercomputer/together-typescript/commit/497b932026e6c65f4a264fc4e5e1dfd831032579))
* **api:** add cuda/nvidia driver fields, auto-scaling, OIDC, scheduled capacity to clusters ([881242f](https://github.com/togethercomputer/together-typescript/commit/881242f30f5436353c4c977d4a205df35aedb9d1))
* **api:** add h100-40gb-mig and b200-192gb gpu_type options to jig resource ([dcadaf2](https://github.com/togethercomputer/together-typescript/commit/dcadaf20bdcd7a2d238a16e4ba7c807536e3dfab))
* **api:** add max_seq_length parameter to fine-tuning ([2dd78f9](https://github.com/togethercomputer/together-typescript/commit/2dd78f9636d4a43d15a5fd1b180194d20684cca0))
* **api:** add max_tokens and temperature params to evals judge model config ([5471896](https://github.com/togethercomputer/together-typescript/commit/547189693e886c994dd529a6880d0240ee5182a4))
* **api:** add num_workers parameter to evals model/judge requests ([c61a7c1](https://github.com/togethercomputer/together-typescript/commit/c61a7c1cc7eafa0913d853e993992961cc38ebaf))
* **api:** remove task field from audio transcriptions/translations responses ([8125896](https://github.com/togethercomputer/together-typescript/commit/8125896244391f0867318d8286b8c8a11314f0d1))
* **api:** Update server url to .ai ([b642c6c](https://github.com/togethercomputer/together-typescript/commit/b642c6c217159ab59ae81f6d460c7453a6ce46cb))
* ENG-87042: clarify TTS language parameter supports lowercase locales ([914349f](https://github.com/togethercomputer/together-typescript/commit/914349fb5fdba41707c46179446d7724db6968a2))
* ENG-87042: document language on TTS WebSocket and simplify locale note ([bb4b3f4](https://github.com/togethercomputer/together-typescript/commit/bb4b3f47696f7e910784f149079c429be7d42868))
* MOSH-2181: Add default note on max-seq-length ([9fce848](https://github.com/togethercomputer/together-typescript/commit/9fce8486314721a39d7638293a66cd6b111203d6))
* support setting headers via env ([e649d67](https://github.com/togethercomputer/together-typescript/commit/e649d676ab2f001df69e39fbe6c284cf667ada82))


### Bug Fixes

* **client:** update videos base URL to api.together.ai ([fcf6e84](https://github.com/togethercomputer/together-typescript/commit/fcf6e84eb1e0bc4c98ca9ee5a849e8fd3a258ac6))
* **types:** remove enum values from FilePurpose ([0f538e0](https://github.com/togethercomputer/together-typescript/commit/0f538e02a6ce8baf18d4be7986b5fb17f41cf6db))
* **types:** rename cuda_driver_version to cuda_version in clusters ([e83d0c4](https://github.com/togethercomputer/together-typescript/commit/e83d0c40631b352675cc6bc1149e86cfd9dbbcdd))
* **types:** update driver_versions structure, require supported_instance_types in cluster regions ([d1caf1c](https://github.com/togethercomputer/together-typescript/commit/d1caf1cb6f030a67980ec7c5569fcf521745f191))


### Chores

* **format:** run eslint and prettier separately ([0fcf0fe](https://github.com/togethercomputer/together-typescript/commit/0fcf0fefe070f4c010368471e2eb958944b838ec))
* **formatter:** run prettier and eslint separately ([fabef51](https://github.com/togethercomputer/together-typescript/commit/fabef517511102f1bf6364a8e725b8557f28b9f0))
* **internal:** codegen related update ([6271f5e](https://github.com/togethercomputer/together-typescript/commit/6271f5e7e2fe423942db3801c222ec57d8a57072))
* **internal:** codegen related update ([f9b079e](https://github.com/togethercomputer/together-typescript/commit/f9b079e57f54ed0f4e0d4671d298efef8543874d))
* **internal:** codegen related update ([4ba1386](https://github.com/togethercomputer/together-typescript/commit/4ba1386fb9a20d7cd2a33c07c5e2fbb42e80d9fe))
* **internal:** more robust bootstrap script ([5c001e2](https://github.com/togethercomputer/together-typescript/commit/5c001e23c5b364f21daf5d31e0111e9e15f40885))
* redact api-key headers in debug logs ([dff31c6](https://github.com/togethercomputer/together-typescript/commit/dff31c65a928e570b88cfb0dde643ff88a4613b4))
* **tests:** bump steady to v0.22.1 ([3d2bf61](https://github.com/togethercomputer/together-typescript/commit/3d2bf615258e63639612b29b0c544dc8c7c88b10))


### Documentation

* **api:** document voice mixing support for speech voice parameter ([12e01c6](https://github.com/togethercomputer/together-typescript/commit/12e01c6cea18264e1df01e72d47a68e485b929f0))
* **api:** expand billing_type documentation in cluster creation ([f74418e](https://github.com/togethercomputer/together-typescript/commit/f74418e05cab6a9540d2482ffbecdec9fe0272c4))
* **api:** update prompt parameter description in audio transcriptions/translations ([00c887c](https://github.com/togethercomputer/together-typescript/commit/00c887ce32a1e7da52cccc714b9d53bed3695e82))
* **api:** update response_encoding and sample_rate descriptions in speech ([44d908d](https://github.com/togethercomputer/together-typescript/commit/44d908dbd32b5a5bc2d51aa1de3043811dce2df6))
* **api:** update supported file formats in audio transcriptions/translations ([824c080](https://github.com/togethercomputer/together-typescript/commit/824c0808784f6aa143c39621f0f017bf046edb0f))
* improve examples ([bdf968a](https://github.com/togethercomputer/together-typescript/commit/bdf968a7f48622f0865040dd8f9b81d029ce8e3e))

## 0.39.0 (2026-04-03)

Full Changelog: [v0.38.0...v0.39.0](https://github.com/togethercomputer/together-typescript/compare/v0.38.0...v0.39.0)

### Features

* Add support for video model media params ([b0ebf44](https://github.com/togethercomputer/together-typescript/commit/b0ebf44fe4ffe879f80abfdb803a32ec64eaff23))
* **api:** add bit_rate parameter to speech create method ([e4203ae](https://github.com/togethercomputer/together-typescript/commit/e4203ae8bbef1b23c8b1a8f39247d0440178ea82))
* **api:** add packing parameter to fine-tuning create method ([94e6c1c](https://github.com/togethercomputer/together-typescript/commit/94e6c1c52ce4b5c760e335bff70889b6d7962cb9))
* **api:** add random_seed parameter and response field to fine-tuning ([2f40023](https://github.com/togethercomputer/together-typescript/commit/2f400236ab41038581829638ac1315e929cd623e))
* **api:** manual updates ([f0ff289](https://github.com/togethercomputer/together-typescript/commit/f0ff2890876606fc780cd83791acda95f18201aa))
* **rl:** update openapi spec to reflect new changes ([b372b11](https://github.com/togethercomputer/together-typescript/commit/b372b117e7a678a22a6ccc03239082f611ba8594))


### Bug Fixes

* **types:** remove a100-80gb from gpu_type enum in jig update/deploy params ([1097c64](https://github.com/togethercomputer/together-typescript/commit/1097c64ce4dff6dc312b9835ff7bb5f536421a50))


### Chores

* **ci:** skip lint on metadata-only changes ([9e031ae](https://github.com/togethercomputer/together-typescript/commit/9e031ae4bc2815ac9a5402ea7da65b796d74f520))
* **internal:** regenerate SDK with no functional changes ([4d58317](https://github.com/togethercomputer/together-typescript/commit/4d583178541972c70e128c4f51b610cd980776d1))
* **internal:** update gitignore ([fdb619f](https://github.com/togethercomputer/together-typescript/commit/fdb619f755a5b5fb1ce08f52801aa2d38f1a071b))
* **internal:** update multipart form array serialization ([1a26197](https://github.com/togethercomputer/together-typescript/commit/1a261970883fa38c7a3d8fabe46a884d5b8e3a30))
* **tests:** bump steady to v0.19.4 ([2ce12b0](https://github.com/togethercomputer/together-typescript/commit/2ce12b038eb235e6fc8278db6d2479c4ad50933a))
* **tests:** bump steady to v0.19.5 ([cec082d](https://github.com/togethercomputer/together-typescript/commit/cec082ded645b8de080b313f0689e33a0a923d6e))
* **tests:** bump steady to v0.19.6 ([48b6d4f](https://github.com/togethercomputer/together-typescript/commit/48b6d4f68f5edbaef932bc3b549640ee135cfe9f))
* **tests:** bump steady to v0.19.7 ([0baddc9](https://github.com/togethercomputer/together-typescript/commit/0baddc97c42842e0570f698cc6cec051d5b74ea3))
* **tests:** bump steady to v0.20.1 ([467edb6](https://github.com/togethercomputer/together-typescript/commit/467edb6cb8f12d83f6ab129b4764edb5468f3581))
* **tests:** bump steady to v0.20.2 ([780f6b3](https://github.com/togethercomputer/together-typescript/commit/780f6b3846c988419ad2d8c93252782af2c52e87))


### Refactors

* **tests:** switch from prism to steady ([d9c83f4](https://github.com/togethercomputer/together-typescript/commit/d9c83f4a2dd35b32af8727ad10778547cdf7caa8))

## 0.38.0 (2026-03-18)

Full Changelog: [v0.37.0...v0.38.0](https://github.com/togethercomputer/together-typescript/compare/v0.37.0...v0.38.0)

### Features

* Add FT models supported and limits ([eb83352](https://github.com/togethercomputer/together-typescript/commit/eb83352895441dd6c7b14815bc56fa703bb21cb5))
* Add typing for completion responses related to logprobs ([7be3686](https://github.com/togethercomputer/together-typescript/commit/7be368608be937b1d212c285b4cfd7e3650c4213))
* Add wandb_entity argument to OpenAPI definition ([71e55a9](https://github.com/togethercomputer/together-typescript/commit/71e55a9852f68f467f210f858ef509888db9abed))
* Another try ([d59291f](https://github.com/togethercomputer/together-typescript/commit/d59291f9f6a185443214c1da6c333400b5c9a997))
* **api:** manual updates ([9fe1286](https://github.com/togethercomputer/together-typescript/commit/9fe1286feb663510d56245890237e0b618836be4))
* **api:** manual updates ([eb817bf](https://github.com/togethercomputer/together-typescript/commit/eb817bfbe1034925f5cf6f590fd6b9bc4f5fce51))
* **api:** manual updates ([206ba6d](https://github.com/togethercomputer/together-typescript/commit/206ba6dcc63ec4f638e99b71a65b34d4b4ba7b3c))
* Change TrainingType default to null ([cb4bdcb](https://github.com/togethercomputer/together-typescript/commit/cb4bdcb2cf4ed3d22d3b0e50135af1b8c80d6218))
* update deployments schemas to include volume versions ([1d3a34e](https://github.com/togethercomputer/together-typescript/commit/1d3a34efef57808b89b16ab39791f53380163385))
* Update descriptions for endpoints ([e7a8aaf](https://github.com/togethercomputer/together-typescript/commit/e7a8aafed811633b2a1c2c19df41fb43fd48ae89))
* Update llama 3.1 8b w/ qwen 3.5 9b ([5bd7444](https://github.com/togethercomputer/together-typescript/commit/5bd744484f4c626865c71e7046078077b2ea5c8f))
* Update training type for price estimation too ([52c3b77](https://github.com/togethercomputer/together-typescript/commit/52c3b77ff92751cbd788820ec20b195f040d9d16))


### Bug Fixes

* **client:** avoid removing abort listener too early ([1376258](https://github.com/togethercomputer/together-typescript/commit/137625849136205dc82f3b2493c96709365933ba))
* **client:** preserve URL params already embedded in path ([940974d](https://github.com/togethercomputer/together-typescript/commit/940974d0043587773a3e294c7744ace2008201d9))
* **docs/contributing:** correct pnpm link command ([eab2b6e](https://github.com/togethercomputer/together-typescript/commit/eab2b6e70c14fd53c4913fdaa0d2c51cc42a3e3b))
* fix request delays for retrying to be more respectful of high requested delays ([11669ff](https://github.com/togethercomputer/together-typescript/commit/11669ff27aa05901764cfb300dc33927da4002c7))
* fixed autoscaling configs in deployments api ([4dac51b](https://github.com/togethercomputer/together-typescript/commit/4dac51ba4914f36a26c93f418ffdfa8e12cbf678))
* **internal:** skip tests that depend on mock server ([be7e0e7](https://github.com/togethercomputer/together-typescript/commit/be7e0e717e129fcdca13570d5967d61d8107240f))
* **types:** change model to string in chat completions ([91a8c77](https://github.com/togethercomputer/together-typescript/commit/91a8c775d68930dd539bcce1b059274ae8f91863))


### Chores

* **ci:** skip uploading artifacts on stainless-internal branches ([603c86c](https://github.com/togethercomputer/together-typescript/commit/603c86c65a947e54c0998d5c10c1d4f6489f7f96))
* configure new SDK language ([b6f30b6](https://github.com/togethercomputer/together-typescript/commit/b6f30b6587c51483d7aace93a19350d4acb22061))
* Fix broken lint ([#213](https://github.com/togethercomputer/together-typescript/issues/213)) ([2463a75](https://github.com/togethercomputer/together-typescript/commit/2463a75429bc924bec67a7cf6eb0ef6a8b5fa87b))
* Fix various docstrings ([af4c47f](https://github.com/togethercomputer/together-typescript/commit/af4c47fab26f6ad7599866d2facd2075dfb7f7d7))
* **internal/client:** fix form-urlencoded requests ([d73f69f](https://github.com/togethercomputer/together-typescript/commit/d73f69fb0a280ad9d2c1f15da25d3695ff9c55c7))
* **internal:** avoid type checking errors with ts-reset ([70ad44b](https://github.com/togethercomputer/together-typescript/commit/70ad44b46220b19de3a0def616593e2382bda8dd))
* **internal:** move stringifyQuery implementation to internal function ([54dc83f](https://github.com/togethercomputer/together-typescript/commit/54dc83f02b0df002689776dd098bffbb06299934))
* **internal:** tweak CI branches ([e8d66c5](https://github.com/togethercomputer/together-typescript/commit/e8d66c54b571a1ca83473b00368c25e9d45a537e))
* **internal:** update dependencies to address dependabot vulnerabilities ([e442dfd](https://github.com/togethercomputer/together-typescript/commit/e442dfd169a1809ea915f60d38ec80b2e22e86b9))
* Remove broken field LineCount from FileResponse ([a0c187e](https://github.com/togethercomputer/together-typescript/commit/a0c187e9ae89232655f4e29e82ed08778fa70294))
* Revert adding mcp code. Code additions were unexpected. ([bb39360](https://github.com/togethercomputer/together-typescript/commit/bb39360b1f1815afa03cd59aec365c76f6fa6bf0))
* **test:** do not count install time for mock server timeout ([4f232bf](https://github.com/togethercomputer/together-typescript/commit/4f232bf81907963b78e8bd94b19dbcfa25929954))
* Update descriptions for jig queue methods and properties ([7fdfcca](https://github.com/togethercomputer/together-typescript/commit/7fdfcca72618b3ea51d38ac01f91e6a08ad0863e))
* update mock server docs ([ac14bf7](https://github.com/togethercomputer/together-typescript/commit/ac14bf741e8980c297b657f886d8ea0a88c15dcc))
* update placeholder string ([e481cda](https://github.com/togethercomputer/together-typescript/commit/e481cda9fffbd1ed5ec89a8f9e61258fefef2ac5))

## 0.37.0 (2026-02-04)

Full Changelog: [v0.36.1...v0.37.0](https://github.com/togethercomputer/together-typescript/compare/v0.36.1...v0.37.0)

### Features

* Add chat completion support for reasoning.enabled ([d4f4bd4](https://github.com/togethercomputer/together-typescript/commit/d4f4bd4f158f46f3bcf9af79d9c2d2026595d310))
* **api:** Add API for listing deployments ([67ea446](https://github.com/togethercomputer/together-typescript/commit/67ea4463bfeadabde510059c556b7ea777c53c70))
* **api:** Add beta sdks for jig features ([e402a3b](https://github.com/togethercomputer/together-typescript/commit/e402a3bb439073eb9fcde474b8690ad037696770))
* **api:** Move jobs apis to nest under model uploads per their use case ([412673c](https://github.com/togethercomputer/together-typescript/commit/412673c4036744a5936c40daa2146182f7e2ce09))
* **api:** Move queue out of jig namespace ([c95c7e1](https://github.com/togethercomputer/together-typescript/commit/c95c7e1ff57106fd9ebb269865fd62cca0bd7fa6))
* **api:** Update Jig types and add retrieve_logs api to jig ([c7d03d5](https://github.com/togethercomputer/together-typescript/commit/c7d03d5462b5d8b9cffb578f647b18ddcaf02525))
* ENG-82904 - chore: update ReplicaEvent schema ([b12bb38](https://github.com/togethercomputer/together-typescript/commit/b12bb3833451b23c56e21500fd262286420b5aa6))
* internal: Add code samples to deployments features ([cf33c3c](https://github.com/togethercomputer/together-typescript/commit/cf33c3c8d1a1a4eb3370bb4fbee87e8784d7d9fc))
* internal: Update to new cluster api routing ([f0ee67d](https://github.com/togethercomputer/together-typescript/commit/f0ee67d9b151d647d0f8c4a0a5f4a4bd074902fe))
* move byoc features under /deployments route ([c528ef0](https://github.com/togethercomputer/together-typescript/commit/c528ef0de75a47f291df7eaf05107792453dc5c0))


### Bug Fixes

* **client:** avoid memory leak with abort signals ([b59ae98](https://github.com/togethercomputer/together-typescript/commit/b59ae98871ae8b12e542f453980a1ff053cad924))


### Chores

* **api:** Improve type names for jig volumes and logs ([8bbdbe1](https://github.com/togethercomputer/together-typescript/commit/8bbdbe14410b8d6bbd1d346480352e672293c799))
* **api:** move hardware listing feature under endpoints resource. ([6b67d13](https://github.com/togethercomputer/together-typescript/commit/6b67d13c1fa85921ccd2ba425be0b25d2916361b))
* **api:** Move Queue SDK methods into Jig namespace ([3032bf5](https://github.com/togethercomputer/together-typescript/commit/3032bf565a2102b3579e469f5345853da1b04dea))
* **api:** Rename jig queue apis ([aa7d049](https://github.com/togethercomputer/together-typescript/commit/aa7d049e8986828f8347e71c2071548eade965e3))
* **ci:** upgrade `actions/github-script` ([5b00d49](https://github.com/togethercomputer/together-typescript/commit/5b00d49efca2af35bd853e81edd6d78c147f4228))
* cleanup ([4e09417](https://github.com/togethercomputer/together-typescript/commit/4e09417a586eb1891a18672167e77068fd6d96d5))
* **client:** do not parse responses with empty content-length ([4a36f58](https://github.com/togethercomputer/together-typescript/commit/4a36f5830103ebdfe90e4aff14a54bb2d5843176))
* **client:** restructure abort controller binding ([59bbe0a](https://github.com/togethercomputer/together-typescript/commit/59bbe0ab3604323b91d6e4a1996ce27b75211083))


### Documentation

* **axle-queue:** added axle-queue endpoints ([42c307c](https://github.com/togethercomputer/together-typescript/commit/42c307cc513eea8e93820a2c60d7cce856162673))

## 0.36.1 (2026-01-21)

Full Changelog: [v0.36.0...v0.36.1](https://github.com/togethercomputer/together-typescript/compare/v0.36.0...v0.36.1)

### Chores

* Add code samples and descriptions to instant cluster apis ([59d91d1](https://github.com/togethercomputer/together-typescript/commit/59d91d14b3e9fc7e7f0d47965a8663c70542652a))
* **internal:** update `actions/checkout` version ([e025354](https://github.com/togethercomputer/together-typescript/commit/e025354b9fc3767cdde8c4f5c110c5084017fea3))
* **internal:** upgrade babel, qs, js-yaml ([0942043](https://github.com/togethercomputer/together-typescript/commit/0942043bf28e52143998e1f7473d2d3b7759618c))
* Mark disable_prompt_cache as deprecated for endpoint creation ([9bbee16](https://github.com/togethercomputer/together-typescript/commit/9bbee1649679f4a00cf614a4e25417bb39154bf7))
* Update cluster apis to reflect their new response shape ([b6049ec](https://github.com/togethercomputer/together-typescript/commit/b6049ec78e0e15a8e51354470a35a5c790f78934))

## 0.36.0 (2026-01-09)

Full Changelog: [v0.35.1...v0.36.0](https://github.com/togethercomputer/together-typescript/compare/v0.35.1...v0.36.0)

### Features

* Add started_at timestamp to fix time estimation ([acd4d18](https://github.com/togethercomputer/together-typescript/commit/acd4d18cd15b9967543ba4b88f0a80fdc279d3a4))


### Chores

* **api:** Remove APIs that were accidentally added in the wrong namespace ([4f06842](https://github.com/togethercomputer/together-typescript/commit/4f068422db3df198a530dba1423a99cbd83a2ab8))

## 0.35.1 (2026-01-06)

Full Changelog: [v0.35.0...v0.35.1](https://github.com/togethercomputer/together-typescript/compare/v0.35.0...v0.35.1)

### Chores

* Add Instant Clusters to OpenAPI spec ([2b597be](https://github.com/togethercomputer/together-typescript/commit/2b597be4cc4fd46d62286e415e892687a8f52917))

## 0.35.0 (2026-01-06)

Full Changelog: [v0.34.0...v0.35.0](https://github.com/togethercomputer/together-typescript/compare/v0.34.0...v0.35.0)

### Features

* Add compliance and chat_template_kwargs to chat completions spec ([137e09b](https://github.com/togethercomputer/together-typescript/commit/137e09b3f4d4bbf459d6c1e5ebbbcee0df60da51))
* Support VLM finetuning ([4a0271f](https://github.com/togethercomputer/together-typescript/commit/4a0271f78cecc05e137c6977238917fdf2bae381))
* VLM Support update ([f595d10](https://github.com/togethercomputer/together-typescript/commit/f595d105a9bade8b4ff62d3bd18e008e739d910e))


### Chores

* break long lines in snippets into multiline ([6b244ee](https://github.com/togethercomputer/together-typescript/commit/6b244eecf98a507718759113d7d1372463a4230f))
* **internal:** codegen related update ([ebd27f6](https://github.com/togethercomputer/together-typescript/commit/ebd27f699339a11370d08b33efc0ae8db1641b80))


### Documentation

* add more examples ([99b172f](https://github.com/togethercomputer/together-typescript/commit/99b172f6c74ed1fd50342b22da4494e200a4a5fc))

## 0.34.0 (2025-12-16)

Full Changelog: [v0.33.0...v0.34.0](https://github.com/togethercomputer/together-typescript/compare/v0.33.0...v0.34.0)

### Features

* **api:** Add fine_tuning.estimate_price api ([5bc345a](https://github.com/togethercomputer/together-typescript/commit/5bc345adce35d357415fc7df4d98891c992ece7a))
* **api:** api update ([45fab63](https://github.com/togethercomputer/together-typescript/commit/45fab633cea650b044caedc9ccb038db789b233c))
* **api:** api update ([ed3cd71](https://github.com/togethercomputer/together-typescript/commit/ed3cd7178317fcca2bee85925e091015dc5c0bd9))
* **api:** api update ([fa70d77](https://github.com/togethercomputer/together-typescript/commit/fa70d7798bba67820b9a9a1b5623ea9fd14ffca0))
* **files:** add support for string alternative to file upload type ([94f6844](https://github.com/togethercomputer/together-typescript/commit/94f6844d669e2ecc438737b7f53b1cdedbc634b6))


### Bug Fixes

* **mcp:** correct code tool API endpoint ([d56a0f6](https://github.com/togethercomputer/together-typescript/commit/d56a0f64679a585ecfa69e4b7e0a4a56fda4a48d))
* **mcp:** return correct lines on typescript errors ([be827cf](https://github.com/togethercomputer/together-typescript/commit/be827cf5523958f65849c87fcf9b6631f697b1aa))


### Chores

* internal - format ([df4bf75](https://github.com/togethercomputer/together-typescript/commit/df4bf75596ddddaef7e24e8fdc0867a5cf06fb6d))
* **internal:** codegen related update ([1862dd3](https://github.com/togethercomputer/together-typescript/commit/1862dd356c5c6803bdbd9bf5bf5c031f949021b0))
* **internal:** codegen related update ([b04ce10](https://github.com/togethercomputer/together-typescript/commit/b04ce101c30274e1fac82d521d9508081e1d9ed8))

## 0.33.0 (2025-12-04)

Full Changelog: [v0.32.0...v0.33.0](https://github.com/togethercomputer/together-typescript/compare/v0.32.0...v0.33.0)

### Features

* **api:** api update ([b829a25](https://github.com/togethercomputer/together-typescript/commit/b829a25896d144a8e4c2fdb9a094d7287e5336f3))

## 0.32.0 (2025-12-02)

Full Changelog: [v0.31.2...v0.32.0](https://github.com/togethercomputer/together-typescript/compare/v0.31.2...v0.32.0)

### Features

* **api:** api update ([11770a0](https://github.com/togethercomputer/together-typescript/commit/11770a025e7463bc859d51221e6401772e2e49f8))
* **api:** api update ([037bc6e](https://github.com/togethercomputer/together-typescript/commit/037bc6e53f4b9bf05f79c289f1f1c9b174914dd1))


### Chores

* **internal:** upgrade eslint ([712f80d](https://github.com/togethercomputer/together-typescript/commit/712f80da2e1926c62f6f70e1a78fea5eac9e7ac4))

## 0.31.2 (2025-12-01)

Full Changelog: [v0.31.1...v0.31.2](https://github.com/togethercomputer/together-typescript/compare/v0.31.1...v0.31.2)

### Bug Fixes

* allow build to function in browser environments ([89cf3bf](https://github.com/togethercomputer/together-typescript/commit/89cf3bfc5e6b97cb31d941f8a60e338dd79cc4ab))


### Chores

* fix internal bad type reference ([1c646b3](https://github.com/togethercomputer/together-typescript/commit/1c646b3b58be268d3554baf6054c0dea8efac481))
* fix tests ([4fcedb5](https://github.com/togethercomputer/together-typescript/commit/4fcedb5d5a5b81847245e065618a195cd7d93be4))

## 0.31.1 (2025-12-01)

Full Changelog: [v0.31.0...v0.31.1](https://github.com/togethercomputer/together-typescript/compare/v0.31.0...v0.31.1)

### Bug Fixes

* move optional dependency out of core dependency ([9c74017](https://github.com/togethercomputer/together-typescript/commit/9c7401705a9e5609bed9b1b0d1d5d7891fc47ce1))

## 0.31.0 (2025-12-01)

Full Changelog: [v0.30.0...v0.31.0](https://github.com/togethercomputer/together-typescript/compare/v0.30.0...v0.31.0)

### ⚠ BREAKING CHANGES

* **api:** Change call signature for `audio.create` to `audio.speech.create` to match spec with python library and add space for future APIs
* **api:** Update method signature for reranking to `rerank.create()`
* **api:** Change Fine Tuning method name from `download()` to `content()` to align with other namespaces
* **api:** For the TS SDK the `images.create` is now `images.generate`
* **api:** Access to the api for listing checkpoints has changed its name to `list_checkpoints`
* **api:** Access to fine tuning APIs namespace has changed from `fine_tune` to `fine_tuning`

### Features

* **api:** Add audio.voices.list sdk ([890595e](https://github.com/togethercomputer/together-typescript/commit/890595e53cdfd3e28a60cde87426f48ddb81a261))
* **api:** Add batches.cancel API ([b1133f8](https://github.com/togethercomputer/together-typescript/commit/b1133f805588621237922f13cfd2b9e0a4401a0e))
* **api:** Add endpoints.list_avzones ([606fea8](https://github.com/togethercomputer/together-typescript/commit/606fea8873f5d511b619cfce63c3762ffc61db89))
* **api:** Add fine_tune.delete API ([79d0c84](https://github.com/togethercomputer/together-typescript/commit/79d0c84157bddcfe54de5d0ce1c12866b4c1243d))
* **api:** api update ([fed5c48](https://github.com/togethercomputer/together-typescript/commit/fed5c48d8966d5a27a14c9864425787835adedd9))
* **api:** api update ([1022fa6](https://github.com/togethercomputer/together-typescript/commit/1022fa67aa9b090292cecf1876eed0091e7497e5))
* **api:** api update ([da3e212](https://github.com/togethercomputer/together-typescript/commit/da3e212281b055ef30d492e350664e6fe61f0153))
* **api:** api update ([4be10bc](https://github.com/togethercomputer/together-typescript/commit/4be10bcc5ba0f6af6b42eda9edbb8d6bb921fb02))
* **api:** api update ([e594a76](https://github.com/togethercomputer/together-typescript/commit/e594a76294cf6c591b49f84f8769c045423b9d2a))
* **api:** api update ([8ec7bf0](https://github.com/togethercomputer/together-typescript/commit/8ec7bf0af42f2b9c4ff21f03a8978ed947bdec74))
* **api:** api update ([04797be](https://github.com/togethercomputer/together-typescript/commit/04797be698349057cec045107b183e19e99c0ef3))
* **api:** api update ([c219bfd](https://github.com/togethercomputer/together-typescript/commit/c219bfd42f433da46c8689929dd99eef55c9dda4))
* **api:** Change fine tuning download method to `.create` ([34f7fe5](https://github.com/togethercomputer/together-typescript/commit/34f7fe5c5a09f86163f895495749f4a6e9123581))
* **api:** Change image creation signature to `images.generate` ([250569f](https://github.com/togethercomputer/together-typescript/commit/250569f9e066e49c0bc70b36bcbb9f1f4e9afd1e))
* **api:** Change rerank method signature ([70a0ddc](https://github.com/togethercomputer/together-typescript/commit/70a0ddc63a2378a65a5064980043cc154aebe216))
* **api:** Change TTS call signature ([fd2189a](https://github.com/togethercomputer/together-typescript/commit/fd2189ae4f99a3e5c9c7873575858550a57d02cc))
* **api:** files.upload supported with custom file checks ([5cba49f](https://github.com/togethercomputer/together-typescript/commit/5cba49fcd138e7f0acb9c039f03a35eb82df9e30))
* **api:** Fix internal references for VideoJob spec ([2ce325f](https://github.com/togethercomputer/together-typescript/commit/2ce325f197109d8e8643576ebba95ed63836858c))
* **api:** manual updates ([9f78929](https://github.com/togethercomputer/together-typescript/commit/9f78929f9162d4c84a0f0643d4070d96dac32e76))
* **api:** Update Eval APIs ([c91b8c0](https://github.com/togethercomputer/together-typescript/commit/c91b8c082eb8e84841820d23bf7dbf1450525b67))


### Chores

* **api:** Cleanup some exported types ([3b1eddb](https://github.com/togethercomputer/together-typescript/commit/3b1eddba23b115bc29a771dd08e72e3789a7f3bc))
* **api:** Ensure file.upload API remains in codebase after stainless sync ([68895c0](https://github.com/togethercomputer/together-typescript/commit/68895c0a387fcc1ed68b36e927d6696004715b92))
* **api:** Remove API that is not intended to be public. ([46dcc83](https://github.com/togethercomputer/together-typescript/commit/46dcc8313cd4c05489c9751d3856ef5afc76a01c))
* **api:** Remove auto-generated files upload API to support custom coded version ([94c54cb](https://github.com/togethercomputer/together-typescript/commit/94c54cbd65bdee4bd671c8cbe97384b51c3da674))
* **client:** fix logger property type ([10df0df](https://github.com/togethercomputer/together-typescript/commit/10df0dffb4279a11317cdb27f81dc8ee9834a27a))
* Fix API example ([8f34c93](https://github.com/togethercomputer/together-typescript/commit/8f34c934bd573b99dc1521821f9d57c0cbf9dea8))
* Fix fine tuning examples ([b477053](https://github.com/togethercomputer/together-typescript/commit/b477053e00e72257bda93c75d1dec54326e84628))
* fix lint and type checks ([#201](https://github.com/togethercomputer/together-typescript/issues/201)) ([963673f](https://github.com/togethercomputer/together-typescript/commit/963673f91ea6f4c9bf85258556b5ac73007a9e7e))


### Styles

* **api:** Change fine tuning method `retrieve_checkpoints` to `list_checkpoints` ([b2c168a](https://github.com/togethercomputer/together-typescript/commit/b2c168afce5f78c915b06559d2c226b5220160c1))
* **api:** Change fine tuning namespace to `fine_tuning` ([77b1211](https://github.com/togethercomputer/together-typescript/commit/77b1211ece96ad340628409c0ae08bac9fab2e0a))

## 0.30.0 (2025-11-04)

Full Changelog: [v0.29.0...v0.30.0](https://github.com/togethercomputer/together-typescript/compare/v0.29.0...v0.30.0)

### ⚠ BREAKING CHANGES

* **api:** The default max retries for api calls has changed from 5 to 2. This may result in more frequent non-200 responses.

### Features

* **api:** Change the default max retries from 5 to 2 ([f89b597](https://github.com/togethercomputer/together-typescript/commit/f89b5970f3b5af1cdaa904de20f0e1c0493671c6))


### Bug Fixes

* Do not auto-retry on 500 errors. 501+ can retry ([7ce8399](https://github.com/togethercomputer/together-typescript/commit/7ce83993a3550d5e8f75706114543f7d7dad9cfb))

## 0.29.0 (2025-10-30)

Full Changelog: [v0.28.0...v0.29.0](https://github.com/togethercomputer/together-typescript/compare/v0.28.0...v0.29.0)

### Features

* **api:** api update ([aeac27b](https://github.com/togethercomputer/together-typescript/commit/aeac27be216e075e69f1c031e732c178f94925b5))

## 0.28.0 (2025-10-23)

Full Changelog: [v0.27.0...v0.28.0](https://github.com/togethercomputer/together-typescript/compare/v0.27.0...v0.28.0)

### Features

* **api:** api update ([568c387](https://github.com/togethercomputer/together-typescript/commit/568c387273383faf4970fe3360943c4006ddcae3))


### Bug Fixes

* Narrow type resolution on image create api via response_format discrimination ([1f56b8d](https://github.com/togethercomputer/together-typescript/commit/1f56b8dd9f44a6914865e0d88973f8eb60f116d6))

## 0.27.0 (2025-10-21)

Full Changelog: [v0.26.0...v0.27.0](https://github.com/togethercomputer/together-typescript/compare/v0.26.0...v0.27.0)

### Features

* **api:** Rename evaluation sdks to evals ([4c3b732](https://github.com/togethercomputer/together-typescript/commit/4c3b732d55c852ba6b45cbed189dc729e660d6e2))

## 0.26.0 (2025-10-21)

Full Changelog: [v0.25.0...v0.26.0](https://github.com/togethercomputer/together-typescript/compare/v0.25.0...v0.26.0)

### Features

* **api:** api update ([9c3f92c](https://github.com/togethercomputer/together-typescript/commit/9c3f92cf75cfae116b27a9dee964b416adb7ef58))

## 0.25.0 (2025-10-21)

Full Changelog: [v0.24.0...v0.25.0](https://github.com/togethercomputer/together-typescript/compare/v0.24.0...v0.25.0)

### Features

* **api:** api update ([620f342](https://github.com/togethercomputer/together-typescript/commit/620f34250091e76c74feb0d1bdb9ed8972e63553))

## 0.24.0 (2025-10-20)

Full Changelog: [v0.23.0...v0.24.0](https://github.com/togethercomputer/together-typescript/compare/v0.23.0...v0.24.0)

### Features

* **api:** Add Video APIs ([7357d10](https://github.com/togethercomputer/together-typescript/commit/7357d10e9db6caeb01d8ed0a9d419289a17ae231))
* **api:** manual updates ([d27605f](https://github.com/togethercomputer/together-typescript/commit/d27605f5e212f577424d6d6bf79e3cded2b53613))
* **api:** manual updates ([e6d4a5a](https://github.com/togethercomputer/together-typescript/commit/e6d4a5a026d66fa897f56dc11760bfd7b5a918b6))
* **api:** manual updates ([aaaf373](https://github.com/togethercomputer/together-typescript/commit/aaaf373c003f3f439c7e70c1559726b7d2744e3c))
* **api:** manual updates ([3bb0334](https://github.com/togethercomputer/together-typescript/commit/3bb0334c85e9b30659d459295278f5e735cfd158))

## 0.23.0 (2025-10-10)

Full Changelog: [v0.22.0...v0.23.0](https://github.com/togethercomputer/together-typescript/compare/v0.22.0...v0.23.0)

### Features

* **api:** add evals api to config ([ce742fc](https://github.com/togethercomputer/together-typescript/commit/ce742fcb4a95e99fa2c4e9f5c479e294d8dbfc98))
* **api:** api update ([24e7fc8](https://github.com/togethercomputer/together-typescript/commit/24e7fc8228a835369895d809f3690173d06091a6))
* **api:** api update ([437cce9](https://github.com/togethercomputer/together-typescript/commit/437cce9feb367ba4073ea619594a64ee1e2dfeed))
* **api:** api update ([b4c3c0a](https://github.com/togethercomputer/together-typescript/commit/b4c3c0a49f56f2e50e4d9d7e87a0a1db598a56ac))
* **api:** api update ([9a5bfb7](https://github.com/togethercomputer/together-typescript/commit/9a5bfb7d5eabb6f89d8981d46b50061baef28c51))
* **api:** api update ([915a226](https://github.com/togethercomputer/together-typescript/commit/915a226ad75264493a4e67917215a02fb3bae907))
* **mcp:** add code execution tool ([c768bb9](https://github.com/togethercomputer/together-typescript/commit/c768bb9a09001ef9955a3c899e4cfc2d588350f2))


### Bug Fixes

* coerce nullable values to undefined ([f6c7e43](https://github.com/togethercomputer/together-typescript/commit/f6c7e4344493e694fc9752ff48cb976633ead25b))


### Performance Improvements

* faster formatting ([c25ec03](https://github.com/togethercomputer/together-typescript/commit/c25ec03731097381b0a9584a94ff4fa6073fe6cc))


### Chores

* add package to package.json ([72025f2](https://github.com/togethercomputer/together-typescript/commit/72025f28d2156a530f5ad3c41723ee3cc8706426))
* ci build action ([0f37b32](https://github.com/togethercomputer/together-typescript/commit/0f37b32dbee4ad5a5f19a6bb894f92cb2f5c36f4))
* **client:** qualify global Blob ([a9f7b6f](https://github.com/togethercomputer/together-typescript/commit/a9f7b6f6b5634630ea1978a5e362e627df8825ca))
* **deps:** update dependency @types/node to v20.17.58 ([f1839e8](https://github.com/togethercomputer/together-typescript/commit/f1839e85f502ad68c680556340d240dab3b28bd9))
* do not install brew dependencies in ./scripts/bootstrap by default ([1050534](https://github.com/togethercomputer/together-typescript/commit/1050534f4ed0420d6aaa2598211f6f505169f5f0))
* **internal:** codegen related update ([0ca46c4](https://github.com/togethercomputer/together-typescript/commit/0ca46c46bd358a67847f46d013f519aa3ee91325))
* **internal:** fix incremental formatting in some cases ([5a42924](https://github.com/togethercomputer/together-typescript/commit/5a429243535a917a619c682f0e9e181f47b00e25))
* **internal:** formatting change ([0282025](https://github.com/togethercomputer/together-typescript/commit/02820255f3c707f9170d987cefb2a74124aabad3))
* **internal:** ignore .eslintcache ([5752a33](https://github.com/togethercomputer/together-typescript/commit/5752a3320d48e0708d63d07c3a0a3c265bd49b71))
* **internal:** remove .eslintcache ([b41b509](https://github.com/togethercomputer/together-typescript/commit/b41b5092d3273c4013342fa7f7baff1035ab6b99))
* **internal:** remove deprecated `compilerOptions.baseUrl` from tsconfig.json ([446dff9](https://github.com/togethercomputer/together-typescript/commit/446dff9b819d895eaa4c8b71652dc268c8ef695e))
* **internal:** update global Error reference ([e53b252](https://github.com/togethercomputer/together-typescript/commit/e53b25217887ab211b03b93e2c09f3da4b20ef1e))
* **internal:** use npm pack for build uploads ([246a904](https://github.com/togethercomputer/together-typescript/commit/246a9049ff91bb85949e2f0c630b2ad3e684752a))
* **jsdoc:** fix [@link](https://github.com/link) annotations to refer only to parts of the package‘s public interface ([6b54b1d](https://github.com/togethercomputer/together-typescript/commit/6b54b1db48ede95e75def9c722059544fc108237))
* update CI script ([99cae2f](https://github.com/togethercomputer/together-typescript/commit/99cae2f05724e68687d6c704a5b29d31dd5fa11f))

## 0.22.0 (2025-08-13)

Full Changelog: [v0.21.1...v0.22.0](https://github.com/togethercomputer/together-typescript/compare/v0.21.1...v0.22.0)

### Features

* **api:** api update ([d9c06c5](https://github.com/togethercomputer/together-typescript/commit/d9c06c5fc910b4a2c22f0f551570926448a19bc7))
* **api:** api update ([1a141b5](https://github.com/togethercomputer/together-typescript/commit/1a141b59f55dddfdf0fb459e05b2fc7d30037dd2))


### Chores

* **internal:** move publish config ([cba5eb9](https://github.com/togethercomputer/together-typescript/commit/cba5eb9ea43f5b89581eacbe08dc1d35ab990a74))
* **internal:** update comment in script ([a8e5ba4](https://github.com/togethercomputer/together-typescript/commit/a8e5ba4a816caca0f8682fcf935a57b8c4ad7535))
* **internal:** update test skipping reason ([010a97c](https://github.com/togethercomputer/together-typescript/commit/010a97c61b8011d13ebfe8d26720bfc9c3e3258b))
* update @stainless-api/prism-cli to v5.15.0 ([fc26a78](https://github.com/togethercomputer/together-typescript/commit/fc26a7810f72a483c1b385ac1729e9768e486af7))

## 0.21.1 (2025-08-05)

Full Changelog: [v0.21.0...v0.21.1](https://github.com/togethercomputer/together-typescript/compare/v0.21.0...v0.21.1)

### Features

* **api:** api update ([7a8227d](https://github.com/togethercomputer/together-typescript/commit/7a8227d9f8132aba245a8f3ac39eb29b4a806927))


### Chores

* **internal:** remove redundant imports config ([c3242da](https://github.com/togethercomputer/together-typescript/commit/c3242dada950b34db48e16c4dd2467c46a7facee))

## 0.21.0 (2025-07-24)

Full Changelog: [v0.20.0...v0.21.0](https://github.com/togethercomputer/together-typescript/compare/v0.20.0...v0.21.0)

### Features

* **api:** api update ([628189f](https://github.com/togethercomputer/together-typescript/commit/628189f9e751e0ec8eeae733aecd210dbd901793))
* **api:** api update ([ef03895](https://github.com/togethercomputer/together-typescript/commit/ef03895d2f6f299939c8bec0bb0c6da0543fb8f2))
* **api:** api update ([35c3a4e](https://github.com/togethercomputer/together-typescript/commit/35c3a4e77ed9bab9708465a3d2da22519814fbc0))
* **api:** api update ([03aed33](https://github.com/togethercomputer/together-typescript/commit/03aed3300c951b08ef446b099406ab2a5299ea6b))
* **api:** manual updates ([96dff27](https://github.com/togethercomputer/together-typescript/commit/96dff2779d938435fed7ff05c10ceb585a9d7a97))
* **api:** manual updates ([bdf705c](https://github.com/togethercomputer/together-typescript/commit/bdf705c5ee169120e7f44f7e5f18b2be38edf8c3))
* **api:** Update stainless sdk ([9fb6846](https://github.com/togethercomputer/together-typescript/commit/9fb68467529945ccbc40c66a477815ac5a09545c))
* **api:** Upgrade Stainless sdk ([8c6dc1c](https://github.com/togethercomputer/together-typescript/commit/8c6dc1c700964cb299da982b07e4b8ee7fbe1abb))

## 0.20.0 (2025-07-10)

Full Changelog: [v0.19.0...v0.20.0](https://github.com/togethercomputer/together-typescript/compare/v0.19.0...v0.20.0)

### Features

* **api:** api update ([05c8970](https://github.com/togethercomputer/together-typescript/commit/05c897082594b0a53b51d18807597b402404734d))


### Chores

* make some internal functions async ([22030d5](https://github.com/togethercomputer/together-typescript/commit/22030d52aba4a91e39aa00c6cbee5a260839b582))

## 0.19.0 (2025-07-08)

Full Changelog: [v0.18.0...v0.19.0](https://github.com/togethercomputer/together-typescript/compare/v0.18.0...v0.19.0)

### Features

* **api:** adding audio APIs ([2d2fa9a](https://github.com/togethercomputer/together-typescript/commit/2d2fa9a94c35c66b39e088cfe9599f986bce545b))
* **api:** removed streaming from translation/transcription endpoints ([1b6c140](https://github.com/togethercomputer/together-typescript/commit/1b6c140c0e31ad8e55e2bb12d9da8198e451237c))

## 0.18.0 (2025-07-08)

Full Changelog: [v0.17.0...v0.18.0](https://github.com/togethercomputer/together-typescript/compare/v0.17.0...v0.18.0)

### Features

* **api:** api update ([b72aeed](https://github.com/togethercomputer/together-typescript/commit/b72aeedf599ce30d5bd1cdc5a3be1d44088bbc43))

## 0.17.0 (2025-07-03)

Full Changelog: [v0.16.0...v0.17.0](https://github.com/togethercomputer/together-typescript/compare/v0.16.0...v0.17.0)

### Features

* **api:** add batch api to config ([6bf62dd](https://github.com/togethercomputer/together-typescript/commit/6bf62dd3d983873c0321ca97f780b898be85f7c5))
* **api:** Add file_type and file_purpose ([f91fb18](https://github.com/togethercomputer/together-typescript/commit/f91fb1855454afb6ddda0484ee6cd385e10097b0))
* **api:** add files/upload apu support and switch upload_file method over to use it. ([5e60c99](https://github.com/togethercomputer/together-typescript/commit/5e60c99098e3046f9e0d540f0ae29c13eac413f7))
* **api:** address diagnostic issues in audio api, correct openapi issue in images api, disambiguate a response in finetune api, enable automated testing on finetune and images ([9131477](https://github.com/togethercomputer/together-typescript/commit/9131477f5980d16c3d6dc1f3b9d2dcf21895358d))
* **api:** api update ([0f63bf1](https://github.com/togethercomputer/together-typescript/commit/0f63bf166570b12a6ab71f1f6778fefb2409a5b5))
* **api:** api update ([cc8b7a8](https://github.com/togethercomputer/together-typescript/commit/cc8b7a8971d28a5214fb1edd5ba211d9ddebdf49))
* **api:** api update ([1df5bbe](https://github.com/togethercomputer/together-typescript/commit/1df5bbe5c565106587672364f72975bca01770a8))
* **api:** api update ([0b81ef9](https://github.com/togethercomputer/together-typescript/commit/0b81ef9c6645a6b92513ea1ad641542d1a9cbfdd))
* **api:** api update ([fd4611d](https://github.com/togethercomputer/together-typescript/commit/fd4611d598c597a521b4aa7114d9f6c586ed4966))
* **api:** api update ([ea28f8f](https://github.com/togethercomputer/together-typescript/commit/ea28f8f18912118374ff7c6dbdf54301da3a64f8))
* **api:** api update ([9d7d2f1](https://github.com/togethercomputer/together-typescript/commit/9d7d2f11e150bd3e0ec1ba9a6ccc33d27679bdc3))
* **api:** api update ([f52b93d](https://github.com/togethercomputer/together-typescript/commit/f52b93dfe3968326efefc5624beea20549656e10))
* **api:** api update ([ebf6451](https://github.com/togethercomputer/together-typescript/commit/ebf64513ab30e86579e8212042784c8dec1ad1c1))
* **api:** api update ([e50cdb2](https://github.com/togethercomputer/together-typescript/commit/e50cdb2d9a23607ba1c386f3b1739d66231f4590))
* **api:** api update ([158a5c8](https://github.com/togethercomputer/together-typescript/commit/158a5c89456605a303c55d4577d7e11d5dd847b1))
* **api:** Formatting fixes, some lint fixes ([6b6fc13](https://github.com/togethercomputer/together-typescript/commit/6b6fc137c34f63bbf356df610b2b198aa9109bb0))
* **api:** get test_code_interpreter passing ([b67a035](https://github.com/togethercomputer/together-typescript/commit/b67a035ebad8c3764c4a9b6919f302bfd19573cf))
* **api:** update spec / config to remove remaining codegen warnings ([1665d1f](https://github.com/togethercomputer/together-typescript/commit/1665d1f80c707b45d204997872fdcee741517861))
* **api:** Update spec and config to get all tests except code-interpolation an fine_tune unit tests working. ([1cb0018](https://github.com/togethercomputer/together-typescript/commit/1cb001870511f924acaee1bf67aad683abce9d22))
* **client:** add support for endpoint-specific base URLs ([41abee6](https://github.com/togethercomputer/together-typescript/commit/41abee6d1498a6695644adc6e2c3286403612998))


### Bug Fixes

* **ci:** release-doctor — report correct token name ([38fdf05](https://github.com/togethercomputer/together-typescript/commit/38fdf059359e309e5dee1e1d627644eeb1193eff))
* **client:** don't send `Content-Type` for bodyless methods ([4104dc3](https://github.com/togethercomputer/together-typescript/commit/4104dc3d84e838d816af11ba0309eb7cadc564af))
* publish script — handle NPM errors correctly ([78d1a5c](https://github.com/togethercomputer/together-typescript/commit/78d1a5c718bbf5a2e2cd2cee8f850cc23cd1f690))
* **tests:** format ([82fad3c](https://github.com/togethercomputer/together-typescript/commit/82fad3cbfffd2bf042b07e34033d03d2390a34b8))
* **tests:** remove unused tests ([bb90a25](https://github.com/togethercomputer/together-typescript/commit/bb90a25b0433b454d19a77d45822618e46203878))


### Chores

* **api:** re-enable audio unit tests ([5ac5b53](https://github.com/togethercomputer/together-typescript/commit/5ac5b5332379c2f86bd2048edb914461cd3e76f2))
* **ci:** bump node version for release workflows ([681d96e](https://github.com/togethercomputer/together-typescript/commit/681d96e81cbdaa50d27519377ced7496574a49cd))
* **ci:** enable for pull requests ([b3c7e61](https://github.com/togethercomputer/together-typescript/commit/b3c7e615f530ee0acaf7554e080f8f2e97e7c3d5))
* **ci:** only run for pushes and fork pull requests ([448b1fa](https://github.com/togethercomputer/together-typescript/commit/448b1faa36bbd70f2a608b19aeb564e28043630d))
* **docs:** grammar improvements ([c9d78f6](https://github.com/togethercomputer/together-typescript/commit/c9d78f63e644492be7b0388acb8c5bc383f9fbf7))
* **docs:** use top-level-await in example snippets ([815f983](https://github.com/togethercomputer/together-typescript/commit/815f983932dfcc212c2e5d1efd46318d62c8eb7b))
* improve publish-npm script --latest tag logic ([1025321](https://github.com/togethercomputer/together-typescript/commit/102532181512dfe468208e12e64cff2961d59fca))
* **internal:** make base APIResource abstract ([d031002](https://github.com/togethercomputer/together-typescript/commit/d03100298d3a8815c6f9804e9f5c6d58d62a4ec5))
* mention unit type in timeout docs ([488c92c](https://github.com/togethercomputer/together-typescript/commit/488c92ca13366d7554db85e163a6504f65900cf6))


### Documentation

* add examples to tsdocs ([64cbec4](https://github.com/togethercomputer/together-typescript/commit/64cbec43bd51f4e4c9bcb41a32aad78657f9a9c3))
* **readme:** fix typo ([0b6aea3](https://github.com/togethercomputer/together-typescript/commit/0b6aea385fe6123df3d2116f80110d37852a0575))


### Refactors

* **types:** replace Record with mapped types ([07b8800](https://github.com/togethercomputer/together-typescript/commit/07b88009b94e6654768c60e1890d1d888746ab6f))

## 0.16.0 (2025-04-28)

Full Changelog: [v0.15.2...v0.16.0](https://github.com/togethercomputer/together-typescript/compare/v0.15.2...v0.16.0)

### Features

* **api:** adds unspecified endpoints ([e35ae54](https://github.com/togethercomputer/together-typescript/commit/e35ae54cf74671bf7e5c8e08bbb53df816ec1502))
* **api:** api update ([889a341](https://github.com/togethercomputer/together-typescript/commit/889a3411038c7393fcbae980422e08def4893317))

## 0.15.2 (2025-04-25)

Full Changelog: [v0.15.1...v0.15.2](https://github.com/togethercomputer/together-typescript/compare/v0.15.1...v0.15.2)

### Features

* **api:** api update ([bf9d03a](https://github.com/togethercomputer/together-typescript/commit/bf9d03adb1c2a740d84ac5354a49cc78edfde151))


### Chores

* **ci:** only use depot for staging repos ([41fd7ce](https://github.com/togethercomputer/together-typescript/commit/41fd7ce4f36b7aa27a89d428af5e5db4a7148b47))
* **ci:** run on more branches and use depot runners ([c20d3fa](https://github.com/togethercomputer/together-typescript/commit/c20d3fa634251b49415362a42350da54fd9be771))

## 0.15.1 (2025-04-22)

Full Changelog: [v0.15.0...v0.15.1](https://github.com/togethercomputer/together-typescript/compare/v0.15.0...v0.15.1)

### Chores

* **ci:** add timeout thresholds for CI jobs ([b642163](https://github.com/togethercomputer/together-typescript/commit/b6421631b6a99a425d8d3cdd4f9a5ff42de3fed0))
* **client:** minor internal fixes ([f3be3a7](https://github.com/togethercomputer/together-typescript/commit/f3be3a7f235f840ac4428e8764844fb3445f3e5d))

## 0.15.0 (2025-04-10)

Full Changelog: [v0.14.0...v0.15.0](https://github.com/togethercomputer/together-typescript/compare/v0.14.0...v0.15.0)

### Features

* **api:** add tci resources ([251a9f3](https://github.com/togethercomputer/together-typescript/commit/251a9f3f909c2f68786f7720614fe9233777bfa0))
* **api:** api update ([ca52efc](https://github.com/togethercomputer/together-typescript/commit/ca52efcadde1f9ef69cb9e8b5eb8e4986c317a1f))


### Chores

* **internal:** reduce CI branch coverage ([27d4cbc](https://github.com/togethercomputer/together-typescript/commit/27d4cbc81033d911db2eba3929097d0e4bdbe347))
* **internal:** upload builds and expand CI branch coverage ([#171](https://github.com/togethercomputer/together-typescript/issues/171)) ([3970fad](https://github.com/togethercomputer/together-typescript/commit/3970fad271402363a2e24a4c8ddeca638252d554))

## 0.14.0 (2025-04-08)

Full Changelog: [v0.13.0...v0.14.0](https://github.com/togethercomputer/together-typescript/compare/v0.13.0...v0.14.0)

### Features

* add SKIP_BREW env var to ./scripts/bootstrap ([#148](https://github.com/togethercomputer/together-typescript/issues/148)) ([aafb225](https://github.com/togethercomputer/together-typescript/commit/aafb2251319376f40324b676dfd272bf8e3a8416))
* **api:** api update ([#136](https://github.com/togethercomputer/together-typescript/issues/136)) ([cd07485](https://github.com/togethercomputer/together-typescript/commit/cd074853348eadc64b21b3cda783a1eae34a23ae))
* **api:** api update ([#138](https://github.com/togethercomputer/together-typescript/issues/138)) ([cd66985](https://github.com/togethercomputer/together-typescript/commit/cd669851bda96a56bc86efa51e7efa3ce2902205))
* **api:** api update ([#140](https://github.com/togethercomputer/together-typescript/issues/140)) ([8888c48](https://github.com/togethercomputer/together-typescript/commit/8888c485bdb83d16cafe049a279c19bd632c9d77))
* **api:** api update ([#143](https://github.com/togethercomputer/together-typescript/issues/143)) ([ff3a2c8](https://github.com/togethercomputer/together-typescript/commit/ff3a2c8f0ac35db9e0a9c867e400ad610d2defac))
* **api:** api update ([#146](https://github.com/togethercomputer/together-typescript/issues/146)) ([41c0772](https://github.com/togethercomputer/together-typescript/commit/41c0772603ec2e0847bddc488cdfe47aa893afa2))
* **api:** api update ([#147](https://github.com/togethercomputer/together-typescript/issues/147)) ([dad2489](https://github.com/togethercomputer/together-typescript/commit/dad2489e736184c254d628b83adaa247e92318eb))
* **api:** api update ([#150](https://github.com/togethercomputer/together-typescript/issues/150)) ([18522ad](https://github.com/togethercomputer/together-typescript/commit/18522ad1f330658515aa6456e64ec0fef9b2c7b0))
* **api:** api update ([#151](https://github.com/togethercomputer/together-typescript/issues/151)) ([e5d913f](https://github.com/togethercomputer/together-typescript/commit/e5d913fdd3d4ee2a0b85bba53fdf34704e7b909e))
* **api:** api update ([#158](https://github.com/togethercomputer/together-typescript/issues/158)) ([c76b305](https://github.com/togethercomputer/together-typescript/commit/c76b305e11906a73aff4fc1c588894a0d4c514d9))
* **api:** api update ([#161](https://github.com/togethercomputer/together-typescript/issues/161)) ([7e41f35](https://github.com/togethercomputer/together-typescript/commit/7e41f35cbf2eba4efe3fcdbf8dc561202912c06c))
* **api:** api update ([#168](https://github.com/togethercomputer/together-typescript/issues/168)) ([7a621bb](https://github.com/togethercomputer/together-typescript/commit/7a621bbd3d9ced333133d69ad727528a6716d52e))
* **client:** accept RFC6838 JSON content types ([#149](https://github.com/togethercomputer/together-typescript/issues/149)) ([76e59e3](https://github.com/togethercomputer/together-typescript/commit/76e59e3da4e58bd1a3c9a83d5e7a7093d28edba8))
* **client:** send `X-Stainless-Timeout` header ([#137](https://github.com/togethercomputer/together-typescript/issues/137)) ([9f25474](https://github.com/togethercomputer/together-typescript/commit/9f2547457ac4f70312656f63bcfc5b019f8bc3c0))


### Bug Fixes

* **api:** improve type resolution when importing as a package ([#166](https://github.com/togethercomputer/together-typescript/issues/166)) ([a5e4817](https://github.com/togethercomputer/together-typescript/commit/a5e4817a0a0fb6155b90183c659fb2983311c4e7))
* avoid type error in certain environments ([#157](https://github.com/togethercomputer/together-typescript/issues/157)) ([842cddd](https://github.com/togethercomputer/together-typescript/commit/842cddd95337625c1e6db7fe7600e9b57a4d2c2c))
* **client:** correct type to enum ([#154](https://github.com/togethercomputer/together-typescript/issues/154)) ([5064a2c](https://github.com/togethercomputer/together-typescript/commit/5064a2c30a67d2e7bb345cf74c14dfe8994b928c))
* **client:** fix export map for index exports ([#141](https://github.com/togethercomputer/together-typescript/issues/141)) ([4d746d0](https://github.com/togethercomputer/together-typescript/commit/4d746d0762cfd523ee3a21872b5201c2d4733422))
* **client:** send `X-Stainless-Timeout` in seconds ([#164](https://github.com/togethercomputer/together-typescript/issues/164)) ([ae40ee1](https://github.com/togethercomputer/together-typescript/commit/ae40ee1836dc2011a4c2bd048aa6e45e46674e15))
* correctly decode multi-byte characters over multiple chunks ([#139](https://github.com/togethercomputer/together-typescript/issues/139)) ([8c047b7](https://github.com/togethercomputer/together-typescript/commit/8c047b72ac932d432ce0d0ea51d666ea78d27e33))
* **exports:** ensure resource imports don't require /index ([#153](https://github.com/togethercomputer/together-typescript/issues/153)) ([80e61a5](https://github.com/togethercomputer/together-typescript/commit/80e61a52b4165060153c2e91a550e1808d12470d))
* **internal:** work around https://github.com/vercel/next.js/issues/76881 ([#160](https://github.com/togethercomputer/together-typescript/issues/160)) ([8071f95](https://github.com/togethercomputer/together-typescript/commit/8071f95d7948e313b31b1e40f5fa4192f0e9ee77))
* **mcp:** remove unused tools.ts ([#167](https://github.com/togethercomputer/together-typescript/issues/167)) ([ba0ad0c](https://github.com/togethercomputer/together-typescript/commit/ba0ad0ccca1f248845f67c9d18ef0204aa905eac))
* optimize sse chunk reading off-by-one error ([#142](https://github.com/togethercomputer/together-typescript/issues/142)) ([7f1a4f3](https://github.com/togethercomputer/together-typescript/commit/7f1a4f3f4a141b31907ed63104c42f641f6da6ab))
* skip invalid fine-tune test ([#163](https://github.com/togethercomputer/together-typescript/issues/163)) ([888c490](https://github.com/togethercomputer/together-typescript/commit/888c4902d1b1a15b1b5d09b278c9046e53542ae2))
* **tests:** correctly skip create fine tune tests ([#170](https://github.com/togethercomputer/together-typescript/issues/170)) ([ce62406](https://github.com/togethercomputer/together-typescript/commit/ce624061af8244782ce8b22b0a32148c5476a2da))
* **tests:** skip invalid test ([#134](https://github.com/togethercomputer/together-typescript/issues/134)) ([229822f](https://github.com/togethercomputer/together-typescript/commit/229822fa0355888519b037a66752e3518fc82441))


### Chores

* **client:** expose headers on some streaming errors ([#159](https://github.com/togethercomputer/together-typescript/issues/159)) ([be1dd4a](https://github.com/togethercomputer/together-typescript/commit/be1dd4a4bfa5beac6640ebd0657882c969e12006))
* **exports:** cleaner resource index imports ([#155](https://github.com/togethercomputer/together-typescript/issues/155)) ([086093a](https://github.com/togethercomputer/together-typescript/commit/086093a826c19dfc7ae31c36f64d5850ecb854f7))
* **exports:** stop using path fallbacks ([#156](https://github.com/togethercomputer/together-typescript/issues/156)) ([e0a4623](https://github.com/togethercomputer/together-typescript/commit/e0a46237e3853682731a67bd0dfb7b5394f326a0))
* **internal:** add aliases for Record and Array ([#165](https://github.com/togethercomputer/together-typescript/issues/165)) ([2c53021](https://github.com/togethercomputer/together-typescript/commit/2c53021235376d3250c9314ce873573462fca909))
* **internal:** fix devcontainers setup ([#144](https://github.com/togethercomputer/together-typescript/issues/144)) ([e9bd176](https://github.com/togethercomputer/together-typescript/commit/e9bd176fa213090ed882028dd66b6a38acd2982f))
* **internal:** remove extra empty newlines ([#152](https://github.com/togethercomputer/together-typescript/issues/152)) ([a161ee7](https://github.com/togethercomputer/together-typescript/commit/a161ee794c45ee6c090c62a77f5d1a2fe70b5eb8))
* **tests:** improve enum examples ([#169](https://github.com/togethercomputer/together-typescript/issues/169)) ([616acc8](https://github.com/togethercomputer/together-typescript/commit/616acc840a68ef24e3acbc399fbb3dbba7c7f238))


### Documentation

* update URLs from stainlessapi.com to stainless.com ([#145](https://github.com/togethercomputer/together-typescript/issues/145)) ([511a9de](https://github.com/togethercomputer/together-typescript/commit/511a9de994cc611b3593412eda385d3e73c01d15))

## 0.13.0 (2025-01-27)

Full Changelog: [v0.12.0...v0.13.0](https://github.com/togethercomputer/together-typescript/compare/v0.12.0...v0.13.0)

### Features

* **api:** api update ([#131](https://github.com/togethercomputer/together-typescript/issues/131)) ([990900a](https://github.com/togethercomputer/together-typescript/commit/990900acb435aa2eb2fdcbc267b5de662ded7aa2))

## 0.12.0 (2025-01-23)

Full Changelog: [v0.11.2...v0.12.0](https://github.com/togethercomputer/together-typescript/compare/v0.11.2...v0.12.0)

### Features

* **api:** add audio create method ([#127](https://github.com/togethercomputer/together-typescript/issues/127)) ([2fd7cc5](https://github.com/togethercomputer/together-typescript/commit/2fd7cc5bc91493d04a13a9c7c36d846f55681011))

## 0.11.2 (2025-01-23)

Full Changelog: [v0.11.1...v0.11.2](https://github.com/togethercomputer/together-typescript/compare/v0.11.1...v0.11.2)

### Bug Fixes

* send correct Accept header for certain endpoints ([#122](https://github.com/togethercomputer/together-typescript/issues/122)) ([29223b0](https://github.com/togethercomputer/together-typescript/commit/29223b057f662966fb0fc61916425d9891daeb3c))


### Chores

* **internal:** add test ([#124](https://github.com/togethercomputer/together-typescript/issues/124)) ([2fe6bfd](https://github.com/togethercomputer/together-typescript/commit/2fe6bfd92da5df5f8c9356b404144bac9b11e91a))
* **internal:** codegen related update ([#120](https://github.com/togethercomputer/together-typescript/issues/120)) ([b2313c5](https://github.com/togethercomputer/together-typescript/commit/b2313c5e73e6e294fc2dc61246b0da35bedb1c10))
* **internal:** minor restructuring ([#125](https://github.com/togethercomputer/together-typescript/issues/125)) ([c03ed37](https://github.com/togethercomputer/together-typescript/commit/c03ed37be78fa929a365a1531ded746839c72a12))
* **types:** add `| undefined` to client options properties ([#123](https://github.com/togethercomputer/together-typescript/issues/123)) ([7f6162e](https://github.com/togethercomputer/together-typescript/commit/7f6162e7c7dbdfa4fa80cd4e32db543b3adf2a2c))

## 0.11.1 (2025-01-06)

Full Changelog: [v0.11.0...v0.11.1](https://github.com/togethercomputer/together-typescript/compare/v0.11.0...v0.11.1)

### Chores

* **internal:** fix lint errors ([194e247](https://github.com/togethercomputer/together-typescript/commit/194e24738c3a9946eeb390ea6e2eade1a14f5f2d))

## 0.11.0 (2025-01-02)

Full Changelog: [v0.10.0...v0.11.0](https://github.com/togethercomputer/together-typescript/compare/v0.10.0...v0.11.0)

### Features

* added messages format check ([d2fa4db](https://github.com/togethercomputer/together-typescript/commit/d2fa4dbdb977bea56053cd148f3b0406c9081682))
* **api:** add models for chat completion structured message types ([#107](https://github.com/togethercomputer/together-typescript/issues/107)) ([d32c311](https://github.com/togethercomputer/together-typescript/commit/d32c3110fd50470cbb563bfa5213fb6bf831ecc6))
* **api:** api update ([#99](https://github.com/togethercomputer/together-typescript/issues/99)) ([dea8e5c](https://github.com/togethercomputer/together-typescript/commit/dea8e5cc8411e74082da8ef722a05ae5053cd67e))
* **internal:** make git install file structure match npm ([#101](https://github.com/togethercomputer/together-typescript/issues/101)) ([28e49f0](https://github.com/togethercomputer/together-typescript/commit/28e49f0a30df60c7bf22b5b93bf613a335a39bf6))


### Bug Fixes

* **client:** normalize method ([#112](https://github.com/togethercomputer/together-typescript/issues/112)) ([fa1095f](https://github.com/togethercomputer/together-typescript/commit/fa1095fc1486808bd6e1755bdb38cd90c33b9ad1))


### Chores

* **internal:** bump cross-spawn to v7.0.6 ([#106](https://github.com/togethercomputer/together-typescript/issues/106)) ([0ef9509](https://github.com/togethercomputer/together-typescript/commit/0ef95095c9fad01f6c2f234256577e62bf9ce4b3))
* **internal:** codegen related update ([#114](https://github.com/togethercomputer/together-typescript/issues/114)) ([4f49cd8](https://github.com/togethercomputer/together-typescript/commit/4f49cd827e78be83c7e2a2aeabd7b8cdb876158f))
* **internal:** fix some typos ([#111](https://github.com/togethercomputer/together-typescript/issues/111)) ([792be82](https://github.com/togethercomputer/together-typescript/commit/792be82a89bdcf7756fb3d76581b1280476f679c))
* **internal:** remove unnecessary getRequestClient function ([#103](https://github.com/togethercomputer/together-typescript/issues/103)) ([3acec90](https://github.com/togethercomputer/together-typescript/commit/3acec909ed2b726b202d7545815dc1c82c4f2f1d))
* **internal:** update isAbsoluteURL ([#110](https://github.com/togethercomputer/together-typescript/issues/110)) ([140ecda](https://github.com/togethercomputer/together-typescript/commit/140ecdaf09b29e2985842908e48fcd59a65fb35b))
* **types:** nicer error class types + jsdocs ([#109](https://github.com/togethercomputer/together-typescript/issues/109)) ([5517ee0](https://github.com/togethercomputer/together-typescript/commit/5517ee060871b4f98dce6c7b396efb948329dfae))


### Documentation

* minor formatting changes ([#113](https://github.com/togethercomputer/together-typescript/issues/113)) ([18f6773](https://github.com/togethercomputer/together-typescript/commit/18f67732cdb061925e4fbfd2fe1f0a7d53c5c446))

## 0.10.0 (2024-11-27)

Full Changelog: [v0.9.0...v0.10.0](https://github.com/togethercomputer/together-typescript/compare/v0.9.0...v0.10.0)

### Features

* **api:** api update ([#89](https://github.com/togethercomputer/together-typescript/issues/89)) ([57feb67](https://github.com/togethercomputer/together-typescript/commit/57feb67b12cf751f61c99efbe4307f095171e4c6))
* **api:** api update ([#92](https://github.com/togethercomputer/together-typescript/issues/92)) ([175e523](https://github.com/togethercomputer/together-typescript/commit/175e523d9f0866ffb7f1caac7706a548beb90edd))
* **api:** api update ([#95](https://github.com/togethercomputer/together-typescript/issues/95)) ([b54fc92](https://github.com/togethercomputer/together-typescript/commit/b54fc92dd5a57911f8929e10ba9f4b14f21573fb))
* **api:** api update ([#96](https://github.com/togethercomputer/together-typescript/issues/96)) ([794ee52](https://github.com/togethercomputer/together-typescript/commit/794ee52c0b8158e0ac1c6c8cc7cdb20efe878164))
* **api:** api update ([#97](https://github.com/togethercomputer/together-typescript/issues/97)) ([8f485c9](https://github.com/togethercomputer/together-typescript/commit/8f485c99096c992563ba9ab1c3b48164c745ccc2))


### Bug Fixes

* **internal:** fix import ([be8bc88](https://github.com/togethercomputer/together-typescript/commit/be8bc881e221419d866e15b09d5db865c063404a))


### Chores

* **internal:** version bump ([#83](https://github.com/togethercomputer/together-typescript/issues/83)) ([2e9673e](https://github.com/togethercomputer/together-typescript/commit/2e9673ea076868d839da23475010ff9b788b46b2))
* rebuild project due to codegen change ([#87](https://github.com/togethercomputer/together-typescript/issues/87)) ([800fd5a](https://github.com/togethercomputer/together-typescript/commit/800fd5ac7f9a3583af76f53f4252cd7b903c502b))
* rebuild project due to codegen change ([#88](https://github.com/togethercomputer/together-typescript/issues/88)) ([7db117f](https://github.com/togethercomputer/together-typescript/commit/7db117f28947071b3a70367dbcb3e33ec9e3726a))
* rebuild project due to codegen change ([#90](https://github.com/togethercomputer/together-typescript/issues/90)) ([7d5a9b4](https://github.com/togethercomputer/together-typescript/commit/7d5a9b4e1cade5623708a7a482dd6378ee9d2e9c))
* rebuild project due to codegen change ([#91](https://github.com/togethercomputer/together-typescript/issues/91)) ([1703fbc](https://github.com/togethercomputer/together-typescript/commit/1703fbc7a85ee7579e98e3f74ff3a859d27cb3c0))
* remove redundant word in comment ([#94](https://github.com/togethercomputer/together-typescript/issues/94)) ([bedbb68](https://github.com/togethercomputer/together-typescript/commit/bedbb684c0a7d6fadabbea07f0bcd124cb1bd180))


### Documentation

* remove suggestion to use `npm` call out ([#93](https://github.com/togethercomputer/together-typescript/issues/93)) ([52bdca6](https://github.com/togethercomputer/together-typescript/commit/52bdca6a299965f96b65082d2dcff62a3771e1b4))

## 0.9.0 (2024-11-05)

Full Changelog: [v0.8.0...v0.9.0](https://github.com/togethercomputer/together-typescript/compare/v0.8.0...v0.9.0)

### Features

* adding upload API as a helper function. Need to figure out how to make it part of Together.files package ([59efebe](https://github.com/togethercomputer/together-typescript/commit/59efebeea30bd389ecfc8dad484ce085e1efe412))
* fixed linting error ([045f8dd](https://github.com/togethercomputer/together-typescript/commit/045f8dd9bdfd447d8663a5691096fea1e27adc5c))
* removed ([d588157](https://github.com/togethercomputer/together-typescript/commit/d588157eba3f77dc68313b17aba3a3eefa2457ca))
* updated yarn.lock ([6487474](https://github.com/togethercomputer/together-typescript/commit/6487474d24a1bc13416269bef0b36c11b424b9ef))
* yarn lock change ([b8ce4ae](https://github.com/togethercomputer/together-typescript/commit/b8ce4ae8312789037122580f5408a72f21189d24))

## 0.8.0 (2024-10-30)

Full Changelog: [v0.7.0...v0.8.0](https://github.com/togethercomputer/together-typescript/compare/v0.7.0...v0.8.0)

### Features

* **api:** api update ([#76](https://github.com/togethercomputer/together-typescript/issues/76)) ([26b7743](https://github.com/togethercomputer/together-typescript/commit/26b7743e989cc1239740ac99d03e2ec157da9905))
* **api:** api update ([#79](https://github.com/togethercomputer/together-typescript/issues/79)) ([eb34c86](https://github.com/togethercomputer/together-typescript/commit/eb34c86204618eb7f7bf8f4aed16af97a221dae2))


### Documentation

* **api:** Add back in required readme field ([#78](https://github.com/togethercomputer/together-typescript/issues/78)) ([74b457f](https://github.com/togethercomputer/together-typescript/commit/74b457f6a98046feb0805f3c8471c800fc6fc7b0))

## 0.7.0 (2024-10-23)

Full Changelog: [v0.6.0...v0.7.0](https://github.com/togethercomputer/together-typescript/compare/v0.6.0...v0.7.0)

### Features

* **api:** api update ([#70](https://github.com/togethercomputer/together-typescript/issues/70)) ([6157f8c](https://github.com/togethercomputer/together-typescript/commit/6157f8c9ecf86a2574dc146a4ee0877857d58080))
* **api:** api update ([#72](https://github.com/togethercomputer/together-typescript/issues/72)) ([b400821](https://github.com/togethercomputer/together-typescript/commit/b400821dc58a2436ba4bdc27517aa3f3670a217e))
* **api:** api update ([#73](https://github.com/togethercomputer/together-typescript/issues/73)) ([e5d1b6b](https://github.com/togethercomputer/together-typescript/commit/e5d1b6bae33530b252ecedab7d1f4097447fcb30))
* **api:** api update ([#74](https://github.com/togethercomputer/together-typescript/issues/74)) ([155b212](https://github.com/togethercomputer/together-typescript/commit/155b2120e8c99bb02b5dbeb514f4e9502fa7840d))

## 0.6.0 (2024-10-22)

Full Changelog: [v0.6.0-alpha.8...v0.6.0](https://github.com/togethercomputer/together-typescript/compare/v0.6.0-alpha.8...v0.6.0)

### Features

* **api:** api update ([#67](https://github.com/togethercomputer/together-typescript/issues/67)) ([21e06d1](https://github.com/togethercomputer/together-typescript/commit/21e06d173bd0eda660241ebc54c3308b21c9b4ba))
* **api:** OpenAPI spec update via Stainless API ([#55](https://github.com/togethercomputer/together-typescript/issues/55)) ([ebe1c62](https://github.com/togethercomputer/together-typescript/commit/ebe1c628baac31d27aca53ef23531e8585b3c7af))
* **api:** OpenAPI spec update via Stainless API ([#62](https://github.com/togethercomputer/together-typescript/issues/62)) ([b6af173](https://github.com/togethercomputer/together-typescript/commit/b6af17302473f7ee3ed8eea2671d6920f6a6edc2))


### Bug Fixes

* **client:** correct File construction from node-fetch Responses ([#54](https://github.com/togethercomputer/together-typescript/issues/54)) ([e1d5c6b](https://github.com/togethercomputer/together-typescript/commit/e1d5c6bd0ef8985a9525a82a31f2ac3385e6e2bd))
* **errors:** pass message through to APIConnectionError ([#60](https://github.com/togethercomputer/together-typescript/issues/60)) ([0d0ede4](https://github.com/togethercomputer/together-typescript/commit/0d0ede46e8e34c64a65fe79790cecfca3277e6b3))
* **uploads:** avoid making redundant memory copies ([#57](https://github.com/togethercomputer/together-typescript/issues/57)) ([e88f744](https://github.com/togethercomputer/together-typescript/commit/e88f7449116fa4237a9601e1fd87f939b6678041))


### Chores

* better object fallback behaviour for casting errors ([#61](https://github.com/togethercomputer/together-typescript/issues/61)) ([bad19ff](https://github.com/togethercomputer/together-typescript/commit/bad19ffd41ab7223845b9763346e49e5364d8182))
* **ci:** install deps via ./script/bootstrap ([#52](https://github.com/togethercomputer/together-typescript/issues/52)) ([a22842a](https://github.com/togethercomputer/together-typescript/commit/a22842aaff23412ff69e4aea0ff99eb16bd8408c))
* **internal:** codegen related update ([#56](https://github.com/togethercomputer/together-typescript/issues/56)) ([8fd1782](https://github.com/togethercomputer/together-typescript/commit/8fd17821e4ac71372deebc1c08bea38735dbd1e7))
* **internal:** codegen related update ([#58](https://github.com/togethercomputer/together-typescript/issues/58)) ([e5b82e7](https://github.com/togethercomputer/together-typescript/commit/e5b82e7097f75420acf5b7c3d952ddfbd05a3832))
* **internal:** codegen related update ([#59](https://github.com/togethercomputer/together-typescript/issues/59)) ([962541e](https://github.com/togethercomputer/together-typescript/commit/962541e18d35c6c91e8710544ffa44693be7c2c6))
* **internal:** codegen related update ([#63](https://github.com/togethercomputer/together-typescript/issues/63)) ([6093fb9](https://github.com/togethercomputer/together-typescript/commit/6093fb9410ddc0580ffd7634e73cdb4075d94050))
* **internal:** move LineDecoder to a separate file ([#64](https://github.com/togethercomputer/together-typescript/issues/64)) ([9a5999d](https://github.com/togethercomputer/together-typescript/commit/9a5999d5fcd0dd92b18fd8a31e5db7c5f1eab326))
* **internal:** pass props through internal parser ([#65](https://github.com/togethercomputer/together-typescript/issues/65)) ([162bc3c](https://github.com/togethercomputer/together-typescript/commit/162bc3c9a02d7c0c878a6c14fc9d711c90282e89))

## 0.6.0-alpha.8 (2024-08-29)

Full Changelog: [v0.6.0-alpha.7...v0.6.0-alpha.8](https://github.com/togethercomputer/together-typescript/compare/v0.6.0-alpha.7...v0.6.0-alpha.8)

### Features

* **api:** OpenAPI spec update via Stainless API ([#48](https://github.com/togethercomputer/together-typescript/issues/48)) ([e382b4a](https://github.com/togethercomputer/together-typescript/commit/e382b4a8563479b5a0843d7613809454b5b9a16f))


### Chores

* run tsc as part of lint script ([#50](https://github.com/togethercomputer/together-typescript/issues/50)) ([3611348](https://github.com/togethercomputer/together-typescript/commit/361134866e071d7f02bf1a3377166a4a82e08191))

## 0.6.0-alpha.7 (2024-08-28)

Full Changelog: [v0.6.0-alpha.6...v0.6.0-alpha.7](https://github.com/togethercomputer/together-typescript/compare/v0.6.0-alpha.6...v0.6.0-alpha.7)

### Features

* **api:** OpenAPI spec update via Stainless API ([#44](https://github.com/togethercomputer/together-typescript/issues/44)) ([5fbcdd8](https://github.com/togethercomputer/together-typescript/commit/5fbcdd8eb359ccd8f0bceb34d8d424c96e3e4268))


### Bug Fixes

* chat completion streaming when enabling logprobs ([cad72ef](https://github.com/togethercomputer/together-typescript/commit/cad72ef78213cbaa4497c7358b65e94c4b15f99a))


### Chores

* **ci:** check for build errors ([#46](https://github.com/togethercomputer/together-typescript/issues/46)) ([ef2541c](https://github.com/togethercomputer/together-typescript/commit/ef2541c70dfee841373dfe16a5c866ebcf382822))

## 0.6.0-alpha.6 (2024-08-26)

Full Changelog: [v0.6.0-alpha.5...v0.6.0-alpha.6](https://github.com/togethercomputer/together-typescript/compare/v0.6.0-alpha.5...v0.6.0-alpha.6)

### Chores

* **internal:** codegen related update ([#41](https://github.com/togethercomputer/together-typescript/issues/41)) ([3776c8d](https://github.com/togethercomputer/together-typescript/commit/3776c8d661824afa6dc33a1af725eb105e38fff3))

## 0.6.0-alpha.5 (2024-08-20)

Full Changelog: [v0.6.0-alpha.4...v0.6.0-alpha.5](https://github.com/togethercomputer/together-typescript/compare/v0.6.0-alpha.4...v0.6.0-alpha.5)

### Features

* **api:** manual updates ([#31](https://github.com/togethercomputer/together-typescript/issues/31)) ([52c8005](https://github.com/togethercomputer/together-typescript/commit/52c800544043060963bf09ef10d3596d3855a86e))
* **api:** OpenAPI spec update via Stainless API ([#28](https://github.com/togethercomputer/together-typescript/issues/28)) ([9544a3f](https://github.com/togethercomputer/together-typescript/commit/9544a3f961b816fd59338db99b5f9b499dbfe832))
* **api:** OpenAPI spec update via Stainless API ([#36](https://github.com/togethercomputer/together-typescript/issues/36)) ([0154ccf](https://github.com/togethercomputer/together-typescript/commit/0154ccf0758b9ec9117b5a399eade3e51f49c5fd))
* **api:** OpenAPI spec update via Stainless API ([#39](https://github.com/togethercomputer/together-typescript/issues/39)) ([a141abb](https://github.com/togethercomputer/together-typescript/commit/a141abb2184e99a291eb5ea634fda71fca85f47b))


### Chores

* **ci:** bump prism mock server version ([#35](https://github.com/togethercomputer/together-typescript/issues/35)) ([2723c30](https://github.com/togethercomputer/together-typescript/commit/2723c30cd88f69fb77442faeb8a316bf1c5cde88))
* **ci:** minor changes ([#34](https://github.com/togethercomputer/together-typescript/issues/34)) ([54b4da5](https://github.com/togethercomputer/together-typescript/commit/54b4da54aeec098d154486f09ba52f6e8bc3f715))
* **examples:** minor formatting changes ([#38](https://github.com/togethercomputer/together-typescript/issues/38)) ([35f5465](https://github.com/togethercomputer/together-typescript/commit/35f546552c433af8d518db0b44f7fcd473c02eab))
* force eslint to use non flat config ([#33](https://github.com/togethercomputer/together-typescript/issues/33)) ([a327432](https://github.com/togethercomputer/together-typescript/commit/a327432973bc4f245ec272dcd58a7d0a4f117c09))
* **internal:** codegen related update ([#32](https://github.com/togethercomputer/together-typescript/issues/32)) ([edd1691](https://github.com/togethercomputer/together-typescript/commit/edd16911c877b06679f6f7759486e2ed442c94c5))
* **internal:** codegen related update ([#37](https://github.com/togethercomputer/together-typescript/issues/37)) ([12be697](https://github.com/togethercomputer/together-typescript/commit/12be697f897f91ce94edd5ec5fca6abe236a5135))

## 0.6.0-alpha.4 (2024-07-16)

Full Changelog: [v0.6.0-alpha.3...v0.6.0-alpha.4](https://github.com/togethercomputer/together-typescript/compare/v0.6.0-alpha.3...v0.6.0-alpha.4)

### Features

* **api:** manual updates ([#22](https://github.com/togethercomputer/together-typescript/issues/22)) ([ede606f](https://github.com/togethercomputer/together-typescript/commit/ede606f59f84e225cc6e799cbbee0ea195fbb4f6))
* **api:** OpenAPI spec update via Stainless API ([#18](https://github.com/togethercomputer/together-typescript/issues/18)) ([73499c2](https://github.com/togethercomputer/together-typescript/commit/73499c245624ee60f1f6147b208a0e426cf8a182))
* **api:** OpenAPI spec update via Stainless API ([#19](https://github.com/togethercomputer/together-typescript/issues/19)) ([9158220](https://github.com/togethercomputer/together-typescript/commit/9158220e7658b8998f45505a1d8c5652020f72f7))
* **api:** OpenAPI spec update via Stainless API ([#20](https://github.com/togethercomputer/together-typescript/issues/20)) ([debd949](https://github.com/togethercomputer/together-typescript/commit/debd949c0e86b7154fde3bcf951e2e7d1c25ba7a))
* **api:** OpenAPI spec update via Stainless API ([#23](https://github.com/togethercomputer/together-typescript/issues/23)) ([1b03e3f](https://github.com/togethercomputer/together-typescript/commit/1b03e3f15f70fce8a6be6b849c48b76feff6ac6a))
* **api:** OpenAPI spec update via Stainless API ([#24](https://github.com/togethercomputer/together-typescript/issues/24)) ([e28fb4b](https://github.com/togethercomputer/together-typescript/commit/e28fb4b688e6919e941349a7a5ee838543af20ef))
* **api:** OpenAPI spec update via Stainless API ([#25](https://github.com/togethercomputer/together-typescript/issues/25)) ([24a4e34](https://github.com/togethercomputer/together-typescript/commit/24a4e341c39fe768b60f912a94be1ad9e170faed))
* **api:** OpenAPI spec update via Stainless API ([#26](https://github.com/togethercomputer/together-typescript/issues/26)) ([a041bff](https://github.com/togethercomputer/together-typescript/commit/a041bff299477b131239591e977b98cdc793442f))


### Bug Fixes

* **client:** fix auth via Bearer token ([#21](https://github.com/togethercomputer/together-typescript/issues/21)) ([c001b61](https://github.com/togethercomputer/together-typescript/commit/c001b61b4ecdec0705909e1aba6380937dfb58cf))


### Chores

* update SDK settings ([#16](https://github.com/togethercomputer/together-typescript/issues/16)) ([88af203](https://github.com/togethercomputer/together-typescript/commit/88af20394bc6befa762f6121ba70ca04c7eeb088))

## 0.6.0-alpha.3 (2024-05-29)

Full Changelog: [v0.6.0-alpha.2...v0.6.0-alpha.3](https://github.com/togethercomputer/together-typescript/compare/v0.6.0-alpha.2...v0.6.0-alpha.3)

### Features

* **api:** rename api key ([#14](https://github.com/togethercomputer/together-typescript/issues/14)) ([c9d1f45](https://github.com/togethercomputer/together-typescript/commit/c9d1f451bd170295353f4484f1b271f7f2892602))


### Chores

* **internal:** version bump ([#12](https://github.com/togethercomputer/together-typescript/issues/12)) ([a312c3b](https://github.com/togethercomputer/together-typescript/commit/a312c3b1e52be5983754228b1509c247edcf2795))

## 0.6.0-alpha.2 (2024-05-27)

Full Changelog: [v0.6.0-alpha.1...v0.6.0-alpha.2](https://github.com/togethercomputer/together-typescript/compare/v0.6.0-alpha.1...v0.6.0-alpha.2)

### Features

* **api:** OpenAPI spec update via Stainless API ([#10](https://github.com/togethercomputer/together-typescript/issues/10)) ([8e9cec9](https://github.com/togethercomputer/together-typescript/commit/8e9cec913cebef2362d7727032b15ca0a19b8be1))

## 0.6.0-alpha.1 (2024-05-24)

Full Changelog: [v0.1.0-alpha.1...v0.6.0-alpha.1](https://github.com/togethercomputer/together-typescript/compare/v0.1.0-alpha.1...v0.6.0-alpha.1)

### Features

* **api:** manual updates ([#8](https://github.com/togethercomputer/together-typescript/issues/8)) ([3ce9a74](https://github.com/togethercomputer/together-typescript/commit/3ce9a747725b5f5c2c08df6d3402a01c93614e76))

## 0.1.0-alpha.1 (2024-05-20)

Full Changelog: [v0.0.1-alpha.0...v0.1.0-alpha.1](https://github.com/togethercomputer/together-typescript/compare/v0.0.1-alpha.0...v0.1.0-alpha.1)

### Features

* **api:** Config update for pstern-sl/dev ([50330bc](https://github.com/togethercomputer/together-typescript/commit/50330bc2c5da638c948219558182f1aff9a21111))
* **api:** manual updates ([d3d60df](https://github.com/togethercomputer/together-typescript/commit/d3d60dfbc094879af69fda21d58f0d3147ef914d))
* **api:** OpenAPI spec update via Stainless API ([c7b048d](https://github.com/togethercomputer/together-typescript/commit/c7b048d7b1965141f210550fef7eb3493a6eb5f4))
* **api:** OpenAPI spec update via Stainless API ([f2eba5e](https://github.com/togethercomputer/together-typescript/commit/f2eba5e21b4a6e0e1d9b312662393e4828a531e4))
* **api:** OpenAPI spec update via Stainless API ([9d72c93](https://github.com/togethercomputer/together-typescript/commit/9d72c93c6698c1985867eb382db0c0f4b81dd605))
* **api:** OpenAPI spec update via Stainless API ([d5f7089](https://github.com/togethercomputer/together-typescript/commit/d5f7089b870c0faa7c04b042cdd24173b6e012dc))
* **api:** OpenAPI spec update via Stainless API ([2f777f5](https://github.com/togethercomputer/together-typescript/commit/2f777f5f9de1e821ee5b9fd0706e4e02c4dc63a3))
* **api:** OpenAPI spec update via Stainless API ([6b6d656](https://github.com/togethercomputer/together-typescript/commit/6b6d6564f3b98d1cb48bc488085210b1f7ddaaaf))
* **api:** OpenAPI spec update via Stainless API ([2099de1](https://github.com/togethercomputer/together-typescript/commit/2099de109f0d798ce48ec636249f557a9bdc6579))
* **api:** OpenAPI spec update via Stainless API ([#3](https://github.com/togethercomputer/together-typescript/issues/3)) ([6ab0237](https://github.com/togethercomputer/together-typescript/commit/6ab02377ad427723c9d9ea53cf7bd0c772dbe2df))
* **api:** OpenAPI spec update via Stainless API ([#5](https://github.com/togethercomputer/together-typescript/issues/5)) ([2cea8b5](https://github.com/togethercomputer/together-typescript/commit/2cea8b5114f1071ca29df793a5ee2b0c7d4774ce))
* **api:** update via SDK Studio ([78442fc](https://github.com/togethercomputer/together-typescript/commit/78442fca117034ecaea5fdfddf9b24d9cf71978a))
* **api:** update via SDK Studio ([8bb8235](https://github.com/togethercomputer/together-typescript/commit/8bb823563bc88ae7bfb22e99ac939b95e6c61e39))
* **api:** update via SDK Studio ([4edc4ed](https://github.com/togethercomputer/together-typescript/commit/4edc4edd1dd7d32dcf6ff3afae908097dcb647b7))
* **api:** update via SDK Studio ([6792cd8](https://github.com/togethercomputer/together-typescript/commit/6792cd88e8ec9064bd32ff8973238eafe790dfcc))
* **api:** update via SDK Studio ([0e5a965](https://github.com/togethercomputer/together-typescript/commit/0e5a96559e99ffb2da1add0fe873b9db0614fb6d))
* **api:** update via SDK Studio ([b208042](https://github.com/togethercomputer/together-typescript/commit/b20804268af988611db28da6afae730712958873))
* **api:** update via SDK Studio ([e705a6a](https://github.com/togethercomputer/together-typescript/commit/e705a6addd3f99b56817ab4dc11021bd359f9348))
* **api:** update via SDK Studio ([8801a8f](https://github.com/togethercomputer/together-typescript/commit/8801a8f617e5bd32685ae17e13fc4c65bf7cdd4b))
* **api:** update via SDK Studio ([3c8036e](https://github.com/togethercomputer/together-typescript/commit/3c8036ef7009b87a6b64697c34b2d102083027a9))
* **api:** update via SDK Studio ([5f63392](https://github.com/togethercomputer/together-typescript/commit/5f63392d36fad5de5f6b405059fd4baf32f17a9f))
* **api:** update via SDK Studio ([afbb5d9](https://github.com/togethercomputer/together-typescript/commit/afbb5d99eb68815a2e7d4605db60bd24a62ba55d))
* **api:** update via SDK Studio ([c89406c](https://github.com/togethercomputer/together-typescript/commit/c89406c20e264fa1df9609f777023416f5ed600c))
* **api:** update via SDK Studio ([1a01c5f](https://github.com/togethercomputer/together-typescript/commit/1a01c5f368ec4fc91051813e9f33d34635436503))
* **api:** update via SDK Studio ([97762a6](https://github.com/togethercomputer/together-typescript/commit/97762a661940c4e80e620a9ab162af78889e2090))
* **api:** update via SDK Studio ([644232d](https://github.com/togethercomputer/together-typescript/commit/644232dc7c9f28e95f16220a4ba21d31ca5826dd))
* **api:** update via SDK Studio ([4af7da5](https://github.com/togethercomputer/together-typescript/commit/4af7da5d4134b0299e11fc8458f438789684f78b))
* **api:** update via SDK Studio ([7ffe18f](https://github.com/togethercomputer/together-typescript/commit/7ffe18fd3abc362b37aa2f4f7b82529b4896f472))
* **api:** update via SDK Studio ([8eac113](https://github.com/togethercomputer/together-typescript/commit/8eac113748917b70dcdc0623a4d3243f65a49be6))
* **api:** update via SDK Studio ([8b71dad](https://github.com/togethercomputer/together-typescript/commit/8b71dad78f8ba7443b6766c964ec2411ca71dd59))
* **api:** update via SDK Studio ([b873e4b](https://github.com/togethercomputer/together-typescript/commit/b873e4b3ae640c16469d0c85e9860a1d276b0059))
* **api:** update via SDK Studio ([333b4bd](https://github.com/togethercomputer/together-typescript/commit/333b4bdca14067ec7bb197837238cc86c220da31))
* **api:** update via SDK Studio ([19125a0](https://github.com/togethercomputer/together-typescript/commit/19125a048531d03cc334eb11919a01954fa3d252))
* **api:** updates ([3781ee8](https://github.com/togethercomputer/together-typescript/commit/3781ee8ac2e8cf333138899e6982ddfe5c378319))
* update via SDK Studio ([de036f5](https://github.com/togethercomputer/together-typescript/commit/de036f590bcdbec7cc351156b104e75c32060219))
* update via SDK Studio ([913553c](https://github.com/togethercomputer/together-typescript/commit/913553c1e7835bd519e19c68dedaf57e2ed5321a))
* update via SDK Studio ([1716130](https://github.com/togethercomputer/together-typescript/commit/1716130854861f53fae7841ad8e00c1dc7e32e61))
* update via SDK Studio ([fccf615](https://github.com/togethercomputer/together-typescript/commit/fccf615c0da30d502762abde371145f5094c6540))
* update via SDK Studio ([5cb5be4](https://github.com/togethercomputer/together-typescript/commit/5cb5be4089a39c0c8237f5426dc41f1e03c3c3c0))
* update via SDK Studio ([504bc56](https://github.com/togethercomputer/together-typescript/commit/504bc56dd6f34388209e89b9df2808dff49d9124))
* update via SDK Studio ([bca35e9](https://github.com/togethercomputer/together-typescript/commit/bca35e9e867f7adb3367ebe06492f43327924324))
* update via SDK Studio ([d26b5ce](https://github.com/togethercomputer/together-typescript/commit/d26b5ceeee5fbad12ad262e1f9d4d045ba2468e1))


### Chores

* go live ([#1](https://github.com/togethercomputer/together-typescript/issues/1)) ([369e366](https://github.com/togethercomputer/together-typescript/commit/369e366e91d0d41ff51f83153aac4387262881cb))
* update SDK settings ([c9f0b2f](https://github.com/togethercomputer/together-typescript/commit/c9f0b2f5ba4a2c8c934b67f481b13480b4ac21cf))
