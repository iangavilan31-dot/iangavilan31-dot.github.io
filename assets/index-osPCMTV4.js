(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))r(t);new MutationObserver(t=>{for(const o of t)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function a(t){const o={};return t.integrity&&(o.integrity=t.integrity),t.referrerPolicy&&(o.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?o.credentials="include":t.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(t){if(t.ep)return;t.ep=!0;const o=a(t);fetch(t.href,o)}})();const i=e=>String(e).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;"),P=e=>String(e).padStart(2,"0"),G=e=>"0:"+P(Math.round(e.reel.duration));function C(e){return`<video controls playsinline preload="none" poster="${i(e.videoPoster||e.image)}" aria-label="${i(e.title)} gameplay" src="${i(e.video)}"></video>
  <div class="meta"><span class="label">${i(e.status)} · ${G(e)}${e.audio?" · Sound":" · Silent"}</span><a href="./making/${e.id}/">Build notes <i class="diag" aria-hidden="true"></i></a></div>
  <h3>${i(e.title)}</h3><p>${i(e.summary)}</p>
  <div class="actions">${e.url?`<a href="${i(e.url)}">${e.url.endsWith(".zip")?"Download for Windows ↓":"Play in browser"}</a>`:""}<a href="${e.video}">Open video <i class="diag" aria-hidden="true"></i></a></div>`}function $(e){const n=Array.isArray(e.detail)?e.detail:[e.detail],a=[e.url&&[e.url,e.url.endsWith(".zip")?"Windows download ↓":e.category==="Games"?"Play in browser":"Open project"],["spectral","concrete-dreams","ember"].includes(e.id)&&["./projects/ember/?piece=sundown","Follow Sundown"],e.category==="Games"&&["./making/"+e.id+"/","Build notes"],e.sourceUrl&&[e.sourceUrl,"Source code"]].filter(Boolean);return`<h2 id="detail-title">${i(e.title)}</h2>
   <div class="label">${i([e.status,...e.tags].join(" · "))}</div>
   <div class="actions">${a.map(([r,t])=>`<a href="${i(r)}">${t}</a>`).join("")}</div>
   ${e.video?C(e).split("</video>")[0]+"</video>":e.image?`<img src="${i(e.image)}" alt="${i(e.title)} preview">`:""}
   <p>${i(e.summary)}</p>
   ${n.filter(Boolean).map(r=>`<p>${i(r)}</p>`).join("")}`}const M=`[
  {
    "id": "off-the-page",
    "title": "Off the Page",
    "category": "Web",
    "summary": "What happened to improvisation in classical music? Follow a thread from Bach’s fugue at the Prussian court to a solo by John Coltrane.",
    "status": "Live demo",
    "url": "./projects/off-the-page/",
    "downloadUrl": "",
    "sourceUrl": "https://github.com/iangavilan31-dot/off-the-page",
    "image": "./assets/project-off-the-page.jpg",
    "tags": [
      "GSAP",
      "Audio",
      "Music history"
    ],
    "featured": true,
    "detail": [
      "I paired portraits with short recordings and put the historical details on flip cards. You can listen to a passage before reading the argument about it.",
      "Open the chapter list and jump from Bach to Louis Armstrong. Each recording starts on request."
    ],
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null,
    "discipline": "Interactive essay",
    "hover": "./assets/off-the-page-bach.webp"
  },
  {
    "id": "afterimage",
    "title": "Afterimage",
    "category": "Creative",
    "summary": "Drag a marble head apart, then see how the same movement changes a field of type.",
    "status": "Live demo",
    "url": "./projects/afterimage/",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-afterimage.png",
    "tags": [
      "Canvas",
      "Interactive art"
    ],
    "featured": true,
    "detail": [
      "The archive room breaks a portrait into small pieces. Each piece has a place to return to, so a visitor can take the image apart repeatedly. The other rooms use sound and movement.",
      "Try Collage and Type on the same portrait. Shift and the arrow keys move between rooms."
    ],
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null,
    "discipline": "Digital exhibition"
  },
  {
    "id": "gradus",
    "title": "Gradus",
    "category": "Apps",
    "summary": "A practice tool for viola. It checks whether I played the right note, how far it was from pitch and when I came in.",
    "status": "Live demo",
    "url": "./projects/gradus/",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-gradus-test.webp",
    "tags": [
      "Music",
      "Pitch detection"
    ],
    "featured": true,
    "detail": [
      "A scale can sound uneven for several reasons. Gradus tracks pitch with the YIN algorithm, detects attacks, then aligns played notes with the written passage. This keeps one missed note from throwing off the rest of the comparison.",
      "Try the eight-note pitch test without a microphone. Then change the tuning reference or build a tempo ladder for your own passage."
    ],
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null,
    "discipline": "Audio engineering"
  },
  {
    "id": "the-red-archive",
    "title": "The Red Archive",
    "category": "Web",
    "summary": "What makes a claim convincing? Search a collection of clippings on philosophy, myth and rumor, then test a claim against its sources.",
    "status": "Live demo",
    "url": "https://iangavilan31-dot.github.io/the-red-archive/",
    "downloadUrl": "",
    "sourceUrl": "https://github.com/iangavilan31-dot/the-red-archive",
    "image": "./assets/project-the-red-archive.jpg",
    "tags": [
      "Interactive museum",
      "TypeScript"
    ],
    "featured": true,
    "detail": [
      "Each clipping distinguishes the historical record from an interpretation or disputed attribution. The search covers the text, the quotations and their sources.",
      "Search for Jung, then filter by Documented. In The Rumor, pin evidence to see how the case changes."
    ],
    "mascot": "./assets/mascot-archive.png",
    "mascotSheet": "./assets/mascot-archive-sheet.png",
    "video": "",
    "comparison": null,
    "discipline": "Interactive museum"
  },
  {
    "id": "icarvs",
    "title": "ICARVS",
    "category": "Creative",
    "summary": "A single figure changes from flesh to marble to wire. The sun stays put as the wings break into points.",
    "status": "Live demo",
    "url": "./projects/icarvs/",
    "downloadUrl": "",
    "sourceUrl": "https://github.com/iangavilan31-dot/icarvs",
    "image": "./assets/project-icarvs.png",
    "tags": [
      "Three.js",
      "Vertex shaders",
      "Particles"
    ],
    "featured": true,
    "detail": [
      "The renderer samples four image plates on a shared grid. The same particles change color and depth through each transition, so the outlines of individual feathers survive the change in material.",
      "Scroll slowly or step through the five states with the arrow keys."
    ],
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null,
    "discipline": "WebGL study"
  },
  {
    "id": "theory-studio",
    "title": "Theory Studio",
    "category": "Apps",
    "summary": "One bass line can support several harmonizations. Compare the voices and trace a rule violation to the notes that caused it.",
    "status": "Live demo",
    "url": "./projects/theory-studio/",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-theory-studio.jpg",
    "tags": [
      "Music notation",
      "TypeScript",
      "Voice leading"
    ],
    "featured": true,
    "detail": [
      "The score editor keeps each pitch, figure and duration editable. You can test how changing an inversion affects the four parts, then compare different rules for the same passage.",
      "Choose Figured bass, then Realize & check. Compare the eight solutions for the example in C major. Photo entry is manual in the browser."
    ],
    "mascot": "./assets/mascot-music.png",
    "mascotSheet": "./assets/mascot-music-sheet.png",
    "video": "",
    "comparison": null,
    "discipline": "Music software"
  },
  {
    "id": "mudwater-shift",
    "title": "Mudwater Shift",
    "category": "Games",
    "status": "In development",
    "url": "",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/reel-posters/mudwater.jpg",
    "videoPoster": "./assets/reel-posters/mudwater.jpg",
    "tags": [
      "Godot",
      "Co-op",
      "First person"
    ],
    "video": "./assets/videos/reels/mudwater.mp4",
    "audio": true,
    "reel": {
      "duration": 17.9,
      "chapters": [
        {
          "time": 0,
          "title": "The cast",
          "description": "A lantern lights the boat as the line goes out across the channel."
        },
        {
          "time": 7.7,
          "title": "First breach",
          "description": "An animal breaks the surface beyond the bow."
        },
        {
          "time": 12.1,
          "title": "The net",
          "description": "The view swings toward the crew. The animal resurfaces beside the net."
        }
      ]
    },
    "summary": "A fishing game in development. Watch for the splash beyond the bow, then look beside the net.",
    "featured": false,
    "detail": ""
  },
  {
    "id": "impossible-lab",
    "title": "Impossible Lab",
    "category": "Games",
    "summary": "Carry discoveries between four linked worlds. A device that works in one room can change the rules in another.",
    "status": "Live demo",
    "url": "./projects/impossible-lab/",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/reel-posters/impossible-lab-materials.jpg",
    "tags": [
      "WebGL",
      "Puzzle game"
    ],
    "featured": false,
    "detail": "",
    "mascot": "./assets/mascot-frog.png",
    "mascotSheet": "./assets/mascot-frog-sheet.png",
    "video": "./assets/videos/reels/impossible-lab-material-reel.mp4",
    "comparison": {
      "before": "./assets/lab-lighting-before.jpg",
      "after": "./assets/lab-lighting-after.jpg",
      "beforeLabel": "Earlier lighting",
      "afterLabel": "Current lighting",
      "caption": "The atrium from the same starting viewpoint. Rounded edges, brushed metal, layered trim and a cooler rim light give the machinery more depth. The reactor rings continue to animate between captures."
    },
    "videoPoster": "./assets/reel-posters/impossible-lab-materials.jpg",
    "reel": {
      "duration": 20,
      "chapters": [
        {
          "time": 0,
          "title": "The atrium",
          "description": "The reactor, specimen chambers and Dr. Vell in the newly lit laboratory."
        },
        {
          "time": 4,
          "title": "Research printworks",
          "description": "The articulated ink specimen moves through a graphic, outlined printworks."
        },
        {
          "time": 8,
          "title": "Bioglass",
          "description": "A living glass colony, reflective plinth and iridescent specimen vessels."
        },
        {
          "time": 12,
          "title": "The Clay Cosmos",
          "description": "Soft clay shapes and a warm sculptural garden with fingerprint texture."
        },
        {
          "time": 16,
          "title": "Rogue Action",
          "description": "The containment specimen moves inside a comic-style mechanical chamber."
        }
      ]
    }
  },
  {
    "id": "croakdown-native",
    "title": "CRACKDOWN",
    "category": "Games",
    "summary": "Two frogs share a shrinking margin for error. Stay close enough to revive your partner between waves.",
    "status": "Native prototype",
    "url": "",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-croakdown-native.jpg",
    "tags": [
      "Godot",
      "Co-op"
    ],
    "featured": false,
    "detail": "",
    "mascot": "",
    "mascotSheet": "",
    "video": "./assets/videos/reels/croakdown-native-reel.mp4",
    "comparison": null,
    "videoPoster": "./assets/reel-posters/croakdown-native-poster.jpg",
    "reel": {
      "duration": 11.7,
      "chapters": [
        {
          "time": 0,
          "title": "Two frogs, one arena",
          "description": "Moss and Morel share a pond arena while a swarm closes in."
        },
        {
          "time": 3.0,
          "title": "Attack through the swarm",
          "description": "Sword sweeps and tongue-ready indicators remain visible as the enemies close in."
        },
        {
          "time": 7.0,
          "title": "Stay close to revive",
          "description": "One player goes down; the other approaches as the partner revival meter fills."
        }
      ]
    }
  },
  {
    "id": "pocket-gods",
    "title": "Pocket Gods",
    "category": "Games",
    "summary": "Jump between tiny planets and watch the horizon turn under your feet. The Windows prototype also supports local co-op.",
    "status": "Native prototype",
    "url": "./downloads/POCKET-GODS-Windows-Prototype.zip",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-pocket-gods.jpg",
    "tags": [
      "Godot",
      "Windows"
    ],
    "featured": false,
    "detail": "",
    "mascot": "",
    "mascotSheet": "",
    "video": "./assets/videos/reels/pocket-gods-reel.mp4",
    "comparison": null,
    "videoPoster": "./assets/reel-posters/pocket-gods-poster.jpg",
    "reel": {
      "duration": 10.67,
      "chapters": [
        {
          "time": 0,
          "title": "A tiny planetary system",
          "description": "An astronaut boosts past Bloomhaven with Ember Mesa and Prismwild visible beyond."
        },
        {
          "time": 2.9,
          "title": "Crossing between worlds",
          "description": "The camera follows the jetpack flight toward Prismwild while the speed indicator changes."
        },
        {
          "time": 7.4,
          "title": "Steering in flight",
          "description": "The astronaut turns across the cloud-filled sky; the existing flight HUD stays visible."
        }
      ]
    }
  },
  {
    "id": "slime-rangers",
    "title": "Slime Rangers",
    "category": "Games",
    "summary": "Keep the coolant rig online while your crew collects slimes and gets back to the ship.",
    "status": "Native prototype",
    "url": "",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-slime-rangers.jpg",
    "tags": [
      "Godot",
      "Exploration"
    ],
    "featured": false,
    "detail": "",
    "mascot": "",
    "mascotSheet": "",
    "video": "./assets/videos/reels/slime-rangers-reel.mp4",
    "comparison": null,
    "videoPoster": "./assets/reel-posters/slime-rangers-poster.jpg",
    "reel": {
      "duration": 9.87,
      "chapters": [
        {
          "time": 0,
          "title": "Hold the line",
          "description": "Slimes approach through the desert outpost as the first-person blaster engages."
        },
        {
          "time": 1.6,
          "title": "Protect the coolant rig",
          "description": "The view turns toward the circular coolant apparatus and the nearby ship."
        },
        {
          "time": 8.7,
          "title": "Choose a field tech",
          "description": "The footage shows the three upgrade cards, selects Decoy Bloom, and returns to the outpost."
        }
      ]
    }
  },
  {
    "id": "axiom",
    "title": "Axiom",
    "category": "Apps",
    "summary": "Explore a map of 335 math topics. Each connection shows where a prerequisite leads next.",
    "status": "Live demo",
    "url": "./projects/axiom/",
    "downloadUrl": "",
    "sourceUrl": "https://github.com/iangavilan31-dot/axiom",
    "image": "./assets/project-axiom.jpg",
    "tags": [
      "Learning",
      "Canvas"
    ],
    "featured": false,
    "detail": [
      "A flyable chalkboard graph containing 335 topics, 69 mathematicians, 574 prerequisite links and 670 starter problems, plus a 28-skill SAT practice space.",
      "Follow a prerequisite path, open a topic or mathematician, use the timeline, or practice a SAT skill."
    ],
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "afterlives",
    "title": "Afterlives",
    "category": "Creative",
    "summary": "Compare Renaissance paintings, buildings and manuscripts with the ancient ideas their makers borrowed.",
    "status": "Live demo",
    "url": "./projects/afterlives/",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-afterlives.jpg",
    "tags": [
      "History",
      "Interactive story"
    ],
    "featured": false,
    "detail": "In The Body, drag the slider from the Roman sculpture to Botticelli’s Venus. Follow the bend of the free knee and the angle of the shoulders as the medium changes.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "ember",
    "title": "Ember",
    "category": "Creative",
    "summary": "Follow the viola line in two blues scores. Each note lights up as it sounds, alongside the current bar and chord.",
    "status": "Live demo",
    "url": "./projects/ember/",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-ember.png",
    "tags": [
      "Music",
      "Web Audio"
    ],
    "featured": false,
    "detail": [
      "Sundown uses my original score with a generated band arrangement. Ember is a procedurally composed companion piece.",
      "Switch pieces at the top of the screen. In Sundown, jump to Tempo primo at bar 61. The measure display follows the change from 63 to 60 beats per minute."
    ],
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "tactus",
    "title": "Tactus",
    "category": "Apps",
    "summary": "An orchestral excerpt search tool that uses the notes of a passage to track down tempo evidence.",
    "status": "Local project",
    "url": "",
    "downloadUrl": "",
    "sourceUrl": "https://github.com/iangavilan31-dot/tactus",
    "image": "",
    "tags": [
      "Python",
      "Music analysis"
    ],
    "featured": false,
    "detail": "Tactus runs locally. The repository includes setup instructions and the matching pipeline.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "leah-gavilan",
    "title": "Leah Gavilan",
    "category": "Web",
    "summary": "A portfolio for Leah Gavilan’s piano performances, conducting and writing.",
    "status": "Live demo",
    "url": "https://leah-gavilan.pages.dev",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-leah-gavilan.jpg",
    "tags": [
      "Artist website",
      "Vite"
    ],
    "featured": false,
    "detail": "A pianist’s website has to accommodate two very different reading speeds. You can go straight to a performance or settle in with an essay.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "gavika",
    "title": "Gavika",
    "category": "Web",
    "summary": "A web design studio homepage built around a continuous particle sequence.",
    "status": "Live demo",
    "url": "https://gavika.pages.dev",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-gavika.jpg",
    "tags": [
      "WebGL",
      "Studio website"
    ],
    "featured": false,
    "detail": "Watch the outline of the central figure as the page changes sections. Its movement connects the opening image to the studio’s work.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "neighbor-ready",
    "title": "NeighborReady",
    "category": "Apps",
    "summary": "Build a household emergency plan, practice it and keep a copy offline.",
    "status": "Live demo",
    "url": "./projects/neighbor-ready/",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-neighbor-ready.jpg",
    "tags": [
      "Offline",
      "PWA",
      "English / Spanish"
    ],
    "featured": false,
    "detail": [
      "A bilingual student app with household planning, practice exercises and an offline copy.",
      "Use sample household information, build a plan and explore the practice workflow."
    ],
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "holo-atlas",
    "title": "Spyglass",
    "category": "Creative",
    "summary": "Turn street maps into models by lifting individual building footprints into 3D.",
    "status": "Live demo",
    "url": "https://iangavilan31-dot.github.io/holo-atlas/",
    "downloadUrl": "",
    "sourceUrl": "https://github.com/iangavilan31-dot/holo-atlas",
    "image": "./assets/project-holo-atlas.jpg",
    "tags": [
      "Maps",
      "Three.js"
    ],
    "featured": false,
    "detail": "Street maps give each building a footprint. The model lifts those outlines into a streetscape that you can explore from above.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "pane",
    "title": "Pane",
    "category": "Creative",
    "summary": "Look around a virtual room by moving your head or dragging the pointer.",
    "status": "Live demo",
    "url": "./projects/pane/",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-pane.png",
    "tags": [
      "Three.js",
      "Spatial interaction"
    ],
    "featured": false,
    "detail": "The near columns move across the frame faster than the far ones. Try pointer mode to see the effect without enabling your camera.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "the-network",
    "title": "The Network",
    "category": "Apps",
    "summary": "Arrange people, documents and competing claims on an evidence board.",
    "status": "Live demo",
    "url": "https://iangavilan31-dot.github.io/the-network/",
    "downloadUrl": "",
    "sourceUrl": "https://github.com/iangavilan31-dot/the-network",
    "image": "./assets/project-the-network.jpg",
    "tags": [
      "Research",
      "Knowledge graph"
    ],
    "featured": false,
    "detail": "Place two related records beside each other, then follow their connections. Each line marks a relationship worth investigating.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "velour",
    "title": "Velour",
    "category": "Web",
    "summary": "A jazz club seen from the street, the bar and the stage as you scroll.",
    "status": "Live demo",
    "url": "./projects/velour/",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-velour.png",
    "tags": [
      "Music",
      "Scroll experience"
    ],
    "featured": false,
    "detail": "Step inside, then scroll from the street to the stage. The record in the corner switches the music on and off.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "mirefall",
    "title": "Mirefall",
    "category": "Games",
    "summary": "Follow a giant moth through a flooded village in a third-person browser game.",
    "status": "Live demo",
    "url": "./projects/mirefall/",
    "downloadUrl": "",
    "sourceUrl": "https://github.com/iangavilan31-dot/mirefall",
    "image": "./assets/project-mirefall.jpg",
    "tags": [
      "Three.js",
      "Action game"
    ],
    "featured": false,
    "detail": "",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "sable-seas",
    "title": "Sable Seas",
    "category": "Games",
    "summary": "Sail between nine islands in a browser-based pirate sandbox.",
    "status": "Live demo",
    "url": "./projects/sable-seas/",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-sable-seas.jpg",
    "tags": [
      "Three.js",
      "Pirate sandbox"
    ],
    "featured": false,
    "detail": "",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "ink-out",
    "title": "INK/OUT",
    "category": "Games",
    "summary": "Find a route across the rooftops of a city drawn like a comic book.",
    "status": "Live demo",
    "url": "./projects/ink-out/",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-ink-out.jpg",
    "tags": [
      "Three.js",
      "Action game"
    ],
    "featured": false,
    "detail": "",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "umber",
    "title": "Umber Studio",
    "category": "Web",
    "summary": "A studio concept that pairs charcoal typography with a gallery of sample commissions.",
    "status": "Design study",
    "url": "./projects/umber/",
    "downloadUrl": "",
    "sourceUrl": "https://github.com/iangavilan31-dot/umber",
    "image": "./assets/project-umber.jpg",
    "tags": [
      "Next.js",
      "Studio website"
    ],
    "featured": false,
    "detail": "Follow a sample commission from the opening gallery to the project description. The businesses and brief are examples for the design study.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "spectral",
    "title": "Spectral",
    "category": "Creative",
    "summary": "Turn sound into moving rings of light. Switch between three ways to draw the same signal.",
    "status": "Live demo",
    "url": "./projects/spectral/",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-spectral.png",
    "tags": [
      "Audio reactive",
      "Canvas"
    ],
    "featured": false,
    "detail": "Play Sundown and switch from Aurora to Rings during the same phrase. Each view draws a different pattern from the frequencies in the music. The included track works without screen sharing.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "nocturne",
    "title": "Nocturne",
    "category": "Web",
    "summary": "A five-part fashion study of silhouettes, reflections and a shifting strip of light.",
    "status": "Live demo",
    "url": "./projects/nocturne/",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-nocturne.jpg",
    "tags": [
      "Next.js",
      "Motion"
    ],
    "featured": false,
    "detail": "Five short movements follow a single change in lighting. Compare the narrow edge of light in the second movement with the reversal in the fourth.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "blossom-and-blade",
    "title": "Blossom & Blade",
    "category": "Web",
    "summary": "A scrollable gallery of imagined film stills set in feudal Japan.",
    "status": "Live demo",
    "url": "./projects/blossom-and-blade/",
    "downloadUrl": "",
    "sourceUrl": "https://github.com/iangavilan31-dot/blossom-and-blade",
    "image": "./assets/project-blossom-and-blade.jpg",
    "tags": [
      "Next.js",
      "Motion"
    ],
    "featured": false,
    "detail": "Drag across the exhibition to move from dusk to rain to mist. Each scene pairs a still image with a short piece of writing.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "ethan-tajalle-conductor",
    "title": "Ethan Tajalle — concept",
    "category": "Web",
    "summary": "A design study for a conductor’s concert programs and video archive. The programs use sample content.",
    "status": "Design study",
    "url": "./projects/ethan-tajalle-conductor/",
    "downloadUrl": "",
    "sourceUrl": "https://github.com/iangavilan31-dot/ethan-tajalle-conductor",
    "image": "./assets/project-ethan-tajalle-conductor.jpg",
    "tags": [
      "Next.js",
      "Website concept"
    ],
    "featured": false,
    "detail": "Try the program and video sections at phone width. The performance listings are illustrative. This is an independent design concept.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "concrete-dreams",
    "title": "Concrete Dreams",
    "category": "Creative",
    "summary": "A wall paints itself to music. Start with Sundown, then try a different track or let the wall run in silence.",
    "status": "Live demo",
    "url": "./projects/concrete-dreams/",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-concrete-dreams.png",
    "tags": [
      "Interactive art",
      "Canvas"
    ],
    "featured": false,
    "detail": "Start Sundown and listen for the lower instruments. A sudden rise in bass energy triggers extra marks. Tap the wall to hide the controls, then tap again to bring them back.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "main-street-barbershop",
    "title": "Main Street",
    "category": "Web",
    "summary": "A bilingual barbershop concept with a film opening, service menu and booking layout.",
    "status": "Design study",
    "url": "./projects/main-street-barbershop/",
    "downloadUrl": "",
    "sourceUrl": "https://github.com/iangavilan31-dot/main-street-barbershop",
    "image": "./assets/project-main-street-barbershop.jpg",
    "tags": [
      "Business website",
      "React"
    ],
    "featured": false,
    "detail": "Switch between English and Spanish. The order of the services and the booking controls stays the same in both languages.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  },
  {
    "id": "ricardo-barber-shop",
    "title": "Ricardo Barber Shop",
    "category": "Web",
    "summary": "A neighborhood barbershop concept built around walk-in hours and services.",
    "status": "Design study",
    "url": "./projects/ricardo-barber-shop/",
    "downloadUrl": "",
    "sourceUrl": "",
    "image": "./assets/project-ricardo-barber-shop.jpg",
    "tags": [
      "Vite",
      "Business website"
    ],
    "featured": false,
    "detail": "The mobile layout puts hours, directions and calling within easy reach of someone already on the way to the shop.",
    "mascot": "",
    "mascotSheet": "",
    "video": "",
    "comparison": null
  }
]
`,I=JSON.parse(M),T=new Map(I.map(e=>[e.id,e])),s=e=>document.querySelector(e),m=e=>[...document.querySelectorAll(e)],l=s("#details"),d=s("#search"),j=s("#filters"),R=m(".row"),S=s(".more");let y="All",f=!1;function w(){const e=d.value.trim().toLowerCase().split(/\s+/);let n=0;for(const a of R){const r=T.get(a.dataset.id),t=[r.title,r.category,r.summary,...r.tags].join(" ").toLowerCase(),o=(y==="All"||r.category===y)&&e.every(c=>t.includes(c));o&&n++,a.hidden=!o||!f&&n>8}s("#counter").textContent=n+(n===1?" project":" projects"),S.hidden=f||n<=8,S.textContent="Show all "+n+" projects ↓",s("#empty").hidden=n!==0}for(const e of["All","Web","Apps","Creative","Games"]){const n=document.createElement("button");n.textContent={Web:"Websites",Apps:"Tools",Creative:"Visuals"}[e]||e,n.setAttribute("aria-pressed",String(e===y)),n.onclick=()=>{y=e,f=!1;for(const a of j.children)a.setAttribute("aria-pressed",String(a===n));w()},j.append(n)}s(".controls").hidden=!1;d.oninput=()=>{f=!1,w()};s("#clear").onclick=()=>{d.value="",j.firstChild.click(),d.focus()};S.onclick=()=>{f=!0,w(),m(".row:not([hidden])")[8]?.firstElementChild.focus({preventScroll:!0})};document.addEventListener("keydown",e=>{e.key==="/"&&e.target!==d&&!l.open&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&(e.preventDefault(),d.focus(),d.select())});w();function x(){m("video").forEach(e=>e.pause()),s("#recording").hidden||A()}for(const e of m(".track"))e.onclick=n=>{if(n.metaKey||n.ctrlKey||n.shiftKey||n.altKey)return;n.preventDefault(),x();const a=T.get(e.dataset.video);m(".track").forEach(t=>t.removeAttribute("aria-current")),e.setAttribute("aria-current","true"),s("#screen").innerHTML=C(a);const r=s("#screen video");matchMedia("(max-width:760px)").matches&&r.scrollIntoView({block:"center"}),r.play().catch(()=>{})};const b=s("#listen"),g=s("#recording");function A(){const e=g.hidden;if(e){m("video").forEach(a=>a.pause());const n=document.createElement("iframe");n.src="https://www.youtube-nocookie.com/embed/issbFnuFc2g?autoplay=1&rel=0",n.title="Kenji Bunch, Blue Hour Duo",n.allow="autoplay; encrypted-media; fullscreen; picture-in-picture",n.allowFullscreen=!0,g.replaceChildren(n)}else g.replaceChildren();g.hidden=!e,b.setAttribute("aria-expanded",String(e)),b.querySelector(".playmark").textContent=e?"×":""}b.hidden=!1;b.onclick=A;s("#screen").addEventListener("play",()=>{g.hidden||A()},!0);let E,W="";function U(){const e=T.get(location.hash.split("#project=")[1]);if(!e){l.open&&l.close();return}x(),s("#detail-body").innerHTML=$(e),l.open||l.showModal(),l.scrollTop=0}document.addEventListener("click",e=>{const n=e.target.closest("[data-info]");!n||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||(e.preventDefault(),E=n,W=location.hash,history.pushState({note:!0},"",n.hash),U())});l.addEventListener("click",e=>{if(e.target!==l)return;const n=l.getBoundingClientRect();(e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom)&&l.close()});l.addEventListener("close",()=>{s("#detail-body").replaceChildren(),location.hash.startsWith("#project=")&&(history.state?.note?history.back():history.replaceState(null,"",location.pathname+location.search+(W||"#work"))),E?.focus({preventScroll:!0})});addEventListener("hashchange",U);U();const v=s("#motion"),k=matchMedia("(prefers-reduced-motion:reduce)");let u=!1;try{u=localStorage.getItem("ig-reduce")==="yes"}catch{}function L(){document.documentElement.classList.toggle("still",k.matches||u),v.hidden=k.matches,v.setAttribute("aria-pressed",String(u)),v.textContent=u?"Enable motion":"Reduce motion"}v.onclick=()=>{u=!u,L();try{localStorage.setItem("ig-reduce",u?"yes":"no")}catch{}};k.addEventListener("change",L);L();const p=s("#gardener");let h;p.addEventListener("click",async()=>{if(!p.classList.contains("playing")){p.classList.add("playing"),setTimeout(()=>p.classList.remove("playing"),1950);try{h??=new AudioContext,await h.resume(),[48,55,62,69].forEach((e,n)=>{const a=h.currentTime+n*.29;[1,.32,.21,.13,.06].forEach((r,t)=>{const o=h.createOscillator(),c=h.createGain();o.frequency.value=440*2**((e-69)/12)*(t+1),c.gain.setValueAtTime(0,a),c.gain.linearRampToValueAtTime(.115*r,a+.006),c.gain.exponentialRampToValueAtTime(1e-5,a+1.2/(1+t*.25)),o.connect(c).connect(h.destination),o.start(a),o.stop(a+1.22)})})}catch{p.title="The open strings of a viola"}}});
