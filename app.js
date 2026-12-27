(function () {
  'use strict';

  const TRANSLATIONS = {
    en: {
      brandName: 'Liyang Wan',
      navProjects: 'Projects',
      navSkills: 'Stack & Skills',
      navBackground: 'Background',
      heroBadge: 'B.Sc. Applied Mathematics · AI Tooling & Full-Stack Systems',
      heroTitle: 'Liyang Wan — Building AI Pipelines, Cloud Rendering Tools & Quantitative Simulators',
      heroSubtitle:
        'Software developer & applied mathematics graduate based in Hangzhou. I build cross-cloud GPU orchestration relays, MCP developer tooling, deterministic Three.js & Blender Python rendering pipelines, and domain-specific full-stack web simulators.',
      ctaWebgl: 'Launch Live WebGL Shader Demo →',
      ctaStudio: 'Explore 3D Asset Studio →',
      ctaEmail: 'Contact via Email',
      metric1: 'Shots & frames verified via Rec.709 QA',
      metric2: 'Deterministic Headless WebGL2 pipeline',
      metric3: 'Deduplicated records in SQLite engine',
      metric4: 'Real-time LiteLLM budget circuit breaker',
      projectsKicker: 'SELECTED ENGINEERING WORK',
      projectsTitle: 'Projects & Technical Systems',
      trackAi: 'AI & Systems',
      trackPower: 'Power Markets',
      trackGame: 'Game Systems',
      hintAi: 'Showing AI tooling, cloud GPU orchestration, deterministic WebGL2 rendering, and full-stack software systems first.',
      hintPower: 'Prioritizing electricity market clearing software, time-series wavelet modeling, and automation infrastructure.',
      hintGame: 'Prioritizing numerical game economy verification, 68-shot 3D storyboard production, and interactive systems.',
      badgeLiveDemo: 'Interactive Demo',
      badgeLive3d: 'Interactive 3D Studio',
      badgeSelfHosted: 'Self-Hosted Service',
      pInfraTitle: 'Cross-Cloud GPU Dispatch Relay, Custom MCP Scheduler & LiteLLM Budget Guard',
      pInfraSummary:
        'End-to-end orchestration stack decoupling lightweight local machines from cloud GPU compute. Pairs a custom Model Context Protocol (MCP) dispatcher, a FastAPI relay queue over SSH reverse tunnels, automated Google Drive persistence, and a local LiteLLM gateway with real-time hard-budget protection.',
      pInfraPt1:
        'Built FastAPI queue relay + custom MCP server (colab-motion-studio) to schedule cloud GPU renders and enforce try...finally runtime release immediately after artifact flush to prevent idle compute burn.',
      pInfraPt2:
        'Deployed local LiteLLM proxy with custom callback middleware to normalize cross-client reasoning parameters and enforce real-time token accounting with a hard $240 circuit breaker.',
      pWebglTitle: 'Quantum Singularity — Deterministic Three.js + Headless Chromium Offline Renderer',
      pWebglSummary:
        'Frame-accurate cloud WebGL2 rendering workflow that eliminates frame drops on low-spec hardware. Exposes a deterministic frame-stepping API (window.renderFrame) driven by headless Playwright Chromium (EGL acceleration) streaming directly into an FFmpeg memory pipe for 1080p@60fps output.',
      pWebglPt1:
        'Custom GLSL displacement & Fresnel energy-core shaders, chromatic aberration + film grain post-processing pass, and 2,400 GPU-instanced orbital shards seeded with a deterministic Mulberry32 PRNG.',
      pWebglPt2:
        'Identical frame output across machines: supports interactive browser timeline scrubbing (0–599 frames) as well as zero-UI headless batch rendering (?headless=1).',
      btnRunWebgl: 'Open Live Interactive Scene →',
      noteWebgl: 'Runs directly in browser with frame scrubber',
      pMvTitle: '3D Music Video "Pelican - Axel F" — Procedural Blender bpy Rigging, Cloud Ray-Tracing & Automated Flicker QA',
      pMvSummary:
        'Full production pipeline mapping 68 shots (4,293 frames, 171.72s at 1080p@25fps) to musical beat cues. Combines generative 3D meshes (Hunyuan3D-2 / TRELLIS), procedural Blender Python (bpy) IK rigging & urban highway scenes, cloud Cycles+OptiX incremental rendering, and automated frame-level quality gates.',
      zoomHint: 'Click to zoom',
      pMvPt1:
        'Authored Blender bpy scripts for character IK rigging (including physical upper/lower beak separation for lip-sync), procedural glass-curtain skyscrapers, hoverbike thrusters, and volumetric smoke/explosions.',
      pMvPt2:
        'Engineered pure-CPU QA scripts computing Rec.709 mean luminance across all 4,293 frames to catch intra-shot flicker spikes and verify -0.93 dBFS zero-clipping audio before final FFmpeg muxing.',
      btnOpen3dStudio: 'Launch 3D Asset Studio →',
      btnOpenLiveWorkbench: 'Live Full Workbench (mc) ↗',
      note3dStudio: '360° PBR orbit, wireframe, explode view & shot presets',
      pPelicanTitle: '"Harbor Sentinel" Great White Pelican — Procedural Blender 4.5 Organic Sculpture & Cloud Cycles OptiX Look-Dev',
      pPelicanSummary:
        'Museum-grade Great White Pelican (Pelecanus onocrotalus) perched on a weathered coastal harbor timber piling, 3-strand twisted mooring rope, barnacle-studded basalt tide rock, and matte black marble brass plinth. Authored purely in Blender 4.5 Python (bpy) and rendered on Google Colab G4 (RTX PRO 6000 Blackwell) with custom-derived OpenGL +Y normal & glTF ORM PBR texture sets.',
      pelicanCap1: 'Museum Studio Key Art (1080p · 160 spp)',
      pelicanCap2: 'Golden-Hour Coastal Lighting (1080p · 160 spp)',
      pelicanCap3: '6-View Turnaround & Webbed Feet / Beak Macros',
      pelicanCap4: 'Macro Portrait: Beak, Amber Pouch & Eye',
      pPelicanPt1:
        'Built 200+ individually sculpted closed-manifold 3D wing, tail, mantle, and nuchal crest feathers with aligned barb UVs, unified coral-culmen & slate spoon-bill with downturned hook, translucent amber gular pouch, and 4-toed totipalmate webbed feet gripping the harbor piling.',
      pPelicanPt2:
        'Derived 19 glTF 2.0-native PBR material sets (Albedo + OpenGL +Y Normal + packed ORM) from custom W1/W2/W3/W4 feather, timber, basalt, and marble libraries; passed zero-error GLB structural audit (min_y = 0.0000m, 8 semantic exploded-view groups).',
      btnOpenPelican3d: 'Inspect 3D Pelican in Studio →',
      notePelican3d: 'Interactive 360° PBR viewer, wireframe & 8-group exploded view',
      pCodexPelicanTitle: '"Codex Aviator Pelican" — 478K Sculpt PBR Look-Dev, Full-Grain Biker Leather & Blender 5.2 Cycles OptiX',
      pCodexPelicanSummary:
        'High-density 478K-triangle Aviator Pelican sculpt upgraded on Google Colab G4 (RTX PRO 6000 Blackwell) via our persistent Blender 5.2.6 LTS hot-render daemon: dense pebbled full-grain biker leather vest, 18K brushed gold shades with polarized studio reflections, micro-barb plumage normals, translucent amber pouch, scaly webbed feet, and gltfpack Meshopt delivery (80.2% compression) paired with original clay comparison.',
      cPelCap1: 'Hero 3/4 Key Art (Blender 5.2 OptiX)',
      cPelCap2: 'Portrait Macro: Shades, Bill & Pouch',
      cPelCap3: 'Pebbled Biker Leather & Nickel Hardware',
      cPelCap4: '3-View Turnaround (Front / Profile / Back)',
      pCodexPelicanPt1:
        'Authored NumPy-vectorized world-space box UVs and custom procedural tileable OpenGL +Y normal/roughness maps (32x32 pebbled leather grain, anisotropic feather barbs, reptile foot scales, brushed gold & nickel) rendered in 7.7s total on G4 hot-daemon OptiX.',
      pCodexPelicanPt2:
        'Compressed from 13.68 MB to 2.71 MB (80.2% savings) via gltfpack EXT_meshopt_compression while preserving all 29 semantic mesh nodes and side-by-side Clay sculpt baseline (1.60 MB) in Three.js 3D Studio.',
      btnOpenCodexPelican: 'Inspect PBR & Clay in 3D Studio →',
      noteCodexCompare: 'Toggle finished PBR look-dev vs original Codex clay sculpt',
      pVesperHoverTitle: '"Vesper & Sci-Fi Hoverbike" — Aerospace Pearl-Ceramic Look-Dev, Carbon Chassis & 3-Asset Studio Pack',
      pVesperHoverSummary:
        'Futuristic twin-prong Hoverbike (217K tris), standalone Vesper mechanical rider (280K tris), and integrated mounted assembly (498K tris) upgraded from Codex white clay into aerospace pearlescent clearcoat ceramic, brushed CNC aluminum, 2x2 twill carbon weave, smoked sapphire canopy, and glowing ice-cyan LED optics on Google Colab G4 Blender 5.2 Cycles OptiX.',
      vhCap1: 'Mounted Future Ride 3/4 Hero',
      vhCap2: 'Vesper Mechanical Rider (Solo)',
      vhCap3: 'Sci-Fi Hoverbike Chassis (Solo)',
      vhCap4: '3-View Turnaround & Twin Thrusters',
      pVesperHoverPt1:
        'All three scenes (mounted ride, solo rider, solo hoverbike) plus original clay baseline processed and Cycles OptiX rendered in 15.0s end-to-end inside our warm Blender 5.2 daemon with zero cold-start overhead.',
      pVesperHoverPt2:
        'Every interactive WebGL asset compressed via gltfpack Meshopt (Hoverbike 1.76 MB, Vesper Solo 2.31 MB, Mounted Ride 4.00 MB, Clay 2.61 MB) for instant 360° inspection in 3D Studio.',
      btnOpenVesperHover: 'Inspect Rider, Bike & Clay in 3D Studio →',
      noteVesperHover: 'Switch between Mounted PBR, Solo Rider, Solo Bike & Clay',
      pCruiserTitle: '"Vintage V-Twin Cruiser" — 494K Clay-to-Chrome Automotive PBR Look-Dev & Blender 5.2 Cycles OptiX',
      pCruiserSummary:
        'Classic 486-part cruiser motorcycle clay sculpt transformed into showroom automotive PBR: deep metallic oxblood-crimson lacquer clearcoat tank and fenders, mirror-polished chrome twin exhausts and telescopic forks, bead-blasted cast aluminum V-twin cooling fins, cognac pebbled leather saddle, vulcanized rubber tires, and warm halogen headlamp.',
      crCap1: 'Showroom 3/4 Key Art (OptiX)',
      crCap2: 'V-Twin Engine & Chrome Exhaust Macro',
      crCap3: 'Front Headlamp, Tank & Cockpit',
      crCap4: '3-View Turnaround (Front / Side / Rear)',
      pCruiserPt1:
        'Semantic material separation across 11 automotive shader groups (including exhaust-collection chrome override) rendered across all 6 Cycles OptiX studio angles in 10.4s on G4 RTX PRO 6000.',
      pCruiserPt2:
        'gltfpack Meshopt shrinks the 494K-triangle PBR assembly from 14.87 MB to 3.69 MB (75.2% reduction) with original 2.37 MB gray clay baseline preserved for instant studio comparison.',
      btnOpenCruiser: 'Inspect Cruiser PBR & Clay in 3D Studio →',
      pCodexAstartesTitle: '"Astartes Space Marine" — 621K Clay Sculpt to Ultramarines Ceramite & Imperial Gold PBR Look-Dev',
      pCodexAstartesSummary:
        'Monumental 2.55 m, 621K-triangle Astartes Space Marine clay sculpt upgraded to battle-worn Macragge cobalt ceramite armor with micro-scratch roughness/normal maps, hammered antique imperial gold trim and sculpted reliefs (winged skull imperialis, laurel wreath pauldron, belt & dorsal skulls), ruby-crimson glowing optics, ribbed elastomer undersuit, and parchment purity seal.',
      astCap1: 'Ultramarines Hero 3/4 Key Art',
      astCap2: 'Helmet Optics, Imperialis & Seal Macro',
      astCap3: 'Dorsal Power Pack & Laurel Pauldron',
      astCap4: '3-View Turnaround (Front / Profile / Back)',
      pCodexAstartesPt1:
        'Mapped all 1,042 sub-meshes across 8 semantic PBR shaders with micro-scratched ceramite, hammered gold, and AgX-calibrated deep crimson optics; full 6-shot Cycles OptiX suite completed in 18.4s on G4.',
      pCodexAstartesPt2:
        'Compressed from 21.21 MB raw glTF to 5.38 MB via gltfpack Meshopt (74.6% reduction) alongside the 3.55 MB original Codex gray clay sculpt for side-by-side 3D Studio inspection.',
      btnOpenCodexAstartes: 'Inspect Astartes PBR & Clay in 3D Studio →',
      pVesperErasTitle: '"Vesper Evolution Eras" — Steam Brass, Combustion Cafe-Racer & Cyber Hubless Neon 3-Era Collection',
      pVesperErasSummary:
        'Three distinct historical/futuristic iterations of the Vesper rider & motorcycle lineup (1.60M combined triangles across 2,470+ sub-meshes) look-dev rendered in 20.4s on Google Colab G4 Blender 5.2 Cycles OptiX: Victorian British Racing Green enamel & hammered brass/copper boilers (Steam), ivory-crimson cafe-racer lacquer & stainless twin pipes (Combustion), and satin titanium carbon hubless wheel neon (Cyber).',
      veCap1: 'Era 03 · Cyber Hubless Neon',
      veCap2: 'Era 01 · Victorian Steam & Brass',
      veCap3: 'Era 02 · Combustion Cafe-Racer',
      veCap4: '3-Era Orthographic Profile Lineup',
      pVesperErasPt1:
        'Custom per-era Cycles OptiX lighting & PBR shaders (hammered brass/copper patina, automotive cream/crimson lacquer, dark titanium + cyan/rose emissive studio reflections) rendered across all 3 eras in 20.4s total.',
      pVesperErasPt2:
        'All three era assemblies (4.22–4.27 MB each) plus Cyber clay baseline (2.87 MB) compressed via gltfpack Meshopt and switchable live inside a single 3D Studio project.',
      btnOpenVesperEras: 'Explore All 3 Eras & Clay in 3D Studio →',
      noteVesperEras: 'Switch live between Steam, Combustion, Cyber PBR & Clay',
      pFenrisianTitle: '"Fenrisian Dreadnought" — Wolf-Guard Mecha, Secondary-Motion Pelt Rig, 4 NLA Actions & Cloud Cycles OptiX',
      pFenrisianSummary:
        'Monumental 3.20 m Fenrisian Wolf-Guard Dreadnought authored procedurally in Blender 4.5 Python (bpy) with 224,438 triangles, 12 PBR materials (including frost-cyan plasma emissive glow_frost_cyan, weathered slate ceramite, dry wolf fur, and Nordic runes), 30-bone skeletal skinning across 30 semantic SkinnedMesh assemblies, and 4 seamless looping NLA animations featuring rear wolf-pelt cloak secondary motion, rendered on Google Colab G4 (RTX PRO 6000 Blackwell) Cycles OptiX.',
      fenrisianCap1: 'Hero 3/4 Key Art (1080p · 160 spp)',
      fenrisianCap2: 'Great-Wolf Shrine & 6-Fang Necklace Macro',
      fenrisianCap3: 'Dorsal 16-Vane Frost Reactor & Pauldron',
      fenrisianCap4: '3-View Turnaround (Front / Profile / Back)',
      pFenrisianPt1:
        "True 3D physical chirality locked across all views: right shoulder (-X, viewer's left in Front) mounts the crimson/black sawtooth pauldron, trophy snarling wolf head, shaggy rear wolf-pelt cloak, and continuous diagonal strap with 3 fang cords; left shoulder (+X) bears the amber-yellow wolf-emblem pauldron. Front centerpiece combines the 3D snarling great-wolf chest sculpture, 6-fang necklace, glowing glow_frost_cyan visor eyes, 16-vane dorsal plasma reactor, Nordic braided rims, compass knee medallions, and wolf-head greave reliefs (exact 3.2000 m height, Y = 0.0000 m grounded).",
      pFenrisianPt2:
        '30-bone glTF 2.0 skeletal rig (30 semantic SkinnedMesh assemblies, 23.51 MB) including 2 soft secondary-motion cloak bones (Pelt_Cloak_Upper/Lower) driving 4 seamless looping NLA actions (Fenris Prowl Idle 4.0s, Wolf Pack March 3.0s, Frost Claw Rend 3.6s, Allfather Oath 3.33s; 0.00mm/0.000° loop seam) with live Three.js AnimationMixer playback, scrubber, Rest Pose reset, SkinnedMesh-safe explode, and static v1 baseline (19.41 MB) comparison.',
      btnOpenFenrisian3d: 'Inspect & Animate in 3D Studio →',
      noteFenrisian3d: 'Live 4-action playback w/ wolf-pelt cloak sway, scrubber & 30-part explode view',
      pDreadnoughtTitle: '"Reliquary Dreadnought" — Gothic Cathedral Mecha, Skeletal Rigging, 4 NLA Actions & Cloud Cycles OptiX',
      pDreadnoughtSummary:
        'Monumental 3.20 m gothic-industrial Reliquary Dreadnought built procedurally in Blender 4.5 Python (bpy) with 213,128 triangles, 12 PBR materials (ORM + OpenGL +Y Normal + AO + Emissive), 28-bone skeletal skinning across 29 semantic assemblies, and 4 seamless looping NLA animations (Idle Vigil 4.0s, Heavy March 3.0s, Crusader Smash 3.6s, Sanctuary Salute 3.33s), look-dev rendered on Google Colab G4 (RTX PRO 6000 Blackwell) Cycles OptiX.',
      dreadnoughtCap1: 'Hero 3/4 Key Art (1080p · 160 spp)',
      dreadnoughtCap2: 'Cathedral Torso & Glowing Helmet Macro',
      dreadnoughtCap3: 'Dorsal 12-Spoke Skull Reactor Macro',
      dreadnoughtCap4: '3-View Turnaround (Front / Profile / Back)',
      pDreadnoughtPt1:
        'Cathedral-hull torso with recessed triple lancet arches, skull-crested helm and glowing amber visor, asymmetric saint-niche pauldrons with rear stained-glass windows, dorsal 12-spoke skull reactor with twin exhaust stacks, and hydraulic pistons across knees, ankles, and elbows (exact 3.2000 m height, Y = 0.0000 m grounded).',
      pDreadnoughtPt2:
        '28-bone glTF 2.0 skeletal rig (29 consolidated SkinnedMesh assemblies, 23.68 MB) driving 4 seamless looping NLA actions (0.00mm/0.000° loop seam) with live Three.js AnimationMixer playback, scrubber, speed toggle, Rest Pose reset, SkinnedMesh-safe exploded view, and animated wireframe overlay; static v1 baseline (20.02 MB) preserved for side-by-side comparison.',
      btnOpenDreadnought3d: 'Inspect & Animate in 3D Studio →',
      noteDreadnought3d: 'Live 4-action playback, timeline scrubber, animated wireframe & exploded view',
      pAviatorTitle: '"Aviator Biker Pelican" — v6 Final Character Sculpt, Leather Vest Tailoring & Multi-Version Evolution',
      pAviatorSummary:
        'Final v6 turnaround-matched Aviator Biker Great White Pelican (44,020 tris, 3.88 MiB, 14 embedded PBR textures, 243 individual 3D wing/tail/ankle feathers): tightened eye sockets & sculpted eyelids, fuller forehead/culmen/gular pouch silhouette, fitted distressed pebbled biker leather vest with 3D zippers and snap rivets, and exact Z = 0.000 m grounding. Preserves Clay, v2 (151K tris), and v1 (182K tris) baselines inside 3D Studio.',
      aviatorCap1: 'v6 Hero 3/4 Key Art (Cycles OptiX)',
      aviatorCap2: 'v6 Portrait: Helmet, Goggles & Pouch',
      aviatorCap3: 'v6 Vest: Lapels, 3D Zippers & Feathers',
      aviatorCap4: 'v6 3-View Turnaround (Front / Side / Back)',
      pAviatorPt1:
        'Refined v6 anatomy & wardrobe: 243 sculpted wing/tail/ankle-covert feathers layered over smooth folded-wing cores, rounded salmon-peach bill & draped ochre gular pouch, distressed pebbled leather vest with open curved armholes, notched lapels, welt pockets, back V-yoke, and 3D zipper hardware across 7 exploded-view groups.',
      pAviatorPt2:
        'Passed zero-degenerate-triangle glTF export checks (44,020 tris, 14 embedded PBR maps, 3.88 MiB PBR + 1.04 MiB Clay baseline) with preserved historical v2 (17.50 MB) and v1 (20.34 MB) builds selectable live in 3D Studio.',
      btnOpenAviator3d: 'Inspect Aviator Pelican v6 in 3D Studio →',
      noteAviator3d: 'Switch between v6 PBR, v6 Clay, v2 & v1 baselines w/ 7-group explode',
      pTruckTitle: '"Heavy Off-Road Truck 6×6" — Armored Box-Body Transport, 3 Live Axles & Blender 5.2 Cycles OptiX',
      pTruckSummary:
        'Short-wheelbase 6×6 heavy off-road transport truck (10.79 × 2.92 × 3.89 m, 4.02 m exhaust tip) authored in Blender 5.2.6 LTS with 155,336 triangles, 127 modular meshes, 32 embedded WebP PBR textures, matte-black weathered steel armor, 4 upright non-mirrored skull decals, and full-time planetary-hub off-road tires grounded cleanly at Z = 0.000 m.',
      truckCap1: 'Hero 3/4 Key Art (Blender 5.2 OptiX)',
      truckCap2: '6-Panel Assembly & Decal Macros',
      truckCap3: '5-View Orthographic Turnaround',
      truckCap4: 'Reference vs 3D Render Alignment',
      pTruckPt1:
        'Passed 24/24 automated GLB QA checks (0 WARN, 0 FAIL): ±0.7% dimensional fidelity against spec, 127/127 TEXCOORD_0 + NORMAL coverage, all 6 mud-terrain tires grounded within 0.000 m, and 0.281 m tandem axle clearance.',
      pTruckPt2:
        'Compressed from 41.57 MB raw glTF to 5.69 MB PBR (plus 1.06 MB Clay baseline) via gltfpack Meshopt + WebP for instant 360° interactive inspection and decal/chassis verification in 3D Studio.',
      btnOpenTruck3d: 'Inspect Truck PBR & Clay in 3D Studio →',
      noteTruck3d: 'Toggle 6×6 PBR finish vs Clay topology & 5 camera presets',
      pUltraTitle: '"Ultramarines Primaris Mk X" — 21-Bone Rigged Space Marine, 3 NLA Actions & Fast52 Hybrid Pipeline',
      pUltraSummary:
        '2.50 m Ultramarines Primaris Mk X Intercessor rigged with a 21-bone glTF 2.0 skeleton driving 3 seamless NLA actions (Vigil Idle, Tactical March, Guilliman Salute). Pairs the refined Art v2 build (160,225 tris, 9 semantic Ultra_* assemblies, 2.62 MB) with the ultra-fast Blender 5.2 + Hunyuan3D + build123d hybrid pipeline baseline (Fast52, 239,891 tris, 1.62 MB).',
      ultraCap1: 'Hero 3/4 Full Body (Blender 5.2 OptiX)',
      ultraCap2: 'Helmet Optics, Imperialis & Pauldrons',
      ultraCap3: 'Dorsal Power Pack & Rear Armor',
      ultraCap4: '3-View Orthographic Turnaround',
      pUltraPt1:
        'Art v2 sculpt refines helmet brow/vents, sculpted gold winged-skull Imperialis, left Omega & right tactical arrow pauldrons, and clean Mk X power pack across 9 semantic Ultra_* exploded-view groups with 21-bone AnimationMixer playback.',
      pUltraPt2:
        'Includes the Fast52 hybrid-pipeline baseline (Blender 5.2 hot-daemon + Hunyuan3D-2 + build123d CAD armor, compressed to 1.62 MB via WebP + Meshopt) inside the same 3D Studio project for side-by-side comparison.',
      btnOpenUltra3d: 'Inspect & Animate Marine in 3D Studio →',
      noteUltra3d: 'Play 3 seamless actions & toggle Art v2 vs Fast52 baseline',
      pCrimsonTitle: '"Crimson Vanguard" — 2.06 m Power-Armor Trooper, 4.45 m Heavy Hoverbike & 2-Bone IK Mounted Duo',
      pCrimsonSummary:
        'Four-model sci-fi combat showcase pairing a weathered crimson heavy power-armor trooper (2.06 m, 183,736 tris, 20 Mecha_* assemblies) with a twin-turbine armored hoverbike (4.45 m, 16 Bike_* assemblies). Delivered in Mounted 2-Bone IK riding stance, Duo side-by-side display, standalone Hoverbike, and standalone Trooper — compressed from 84.3 MiB raw down to 12.99 MB total via gltfpack (-vtf) WebP + Meshopt.',
      crimsonCap1: 'Mounted 2-Bone IK Riding Assembly',
      crimsonCap2: 'Trooper & Hoverbike Scale Duo',
      crimsonCap3: 'Heavy Hoverbike (Solo Chassis)',
      crimsonCap4: 'Trooper 3-View Turnaround',
      pCrimsonPt1:
        'Exact rigid 2-Bone IK riding fit (0.000 m grip error): flat-planted armored boots on deck footboards, pelvis seated on ribbed leather saddle, twin fists locked onto CNC handlebars, and dorsal dual-jetpack clearing the tail fairing with zero clipping.',
      pCrimsonPt2:
        'Recompressed all 4 GLBs with gltfpack -vtf (floating-point UVs, zero texture-warp warnings) + WebP + Meshopt: Mounted 3.85 MB, Duo 3.84 MB, Hoverbike 2.68 MB, Trooper 2.62 MB — preserving all 8 camera presets and Mecha_*/Bike_* explode hierarchy.',
      btnOpenCrimson3d: 'Inspect All 4 Crimson Models in 3D Studio →',
      noteCrimson3d: 'Switch Mounted, Duo, Hoverbike & Trooper w/ 8 camera presets',
      pPowerTitle: 'Electricity Market Clearing Engine & Level-4 Power Trader Simulation Workbench',
      pPowerSummary:
        'Zero-dependency Python + SQLite full-stack simulation platform built and deployed to production Linux (Nginx + systemd) in 7 days. Implements core Chinese electricity market clearing algorithms, settlement deviation auditing, and an adapted Spring Boot + Redis + Vue 3 ETS trading sandbox.',
      pPowerPt1:
        'Implemented interactive clearing calculators for retail performance bonds, bilateral time-of-use decomposition, centralized uniform marginal clearing price (MCP) & high-low matching, monthly rolling matching, and 24-point day-ahead spot settlement.',
      pPowerPt2:
        'Cleaned and deduplicated 1,163 structured domain records into SQLite; localized open-source ETS simulator with ±20% coal-benchmark price caps, ±2% deviation redlines, and fixed 24-hour energy conservation rounding drift.',
      btnOpenPower: 'Open Live Sandbox Terminal ↗',
      notePower: 'Guest profile code: f (independent test workspace)',
      pGameTitle: '"Life Cards" — Numerical Economy Architecture, Monte Carlo Verification & Unity/HTML5 Prototype',
      pGameSummary:
        'Original life-simulation deckbuilder built around a hard 40-year (480-month) lifespan resource budget (ages 22–62). Combines deterministic state-machine rules, formal mathematical economy balancing in Python, an HTML5 playable browser loop, and a three-layer Unity 2022.3 LTS (C#) architecture skeleton.',
      pGamePt1:
        'Designed 8-attribute three-way multiplicative scaling, 46+25 R1–R6 cards, 32 mutually exclusive modifiers, 60% floor-price market haggling, and 6 heirloom archetypes priced directly in remaining months of life.',
      pGamePt2:
        'Wrote Python verification scripts (validate_cards.py) for closed-form drop-rate checks, 5th-slot R4 pity guarantees, and full 480-month economy baseline simulations.',
      skillsKicker: 'CAPABILITIES & TOOLING',
      skillsTitle: 'Technical Stack & Background',
      cardStackTitle: 'Core Engineering Stack',
      sg1: 'AI Engineering & Cloud Automation',
      sg2: '3D Graphics, WebGL & Media Pipelines',
      sg3: 'Web, Data & Numerical Modeling',
      cardExpTitle: 'Education & Experience',
      expEduRole: 'Liaoning Technical University — B.Sc. Mathematics & Applied Mathematics',
      expEduDesc:
        'Coursework in Mathematical Analysis, Linear Algebra, Probability & Statistics, Data Structures, Database Principles, Machine Learning Practicum, Data Mining, and Python Scientific Computing.',
      expNeusoftRole: 'Neusoft Corporation (Shenyang) — Front-End Development Intern',
      expNeusoftDesc:
        'Built mobile UI layouts and integrated interactive front-end components for a healthcare mini-program using HTML5, Vue, and uni-app.',
      expCertRole: 'Credentials & Domain Practice',
      expCertDesc:
        'Certified Level-4 Electricity Trader (Intermediate Technician); hands-on experience in continuous order-book risk management and electricity market settlement rules.',
      thesisSummary: 'Academic Foundation · B.Sc. Thesis: Stock Market Prediction Based on Wavelet Neural Network',
      thesisToggle: 'Expand / Collapse',
      thesisDesc:
        'Undergraduate thesis at Liaoning Technical University (Mathematics & Applied Mathematics). Addressed high-frequency noise and non-stationarity in financial time series by applying multi-scale wavelet decomposition and soft-threshold denoising prior to nonlinear neural network sequence forecasting, improving signal stability over raw-series baselines.',
      footerCopy: '© 2026 Liyang Wan (万里洋). Built with vanilla HTML, CSS, JavaScript & Three.js.'
    },
    zh: {
      brandName: '万里洋 · Liyang Wan',
      navProjects: '工程项目',
      navSkills: '技术栈',
      navBackground: '教育与经历',
      heroBadge: '应用数学理学学士 · AI 工程管线与全栈系统开发',
      heroTitle: '万里洋 — 构建 AI 工程管线、云端渲染基础设施与行业仿真系统',
      heroSubtitle:
        '现居杭州，数学与应用数学本科毕业。专注于跨端云 GPU 算力调度中继、MCP 开发者工具链、Three.js / Blender Python 确定性渲染管线，以及 Python + Web 全栈仿真与数值建模系统。',
      ctaWebgl: '在线运行 WebGL 着色器场景 →',
      ctaStudio: '进入 3D 资产交互展厅 →',
      ctaEmail: '邮件联系',
      metric1: '逐帧 Rec.709 亮度质检闭环镜头/帧数',
      metric2: '无头 Playwright + FFmpeg 离线渲染规格',
      metric3: '零外部依赖 SQLite 引擎清洗题库记录',
      metric4: '本地 LiteLLM 代理硬性预算实时熔断',
      projectsKicker: '核心工程与作品集',
      projectsTitle: '项目实践与技术系统',
      trackAi: 'AI 工程与系统',
      trackPower: '电力交易与数据',
      trackGame: '游戏系统与数值',
      hintAi: '当前视角：AI 应用与软件工程 —— 优先展示算力调度中继、WebGL 云渲染、3D 自动质检管线与全栈原型交付。',
      hintPower: '当前视角：电力交易与数据分析 —— 优先展示电力出清仿真工作台、小波神经网络时序论文与自动化基建。',
      hintGame: '当前视角：游戏系统与数值策划 —— 优先展示《人生卡牌》数值架构与概率验算、68 镜分镜成片与交互系统。',
      badgeLiveDemo: '浏览器在线体验',
      badgeLive3d: '3D 交互审查台',
      badgeSelfHosted: '自有服务器在线运行',
      pInfraTitle: '跨端云 GPU 算力调度中继、自定义 MCP 调度器与本地 LiteLLM 预算守卫基建',
      pInfraSummary:
        '针对本地显存受限场景打造的“本地 MCP 控制 + 海外 Linux 中继队列 + 云端 GPU 执行 + Google Drive 落盘后强制释放算力”全链路工作流，同时部署本地 LiteLLM 代理网关统一适配多端 AI 编程客户端并实现硬性预算熔断。',
      pInfraPt1:
        '配置 SSH ProxyJump 反向隧道与 FastAPI 任务队列中继，配合自定义 MCP 调度器（colab-motion-studio）自动分发云端渲染与合成任务，在 try...finally 中强制释放云端运行时防止算力空转。',
      pInfraPt2:
        '编写 LiteLLM 自定义回调中间件清洗多端推理参数差异，实现 $240 硬性预算实时记账与超额熔断保护。',
      pWebglTitle: '《Quantum Singularity》— Three.js + 无头 Chromium 云端确定性离线渲染管线',
      pWebglSummary:
        '解决低配电脑实时录屏掉帧问题的 WebGL2 云端离线渲染架构。通过暴露逐帧确定性时间步进接口（window.renderFrame），由无头 Playwright Chromium（EGL 硬件加速）直连 FFmpeg 内存管道稳定输出 1080p@60fps 粒子动画。',
      pWebglPt1:
        '手写 GLSL 波动位移与菲涅尔能量核着色器、色差与胶片颗粒后处理通道，并使用 Mulberry32 确定性伪随机数驱动 2,400 个 GPU 实例化轨道晶粒。',
      pWebglPt2:
        '跨设备像素级一致：既支持浏览器直接拖动 0–599 帧时间轴实时预览，也支持 ?headless=1 无界面逐帧批渲染。',
      btnRunWebgl: '在线运行交互着色器场景 →',
      noteWebgl: '内置帧级时间轴滑块，直接在浏览器内运行',
      pMvTitle: '3D 音乐 MV《Pelican - Axel F》— Blender bpy 程序化绑定、云端光追与逐帧亮度自动质检管线',
      pMvSummary:
        '拆解全片 68 个镜头（4,293 帧、171.72 秒、1080p@25fps）与音乐节拍映射表；结合开源 3D 生成模型（Hunyuan3D-2 / TRELLIS）、Blender Python（bpy）程序化骨骼绑定与城市场景、云端 Cycles+OptiX 断点续渲及纯 CPU 逐帧质检门禁实现交付闭环。',
      zoomHint: '点击查看大图',
      pMvPt1:
        '编写 Blender bpy 脚本完成角色骨骼 IK 绑定（含上下喙物理切分实现张合对口型）、程序化玻璃幕墙城市高架、推进器特效与体积烟雾/爆炸构建。',
      pMvPt2:
        '开发纯 CPU 质检脚本逐帧计算全部 4,293 帧 Rec.709 均值亮度曲线，定位镜头内帧间亮度突变尖峰排查闪烁，配合 -0.93 dBFS 音频峰值零削波校验完成多轮自动验收。',
      btnOpen3dStudio: '打开 3D 资产交互展厅 →',
      btnOpenLiveWorkbench: '打开全量实时工作台 (mc) ↗',
      note3dStudio: '支持 360° 自由旋转、线框叠加、爆炸拆解与镜头特写预设',
      pPelicanTitle: '《海港哨兵 · 大白鹈鹕》— Blender 4.5 纯程序化生物雕塑与云端 Cycles OptiX 渲染',
      pPelicanSummary:
        '博物馆收藏级大白鹈鹕（Pelecanus onocrotalus）高精 3D 雕塑：栖息于风化银灰海港木桩、三股绞合麻绳、附着藤壶的湿润玄武岩礁石与拉丝黄铜嵌边黑大理石底座之上。全程以 Blender 4.5 Python（bpy）程序化构建，并在 Google Colab G4（RTX PRO 6000 Blackwell）上完成 160 采样 Cycles OptiX 渲染与全套 OpenGL +Y 法线/ORM PBR 派生。',
      pelicanCap1: '博物馆棚拍主图（1080p · 160 采样）',
      pelicanCap2: '黄金时段海岸暮光主图（1080p · 160 采样）',
      pelicanCap3: '6 视角展示表与全蹼足/喙部特写',
      pelicanCap4: '头部、珊瑚喙脊、黄金喉囊与眼神光微距',
      pPelicanPt1:
        '构建 200+ 根独立封闭流形 3D 飞羽/覆羽/尾羽与枕部冠羽，配齐珊瑚喙脊+蓝灰侧板+弯钩喙尖一体化勺状上喙、半透明琥珀喉囊与紧抓木桩的四趾全蹼足（总计 123,694 三角面）。',
      pPelicanPt2:
        '基于自建 W1/W2/W3/W4 羽毛、旧木、玄武岩与大理石素材库派生 19 套 glTF 2.0 原生 PBR 材质（Albedo + OpenGL +Y Normal + 打包 ORM），通过 GLB 自动化拓扑审计（精确接地 0.0000m，8 组语义层级可一键爆炸拆解）。',
      btnOpenPelican3d: '进入 3D 展厅 360° 赏析大白鹈鹕 →',
      notePelican3d: '支持 360° 实时旋转、线框模式、8 组结构爆炸拆解与特写机位',
      pCodexPelicanTitle: '《飞行员大白鹈鹕 · Codex 478K 高精精雕》— Blender 5.2 常驻渲染 PBR 材质重塑与灰模对照',
      pCodexPelicanSummary:
        '基于 Codex 478K 三角面高精雕刻，在 Google Colab G4（RTX PRO 6000 Blackwell）上通过常驻 Blender 5.2.6 LTS 极速渲染器完成全套 PBR 写实升级：32x32 密集荔枝纹全粒面机车皮马甲、18K 刷丝金镜框与偏光墨镜、微距羽枝法线、半透明琥珀喉囊与鳞纹橙色蹼足，经 gltfpack Meshopt 压缩至 2.71 MB（瘦身 80.2%）并保留原版灰模同台对照。',
      cPelCap1: '全身 3/4 棚拍主图（Blender 5.2 OptiX）',
      cPelCap2: '肖像微距：18K 金墨镜、珊瑚长喙与喉囊',
      cPelCap3: '荔枝纹机车皮甲与拉丝镍金属拉链微距',
      cPelCap4: '三视图定妆照（正面 / 侧面 / 背面）',
      pCodexPelicanPt1:
        '采用 NumPy 向量化世界空间 Box-UV 与自研无缝程序化 OpenGL +Y 法线/粗糙度贴图，在 G4 Blender 5.2 热驻留守护进程内仅 7.7 秒即完成全部 6 视角 Cycles OptiX 渲染与双版 GLB 导出。',
      pCodexPelicanPt2:
        '经 gltfpack EXT_meshopt_compression 将 13.68 MB 无损压缩至 2.71 MB，完整保留 29 组语义部件节点，并在 Three.js 3D 展厅内置 1.60 MB 原版素模一键切换对比。',
      btnOpenCodexPelican: '进入 3D 展厅对比 PBR 与灰模 →',
      noteCodexCompare: '支持在 3D 展厅一键切换 PBR 精修成品与 Codex 原版灰模',
      pVesperHoverTitle: '《Vesper 机械骑士 & 科幻双叉悬浮摩托》— 航天珠光陶瓷清漆、碳纤维车架与三模型交互套件',
      pVesperHoverSummary:
        '整合 Codex 科幻悬浮摩托（217K 面）、Vesper 独立机械骑士（280K 面）与未来骑乘总成（498K 面），在 G4 Blender 5.2 上升级为航天珠光白双层清漆、CNC 拉丝铝锻件、2x2 斜纹碳纤维骨架、烟熏蓝宝石风挡与冰蓝 LED 光学灯条，实现全套三模型加原版白灰模同台交互展示。',
      vhCap1: '未来骑乘总成 3/4 主视觉',
      vhCap2: 'Vesper 机械骑士独立站姿棚拍',
      vhCap3: '双叉悬浮摩托独立车体棚拍',
      vhCap4: '三视图定妆照与尾部双推进喷管',
      pVesperHoverPt1:
        '三套独立 .blend 工程加灰模对照在 G4 Blender 5.2 常驻极速渲染器内零冷启动连续跑完，全部 6 张高精 Cycles OptiX 棚拍图与 4 组 GLB 总耗时仅 15.0 秒。',
      pVesperHoverPt2:
        '全系列经 gltfpack Meshopt 极致压缩（独立车体 1.76 MB、骑士 2.31 MB、骑乘总成 4.00 MB、原版灰模 2.61 MB），浏览器秒开 360° 实时审查。',
      btnOpenVesperHover: '进入 3D 展厅体验骑士、悬浮车与灰模 →',
      noteVesperHover: '支持随时切换未来骑乘 PBR、独立骑士、独立悬浮车与原版白灰模',
      pCruiserTitle: '《复古 V-Twin 重型巡航摩托》— 494K 灰模到牛血红清漆 & 镜面镀铬汽车级 PBR 重塑',
      pCruiserSummary:
        '将 Codex 486 部件、494K 三角面复古巡航摩托纯灰模重塑为展厅级汽车写实 PBR：深酒红金属清漆油箱与挡泥板、镜面镀铬双排气与倒立前叉、喷砂铸铝双缸散热鳍片、干邑棕荔枝纹鞍座、硫化橡胶胎纹与暖光卤素大灯，在 G4 Blender 5.2 Cycles OptiX 上完成全视角棚拍。',
      crCap1: '汽车影棚 3/4 主视觉（Cycles OptiX）',
      crCap2: 'V-Twin 风冷双缸引擎与镀铬排气微距',
      crCap3: '镀铬圆灯、牛血红油箱与车把特写',
      crCap4: '三视图定妆照（正视 / 左侧 / 后视）',
      pCruiserPt1:
        '覆盖全部 11 组语义汽车材质槽（并对双边排气总成精准映射镜面镀铬），G4 热驻留守护进程 10.4 秒完渲 6 视角 Cycles OptiX 与双版 GLB。',
      pCruiserPt2:
        'gltfpack Meshopt 将 14.87 MB PBR 模型压缩至 3.69 MB（体积立减 75.2%），同展厅保留 2.37 MB 原版纯灰模供直观对比工业倒角与镀铬反射。',
      btnOpenCruiser: '进入 3D 展厅对比巡航摩托 PBR 与灰模 →',
      pCodexAstartesTitle: '《战锤星际战士 · Astartes》— 621K 灰模精雕到极限战士钴蓝陶钢 & 帝国金 PBR 重塑',
      pCodexAstartesSummary:
        '2.55 米高、621K 三角面战锤星际战士纯灰模精雕，在 G4 Blender 5.2 上赋予极限战士马库拉格战损微划痕钴蓝陶钢装甲、锻打做旧帝国金肩边与浮雕（胸前翼骨徽、月桂花环肩甲、腰带与背包骸骨）、AgX 校准深红发光目镜、哑光棱纹内衬与羊皮纸纯洁印记。',
      astCap1: '极限战士全身 3/4 主视觉',
      astCap2: '头盔炽红目镜、胸前翼骨与纯洁印记微距',
      astCap3: '背部动力背包喷口与月桂花环肩甲微距',
      astCap4: '三视图定妆照（正面 / 侧面 / 背面）',
      pCodexAstartesPt1:
        '完整映射全角色 1,042 个子部件与 8 组语义 PBR 材质槽（微划痕战损陶钢 + 锻打帝国金 + 炽红发光护目镜），6 视角 Cycles OptiX 在 G4 上 18.4 秒极速出图。',
      pCodexAstartesPt2:
        '经 gltfpack Meshopt 由 21.21 MB 压缩至 5.38 MB（节省 74.6%），同展厅保留 3.55 MB 原版纯灰模对照雕刻浮雕与盔甲体块。',
      btnOpenCodexAstartes: '进入 3D 展厅对比星际战士 PBR 与灰模 →',
      pVesperErasTitle: '《Vesper 四时代演变 · 蒸汽 / 内燃 / 赛博》— 160 万面跨时代材质美学与棚拍系列',
      pVesperErasSummary:
        '围绕 Vesper 机械骑士与座驾打造的三时代演变合集（累计 160 万三角面、2,470+ 机械部件）：维多利亚英国赛车绿烤漆配锻打黄铜/紫铜锅炉（蒸汽时代）、象牙奶白配绯红金属清漆与不锈钢双排气（内燃咖啡赛车时代）、暗钛碳纤维配电光冰蓝无毂轮与玫红脉冲灯（赛博时代），在 G4 Blender 5.2 热驻留渲染器 20.4 秒全量出片。',
      veCap1: 'Era 03 · 赛博无毂环轮霓虹主视觉',
      veCap2: 'Era 01 · 维多利亚蒸汽黄铜与绿漆',
      veCap3: 'Era 02 · 复古内燃咖啡赛车主视觉',
      veCap4: '三时代正交侧视对比定妆表',
      pVesperErasPt1:
        '按时代定制专属影棚布光与 PBR 材质体系（锻打黄铜做旧、复古烤漆清漆、赛博双色霓虹地面反射），单次 20.4 秒完成全部三时代 Cycles OptiX 渲染与导出。',
      pVesperErasPt2:
        '三时代 PBR 总成（各 4.22–4.27 MB）加赛博原版灰模对照（2.87 MB）全数经 gltfpack Meshopt 压缩，在 3D 展厅单项目内无缝一键切换。',
      btnOpenVesperEras: '进入 3D 展厅畅游三时代与灰模 →',
      noteVesperEras: '支持在 3D 展厅一键切换蒸汽、内燃、赛博 PBR 与灰模对照',
      pFenrisianTitle: '《芬里斯苍狼无畏重装机甲》— 狼皮次级骨骼绑定、4 段 NLA 动作与云端 Cycles OptiX 渲染',
      pFenrisianSummary:
        '3.20 米级芬里斯苍狼无畏重装机甲：全程以 Blender 4.5 Python（bpy）程序化精雕（224,438 三角面 / 12 套写实 PBR 材质含冰蓝等离子自发光 glow_frost_cyan、风化灰蓝陶瓷甲、干爽粗粝狼皮与北欧符文铜金），完成 30 根骨骼蒙皮绑定（30 组语义 SkinnedMesh 总成，23.51 MB）与 4 段带背部狼皮披风柔性摆动的无缝循环 NLA 动作，在 Google Colab G4（RTX PRO 6000 Blackwell）完成 160 采样 Cycles OptiX 渲染。',
      fenrisianCap1: '英雄 3/4 主视觉（1080p · 160 采样）',
      fenrisianCap2: '胸前巨狼首、六牙项链与冰蓝眼微距',
      fenrisianCap3: '背部 16 叶冰蓝等离子反应炉与黄肩甲微距',
      fenrisianCap4: '三视图定妆照（正面 / 侧面 / 背面）',
      pFenrisianPt1:
        '全视角锁定真实 3D 左右手性：右肩（-X，正视图左侧）配备暗红黑锯齿肩甲、战利咆哮狼首、背部层叠狼皮长披风与连续斜挎皮带三牙坠绳；左肩（+X）配备琥珀黄底黑狼头肩甲。胸前立体巨狼首与六牙项圈、冰蓝护目眼、背部 16 叶冰蓝涡轮反应炉、北欧编织金边、罗盘膝章与胫甲狼首浮雕（精确 3.2000 m 身高、Y = 0.0000 m 平底接地）。',
      pFenrisianPt2:
        '30 骨 glTF 2.0 蒙皮含 2 根披风次级柔性骨骼（Pelt_Cloak_Upper/Lower），驱动 4 段零接缝循环动作（苍狼警戒 4.0s、狼群行军 3.0s、冰牙撕裂 3.6s、全父誓言 3.33s；0.00mm/0.000°），展厅内置 Three.js AnimationMixer 实时播放、时间轴拖拽、静止原姿复位、蒙皮安全爆炸拆解，并保留 v1 静态基线（19.41 MB）同台对照。',
      btnOpenFenrisian3d: '进入 3D 展厅预览苍狼动作 →',
      noteFenrisian3d: '支持 4 段动作与狼皮披风随动摆动、时间轴拖拽及 30 部件爆炸拆解',
      pDreadnoughtTitle: '《圣龛无畏重装机甲》— 哥特式圣龛机甲程序化精雕、骨骼蒙皮、4 段 NLA 动作与云端 Cycles OptiX 渲染',
      pDreadnoughtSummary:
        '3.20 米级哥特工业风圣龛无畏重装机甲：全程以 Blender 4.5 Python（bpy）程序化构建（213,128 三角面 / 12 套写实 PBR 材质含 ORM、OpenGL +Y 法线、AO 与自发光），完成 28 根骨骼蒙皮绑定（29 组语义 SkinnedMesh 总成，23.68 MB）与 4 段无缝循环 NLA 动作（待机警戒 4.0s、重装行军 3.0s、铁拳重击 3.6s、圣龛宣誓 3.33s），在 Google Colab G4（RTX PRO 6000 Blackwell）完成 160 采样 Cycles OptiX 渲染。',
      dreadnoughtCap1: '英雄 3/4 主视觉（1080p · 160 采样）',
      dreadnoughtCap2: '圣龛胸甲三联拱与头盔橙眼微距',
      dreadnoughtCap3: '背部十二辐骸骨反应炉与双烟囱微距',
      dreadnoughtCap4: '三视图定妆照（正面 / 侧面 / 背面）',
      pDreadnoughtPt1:
        '圣龛三联拱胸甲与嵌灯头盔、斜条纹圣徒龛巨型肩甲配背面彩色花窗、背部十二辐炽橙骸骨反应炉与双排气管、双膝骸骨圆章及肘踝液压连杆（精确 3.2000 m 身高、Y = 0.0000 m 平底接地）。',
      pDreadnoughtPt2:
        '28 骨原生 glTF 2.0 蒙皮驱动 4 段零接缝循环动作（0.00mm/0.000°），展厅内置 Three.js AnimationMixer 实时播放、时间轴拖拽、倍速切换、静止原姿复位、蒙皮安全爆炸拆解与随动线框叠加，并保留 v1 静态基线（20.02 MB）同台对照。',
      btnOpenDreadnought3d: '进入 3D 展厅预览骨骼动作 →',
      noteDreadnought3d: '支持 4 段动作实时播放、时间轴拖拽、随动线框与爆炸拆解',
      pAviatorTitle: '《飞行员机车大白鹈鹕 · v6 终版》— 三视图精雕、243 片独立羽片与多版本演进对比',
      pAviatorSummary:
        '严格对照三视图参考精修的 v6 终版飞行员机车大白鹈鹕（44,020 三角面 / 3.88 MiB / 14 张内嵌 PBR 贴图 / 243 片独立 3D 羽片）：收拢双眼重塑眼睑与额头弧度、圆润喙脊与皱褶金橙喉囊、腿根短羽，以及贴体做旧荔枝纹机车皮马甲与真 3D 拉链按扣，精确接地 0.000 m；同展厅完整保留 v6 灰模、v2（151K 面）与 v1（182K 面）历史版本。',
      aviatorCap1: 'v6 全身 3/4 主视觉（Cycles OptiX）',
      aviatorCap2: 'v6 头部肖像：飞行帽、护目镜与喉囊',
      aviatorCap3: 'v6 皮甲微距：大翻领、3D 拉链与叠羽',
      aviatorCap4: 'v6 三视图定妆照（正面 / 侧面 / 背面）',
      pAviatorPt1:
        '全面重构 v6 形体与穿戴细节：243 片独立飞羽/覆羽/尾羽与腿根短羽贴合收翼曲面，圆润粉橙长喙与下垂皱褶喉囊，做旧荔枝纹皮马甲配光滑椭圆袖窿、缺口大翻领、斜插袋、背面 V 型肩轭与真 3D 拉链，共 7 组语义爆炸拆解。',
      pAviatorPt2:
        '通过零退化三角面 glTF 导出校验（44,020 tris / 14 内嵌贴图 / 3.88 MiB PBR + 1.04 MiB 灰模），同时保留历史 v2（17.50 MB）与 v1（20.34 MB）在 3D 展厅供一键切换回顾演进。',
      btnOpenAviator3d: '进入 3D 展厅赏析飞行员鹈鹕 v6 →',
      noteAviator3d: '支持一键切换 v6 PBR、v6 灰模、v2 与 v1 历史版本及 7 组爆炸拆解',
      pTruckTitle: '《重型越野运输车 6×6》— 装甲货厢、三桥全时越野胎与 Blender 5.2 Cycles OptiX',
      pTruckSummary:
        '短款 6×6 重型越野运输车（10.79 × 2.92 × 3.89 m，高位排气管顶 4.02 m）：基于 Blender 5.2.6 LTS 构建，含 155,336 三角面、127 组模块化网格、32 张内嵌 WebP PBR 贴图、哑光黑战损装甲与四面正向不镜像骷髅水渍徽标，六只行星轮毂泥地胎精确接地 Z = 0.000 m。',
      truckCap1: '英雄 3/4 主视觉（Blender 5.2 OptiX）',
      truckCap2: '6 联局部装配与骷髅徽标微距',
      truckCap3: '5 视图正交定妆照（左/右/前/后/顶）',
      truckCap4: '参考图 / 3D 渲染 / 边缘叠加校准',
      pTruckPt1:
        '通过 24/24 自动化 GLB 质检门禁（0 警告 / 0 失败）：三围尺寸误差 ≤0.7%、127/127 网格具完整 UV 与法线、六胎接地误差 0.000 m、后双桥胎间净距 0.281 m。',
      pTruckPt2:
        '经 gltfpack Meshopt + WebP 从 41.57 MB 压缩至 5.69 MB PBR（另附 1.06 MB 原版灰模对照），在 3D 展厅秒开 360° 实时检视车厢、悬架与徽标。',
      btnOpenTruck3d: '进入 3D 展厅对比 6×6 越野车 PBR 与灰模 →',
      noteTruck3d: '支持切换 6×6 PBR 与灰模拓扑对照及 5 组机位预设',
      pUltraTitle: '《极限战士 · 原铸星际战士 Mk X》— 21 骨 3 动作绑定与 Fast52 混合管线基线',
      pUltraSummary:
        '2.50 米级极限战士原铸星际战士 Mk X 动力甲：21 根 glTF 2.0 骨骼驱动 3 段无缝循环 NLA 动作（警戒待机、战术行军、举拳敬礼）。展厅同台收录精修 Art v2 版（160,225 三角面 / 9 组 Ultra_* 语义部件 / 2.62 MB）与 Blender 5.2 + Hunyuan3D + build123d 极速混合管线基线 Fast52（239,891 三角面 / 1.62 MB）。',
      ultraCap1: '全身 3/4 主视觉（Blender 5.2 OptiX）',
      ultraCap2: '头盔目镜、金色翼骨胸徽与肩甲微距',
      ultraCap3: '背部动力背包与重甲后背 3/4 视角',
      ultraCap4: '三视图正交定妆照（正 / 左 Ω / 背）',
      pUltraPt1:
        'Art v2 精修版优化头盔眉弓与格栅、立体锻造帝国金翼骨胸徽、左肩 Ω 战团徽记与右肩战术箭头及背部 Mk X 动力包，9 组 Ultra_* 部件支持爆炸拆解与 21 骨动作播放。',
      pUltraPt2:
        '同项目内置 Fast52 混合管线基线（Blender 5.2 热驻留 + Hunyuan3D-2 + build123d 参数化装甲，WebP + Meshopt 压至 1.62 MB），供随时切换对比两种建模路线。',
      btnOpenUltra3d: '进入 3D 展厅预览 21 骨动作 →',
      noteUltra3d: '支持播放 3 段无缝动作并切换 Art v2 与 Fast52 基线',
      pCrimsonTitle: '《猩红先锋》— 2.06 m 重装动力甲战士、4.45 m 悬浮战车与 2-Bone IK 骑乘套件',
      pCrimsonSummary:
        '四模型科幻重装组合：战损猩红动力甲战士（2.06 m / 183,736 三角面 / 20 组 Mecha_* 部件）与双巨型涡轮悬浮战车（4.45 m / 16 组 Bike_* 部件），完整交付骑乘态、人车并立展台、独立悬浮战车与独立战士四套模型；经 gltfpack (-vtf) + WebP + Meshopt 由 84.3 MiB 压缩至合计 12.99 MB。',
      crimsonCap1: '2-Bone IK 精确骑乘总成主图',
      crimsonCap2: '人车并立等比例展台主图',
      crimsonCap3: '4.45 m 悬浮战车独立车体',
      crimsonCap4: '重装动力甲战士三视图定妆照',
      pCrimsonPt1:
        '刚体 2-Bone IK 精确骑乘贴合（握把误差 0.000 m）：双靴平踏装甲踏板、盆骨稳坐横纹皮座、双拳紧锁车把、背部双涡喷零穿模越过靠背与尾翼。',
      pCrimsonPt2:
        '全部 4 组 GLB 启用 gltfpack -vtf 浮点 UV 压缩（零纹理扭曲警告）+ WebP + Meshopt（骑乘 3.85 MB / 并立 3.84 MB / 战车 2.68 MB / 战士 2.62 MB），完整保留 8 组特写机位与 36 部件爆炸拆解。',
      btnOpenCrimson3d: '进入 3D 展厅体验全部 4 套猩红模型 →',
      noteCrimson3d: '支持切换骑乘、并立、悬浮战车与战士及 8 组特写预设',
      pPowerTitle: '四级电力交易员全栈实操仿真与市场出清验算系统',
      pPowerSummary:
        '约 7 天从零构建并部署至 Linux 服务器（Nginx + systemd）的零外部依赖 Python + SQLite 全栈系统。覆盖电力市场中长期/现货核心出清与结算验算，并完成开源 ETS 交易模拟器（Spring Boot + Redis + Vue 3）考纲本地化改造。',
      pPowerPt1:
        '实现售电准入与履约保函验算、中长期双边协商分时分解、集中竞价统一边际出清（MCP）/ 高低匹配、月内滚动撮合、日前现货 24 点出清及偏差考核六步结算交互沙盘。',
      pPowerPt2:
        '清洗去重 1,163 道结构化理论题库入库 SQLite；在 ETS 模拟盘中校准燃煤基准价 ±20% 限价与月度 ±2% 免考核红线，修复日前现货 24 点电量分摊尾差不守恒缺陷。',
      btnOpenPower: '打开线上仿真系统 ↗',
      notePower: '访客体验代号：f（独立存档体验空间）',
      pGameTitle: '独立游戏《人生卡牌》— 系统/数值架构、Python 概率闭合验算与 Unity/HTML5 原型',
      pGameSummary:
        '以都市打工人 22 至 62 岁固定 40 年（480 个月）硬寿命预算为核心约束的卡牌模拟系统。完成 v1.0 数值策划案与 Python 全周期基线模拟验算，并落地免后端 HTML5 可玩循环与 Unity 2022.3 LTS（C#）数据/逻辑/表现三层工程骨架。',
      pGamePt1:
        '设计 8 属性三路乘法派生体系、46+25 张 R1–R6 卡池、32 条互斥词条、60% 底价集市议价机制，以及 6 件“以剩余月份寿命直接标价”的传家宝流派。',
      pGamePt2:
        '编写 Python 校验脚本（validate_cards.py）对抽卡概率分布、第 5 槽 R4 保底机制及 480 个月成长经济曲线进行闭合模拟验算。',
      skillsKicker: '工程能力与履历',
      skillsTitle: '技术栈与背景',
      cardStackTitle: '核心技术栈',
      sg1: 'AI 工程与云端自动化',
      sg2: '3D 图形、WebGL 与音视频管线',
      sg3: 'Web 全栈、数据与数值建模',
      cardExpTitle: '教育与实践经历',
      expEduRole: '辽宁工程技术大学 — 数学与应用数学 · 理学学士（本科）',
      expEduDesc:
        '主修数学分析、高等代数、概率论、数据结构、数据库原理、机器学习集中实战、数据挖掘与 Python 科学计算。',
      expNeusoftRole: '沈阳东软集团 — 前端开发实习生（HTML5 / Vue）',
      expNeusoftDesc:
        '使用 HTML5、Vue 与 uni-app 参与医疗类小程序前端页面开发，完成基础页面结构搭建与交互功能联调。',
      expCertRole: '职业资格与领域实践',
      expCertDesc:
        '持有四级电力交易员（中级工）职业技能等级证书；具备连续竞价盘口风控纪律与电力市场结算规则实战经验。',
      thesisSummary: '学术与数学基础 · 本科毕业论文《基于小波神经网络的股市预测》',
      thesisToggle: '展开 / 收起',
      thesisDesc:
        '辽宁工程技术大学数学与应用数学本科毕业论文。针对金融时间序列高噪声与非平稳特性，先采用小波变换进行多尺度分解与软阈值去噪预处理，再结合神经网络建立非线性序列预测模型，有效提升预测稳定性。',
      footerCopy: '© 2026 万里洋 (Liyang Wan). 基于原生 HTML / CSS / JavaScript 与 Three.js 构建。'
    }
  };

  const TRACK_ORDER = {
    ai: ['infra', 'heavy-offroad-truck-6x6', 'codex-pelican-aviator', 'vesper-hoverbike', 'codex-cruiser', 'codex-astartes', 'ultramarine-primaris', 'vesper-eras', 'fenrisian-dreadnought', 'reliquary-dreadnought', 'pelican-aviator', 'crimson-vanguard', 'pelican', 'webgl', 'mv', 'power', 'game'],
    power: ['power', 'infra', 'heavy-offroad-truck-6x6', 'codex-pelican-aviator', 'vesper-hoverbike', 'codex-cruiser', 'codex-astartes', 'ultramarine-primaris', 'vesper-eras', 'fenrisian-dreadnought', 'reliquary-dreadnought', 'pelican-aviator', 'crimson-vanguard', 'pelican', 'webgl', 'mv', 'game'],
    game: ['game', 'heavy-offroad-truck-6x6', 'codex-pelican-aviator', 'vesper-hoverbike', 'codex-cruiser', 'codex-astartes', 'ultramarine-primaris', 'vesper-eras', 'fenrisian-dreadnought', 'reliquary-dreadnought', 'pelican-aviator', 'crimson-vanguard', 'pelican', 'mv', 'power', 'webgl', 'infra']
  };

  const TRACK_FEATURED = {
    ai: 'infra',
    power: 'power',
    game: 'game'
  };

  const params = new URLSearchParams(window.location.search);

  function detectInitialLang() {
    const q = params.get('lang');
    if (q === 'en' || q === 'zh') return q;
    const saved = window.localStorage.getItem('portfolio_lang');
    if (saved === 'en' || saved === 'zh') return saved;
    const navLang = (navigator.language || 'en').toLowerCase();
    return navLang.startsWith('zh') ? 'zh' : 'en';
  }

  function detectInitialTrack() {
    const q = params.get('track');
    return TRACK_ORDER[q] ? q : 'ai';
  }

  let currentLang = detectInitialLang();
  let currentTrack = detectInitialTrack();

  const langBtn = document.getElementById('lang-toggle');
  const trackBtns = Array.from(document.querySelectorAll('.track-btn'));
  const projectsList = document.getElementById('projects-list');
  const trackHint = document.getElementById('track-hint');
  const thesisCard = document.getElementById('thesis-card');

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const dict = TRANSLATIONS[lang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    langBtn.textContent = lang === 'zh' ? 'Switch to EN' : '切换中文';
    updateTrackHint();
    window.localStorage.setItem('portfolio_lang', lang);
  }

  function updateTrackHint() {
    const dict = TRANSLATIONS[currentLang];
    const hintKey =
      currentTrack === 'power' ? 'hintPower' : currentTrack === 'game' ? 'hintGame' : 'hintAi';
    trackHint.textContent = dict[hintKey];
  }

  function applyTrack(track, updateUrl) {
    currentTrack = TRACK_ORDER[track] ? track : 'ai';
    const order = TRACK_ORDER[currentTrack];
    const featuredKey = TRACK_FEATURED[currentTrack];

    const cardsByKey = {};
    Array.from(projectsList.children).forEach((card) => {
      cardsByKey[card.getAttribute('data-project')] = card;
    });

    order.forEach((key) => {
      const card = cardsByKey[key];
      if (!card) return;
      const isFeatured = key === featuredKey;
      card.classList.toggle('featured', isFeatured);
      const badge = card.querySelector('[data-role="rank-badge"]');
      if (badge) {
        badge.classList.toggle('badge-featured', isFeatured);
      }
      projectsList.appendChild(card);
    });

    trackBtns.forEach((btn) => {
      const active = btn.getAttribute('data-track') === currentTrack;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (thesisCard) {
      thesisCard.open = currentTrack === 'power';
    }

    updateTrackHint();

    if (updateUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('track', currentTrack);
      window.history.replaceState({}, '', url.toString());
    }
  }

  langBtn.addEventListener('click', () => {
    const next = currentLang === 'en' ? 'zh' : 'en';
    applyLanguage(next);
    if (window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url.toString());
    }
  });

  trackBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyTrack(btn.getAttribute('data-track'), true);
    });
  });

  // Lightbox viewer for contact sheets
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Preview';
    lightboxCaption.textContent = caption || '';
    lightbox.classList.add('open');
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightboxImg.src = '';
  }

  document.querySelectorAll('[data-lightbox]').forEach((item) => {
    item.addEventListener('click', () => {
      openLightbox(item.getAttribute('data-lightbox'), item.getAttribute('data-caption'));
    });
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });

  // Initialize
  applyLanguage(currentLang);
  applyTrack(currentTrack, false);
})();
