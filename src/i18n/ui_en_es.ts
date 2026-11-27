import type {UiLocaleBundle} from '../types/story';

export const UI_EN: UiLocaleBundle = {
  langName: 'English',
  nativeName: 'English',
  dir: 'ltr',
  ogLocale: 'en_US',
  seo: {
    title: 'TellCue — How to Tell Engaging Stories: Hooks, Twists & Callbacks',
    description:
      'Learn how to tell engaging stories hooks twists callbacks step by step. Practice opening hooks, planted callbacks, fair-play twists, pacing, pauses, and rehearsal timing locally.',
    howToName: 'How to tell stories and keep people hooked step by step',
    howToDescription:
      'A practical four-step method to tell engaging stories with strong hooks, callbacks, twists, pacing, and memorable endings.',
    howToSteps: [
      {
        name: 'Start with a high-contrast opening hook',
        text: 'Skip slow backstory and drop listeners mid-action, with a contradiction or clear stakes in the first ten seconds.',
      },
      {
        name: 'Plant an innocent detail for a callback',
        text: 'Mention a small object, habit, or line naturally early on so you can echo it later with a transformed meaning.',
      },
      {
        name: 'Escalate pacing and pause before the twist',
        text: 'Trim adjectives as tension rises, drop two fair clues, and hold a 1.5-second silence right before the reveal.',
      },
      {
        name: 'Close on a clean image or echo',
        text: 'Deliver the payoff line and stop without explaining the lesson twice.',
      },
    ],
  },
  nav: {
    techniques: 'Techniques',
    arc: 'Story Arc',
    workshop: 'Script Lab',
    guide: 'Guide & FAQ',
  },
  hero: {
    kicker: 'Oral & Written Storytelling Studio',
    h1: 'How to tell engaging stories with hooks, twists, and callbacks',
    subtitle:
      'Master practical tricks to capture attention in the first five seconds, plant subtle callbacks, deliver fair-play twists, and rehearse your spoken timing—100% locally in your browser.',
    primaryCta: 'Open Script Lab',
    secondaryCta: 'Browse Techniques',
    statMastered: 'Techniques mastered',
    statChallenges: 'Challenges solved',
    statScripts: 'Local scripts',
  },
  categories: {
    all: 'All (20)',
    hooks: 'Hooks',
    twists: 'Twists',
    callbacks: 'Callbacks',
    pacing: 'Pacing & Pauses',
    endings: 'Endings',
  },
  library: {
    sectionTitle: 'Storytelling Techniques & Narrative Tricks',
    sectionSubtitle:
      'Each card pairs a concrete before-and-after rewrite with a quick narrative challenge so you can feel what holds attention.',
    searchPlaceholder: 'Search hooks, twists, callbacks, pauses...',
    filterBookmarked: 'Saved only',
    filterMastered: 'Mastered only',
    resetFilters: 'Reset filters',
    howToLabel: 'How to apply it',
    beforeLabel: 'Flat story (Before)',
    afterLabel: 'Living story (After)',
    challengeLabel: 'Quick challenge',
    correctTag: 'Sharp choice',
    tryAgainTag: 'Flat choice — compare',
    markMastered: 'Mark mastered',
    masteredDone: 'Mastered',
    bookmark: 'Save',
    bookmarked: 'Saved',
    useInWorkshop: 'Insert into Script Lab',
    emptyState: 'No techniques match your current filter. Reset filters to view all 20 techniques.',
  },
  arc: {
    sectionTitle: 'Attention Curve & Cue Map',
    sectionSubtitle:
      'Click any marker on the story arc to inspect where attention spikes, where to plant a callback seed, and when to hold silence.',
    xAxisStart: '0s · Opening',
    xAxisMid: '50% · Escalation',
    xAxisEnd: '100% · Payoff',
    yAxisLabel: 'Audience Attention',
    readyLabel: 'Drafted in active script',
    draftNeededLabel: 'Add lines in Script Lab',
    stages: {
      hook: {
        label: '01. Opening Hook',
        shortTime: '0–10 sec',
        description:
          'Break expectations immediately with action, sensory contrast, or an unanswered stakes question before anyone checks their phone.',
        tip: 'Cut the first two sentences of setup ("So last Tuesday I woke up...") and start at the exact moment something went wrong.',
      },
      tension: {
        label: '02. Rising Tension & Planted Seed',
        shortTime: '15–55%',
        description:
          'Escalate obstacles while slipping in a casual object, phrase, or quirk that looks minor right now.',
        tip: 'Never point a spotlight at the clue—hide it inside a practical action or humorous detail.',
      },
      callback: {
        label: '03. Callback & Perspective Twist',
        shortTime: '60–80%',
        description:
          'Reconnect the planted seed in a new light or flip the premise the audience assumed from the start.',
        tip: 'A great twist feels surprising in the moment and inevitable three seconds later.',
      },
      pause: {
        label: '04. Pre-Reveal Pause',
        shortTime: '1.5s Beat',
        description:
          'Drop your voice half a step and wait 1.5 seconds right before the punchline or revelation so listeners lean forward.',
        tip: 'In your script, mark [PAUSE 1.5s] and look at one listener’s eyes before speaking the turn.',
      },
      ending: {
        label: '05. Clean Ending & Echo',
        shortTime: 'Final 10%',
        description:
          'Land on a vivid visual image or an echoed callback phrase, then stop cleanly without over-explaining.',
        tip: 'If you feel tempted to add "And the moral of the story is...", delete that final sentence.',
      },
    },
  },
  workshop: {
    sectionTitle: 'Interactive Script Lab & Rehearsal Timer',
    sectionSubtitle:
      'Draft your story in three deliberate beats, measure spoken duration in real time, and rehearse pauses cleanly.',
    newScript: 'New script',
    loadSample: 'Load sample story',
    deleteScript: 'Delete',
    titleLabel: 'Story title',
    titlePlaceholder: 'e.g., The Brass Key in Coat Pocket #4',
    paceLabel: 'Speaking pace',
    paceSlow: '120 wpm · Dramatic',
    paceNatural: '145 wpm · Conversational',
    paceFast: '165 wpm · Energetic',
    hookLabel: '1. Opening Hook (first 10 seconds)',
    hookPlaceholder: 'Start mid-action, with a sharp contrast or immediate stakes...',
    devLabel: '2. Escalation & Planted Callback',
    devPlaceholder: 'Raise the stakes and weave in a seemingly ordinary object, phrase, or habit...',
    cueLabel: 'Planted callback detail (to echo later)',
    cuePlaceholder: 'e.g., "a chipped green mug" or "his rule about never checking receipts"',
    twistLabel: '3. Twist, Pause Cue & Clean Ending',
    twistPlaceholder: 'Insert [PAUSE 1.5s] before the turn, bring back the callback, and land cleanly...',
    notesLabel: 'Delivery & vocal notes',
    notesPlaceholder: 'Where to speed up, lower volume, smile, or hold eye contact...',
    insertPause: 'Insert [PAUSE 1.5s]',
    wordsUnit: 'words',
    estTimeLabel: 'Est. spoken time',
    pausesUnit: 'pauses',
    timerTitle: 'Rehearsal Timer',
    timerStart: 'Start',
    timerPause: 'Pause',
    timerReset: 'Reset',
    timerLap: 'Mark beat',
    timerTarget: 'Target',
    exportJson: 'Export JSON',
    importJson: 'Import JSON',
    copyLink: 'Copy link',
    linkCopied: 'Link copied',
    printSheet: 'Print cheat sheet & script',
    importSuccess: 'Workspace imported locally.',
    importError: 'Invalid JSON file. Please choose a TellCue backup.',
    sampleScript: {
      title: 'The Spare Key in the Breadbox',
      hook: 'Three minutes before the museum doors opened, the head restorer realized the velvet display case was locked—and the only key was sitting inside a rusty breadbox across town.',
      developmentAndCallback:
        'All week, my uncle had teased me for keeping a spare brass key taped behind his old tin breadbox "just in case the world forgets how doors work." That morning, traffic stalled on Bridge Street, my phone hit two percent battery, and the courier waiting at the gate gave me six minutes before the press tour started.',
      plantedCue: 'The spare brass key taped behind the tin breadbox',
      twistAndEnding:
        'I sprinted up four flights, pried open the tin, and grabbed the brass key—only to reach the gallery and discover the curator had switched the showcase to a digital keypad two days earlier. [PAUSE 1.5s] Then the power flickered off across the wing, the keypad went dark, and the emergency manual override slot underneath was shaped for one thing only: my uncle’s brass key.',
      notes: 'Speed up on "traffic stalled... two percent battery." Hold full 1.5s silence after "two days earlier." Smile slightly on the final three words.',
    },
  },
  ads: {
    sponsorNotice: 'Sponsored resource space',
    midSlotLabel: 'Reserved Media.net Banner (728×90 / Responsive)',
    footerSlotLabel: 'Reserved Media.net Bottom Slot (728×90 / Responsive)',
  },
  guide: {
    sectionTitle: 'Step-by-Step Guide: How to Tell Stories Without Boring Anyone',
    sectionSubtitle:
      'Actionable structure for spoken anecdotes, pitches, talks, and short fiction—built around hooks, callbacks, twists, and rhythm.',
    flatLabel: 'Flat version',
    aliveLabel: 'Engaging version',
    sections: [
      {
        id: 'hook',
        anchor: 'guide-hook',
        title: '1. How to start a story without losing attention in the first seconds',
        lead: 'Most stories die during the warm-up. Listeners tune out when you begin with calendar dates, commute details, or "So basically, back in 2019..." Start inside motion, tension, or contrast.',
        bullets: [
          'Replace chronological throat-clearing with an immediate scene in progress (In Medias Res).',
          'Open with a sensory anomaly or contradiction ("Everyone clapped, except the person who won").',
          'State what was at risk within two sentences so curiosity has a concrete anchor.',
        ],
        contrastBad: 'So last autumn I decided to take a train to Lyon to visit a friend I had not seen in years, and the weather was a bit cloudy.',
        contrastGood: 'At 7:42 a.m., the conductor locked my suitcase inside the wrong carriage—while the train began rolling out without me.',
      },
      {
        id: 'callback',
        anchor: 'guide-callback',
        title: '2. How to use callbacks so your story feels tightly connected',
        lead: 'A callback (or narrative wink) takes an innocent detail from the opening minute and brings it back later with a completely different emotional or practical weight.',
        bullets: [
          'Plant an everyday object, quirky habit, or repeated phrase early without flagging it as important.',
          'Let at least two beats pass so the listener almost forgets it.',
          'Bring the exact same detail back at the climax so the ending feels earned rather than random.',
        ],
        contrastBad: 'And by pure luck, I happened to find a tiny receipt in my pocket that proved I was innocent.',
        contrastGood: 'Remember the faded bakery receipt I almost threw away in the rain? When the guard asked where I was at eight sharp, I laid it flat on the counter.',
      },
      {
        id: 'twist',
        anchor: 'guide-twist',
        title: '3. How to create believable twists that surprise without cheating',
        lead: 'Cheap twists hide information arbitrarily. Memorable twists plant honest clues in plain sight while letting the listener assume the most obvious interpretation.',
        bullets: [
          'Build a natural assumption early ("she was furious because I arrived late") that another fact later reframes.',
          'Drop at least two fair clues beforehand so listeners think "Oh, of course!" instead of "Wait, what?"',
          'Keep the twist centered on human motive or a physical detail, never on an unmentioned twin or dream.',
        ],
        contrastBad: 'Suddenly, he revealed he was actually an undercover agent all along, even though nothing hinted at it.',
        contrastGood: 'I thought he kept checking his watch because my pitch was dragging—until he slid his badge across the table and said our building was evacuating.',
      },
      {
        id: 'pacing',
        anchor: 'guide-pacing',
        title: '4. How to control pacing, pauses, and the ending',
        lead: 'Storytelling happens in the space between sentences. Speed creates urgency; silence creates weight; stopping early creates resonance.',
        bullets: [
          'Use longer, descriptive sentences when establishing calm, then shorten sentences to 4–7 words during tension.',
          'Insert a deliberate 1.5-second pause right before a twist, punchline, or emotional shift.',
          'End on a concrete image or echoed line—never summarize the moral after the applause moment.',
        ],
        contrastBad: 'And that is why you should always double-check who you trust before lending out your car keys in life.',
        contrastGood: 'He handed back the keys without a word, and for the first time, the red light on the dashboard stayed off.',
      },
    ],
    affiliateTitle: 'Recommended Storytelling Craft Tools & Reading',
    affiliateSubtitle:
      'Curated reference categories for oral storytelling, narrative craft, short fable anthologies, and live rehearsal.',
    affiliateDisclosure: 'Partner links use rel="sponsored nofollow noopener".',
    affiliates: [
      {
        category: 'Storytelling & Oratory Manuals',
        title: 'Narrative Structure & Stage Delivery Guides',
        description: 'Classic handbooks on story arcs, audience tension, vocal dynamics, and memorable keynote anecdotes.',
        ctaLabel: 'Explore craft books',
        url: 'https://www.amazon.com/s?k=storytelling+public+speaking+books&tag=tellcue-20',
      },
      {
        category: 'Short Stories & Fable Anthologies',
        title: 'Flash Fiction & Micro-Tale Collections',
        description: 'Study compact hooks, tight callbacks, and twist endings from classic short story and fable anthologies.',
        ctaLabel: 'Browse anthologies',
        url: 'https://www.amazon.com/s?k=short+story+fable+anthology&tag=tellcue-20',
      },
      {
        category: 'Script & Story Notebooks',
        title: 'Dot-Grid Pocket & Beat Notebooks',
        description: 'Tactile notebooks built for jotting down real-life observations, planted details, and three-beat outlines.',
        ctaLabel: 'View notebooks',
        url: 'https://www.amazon.com/s?k=pocket+story+notebook+writers&tag=tellcue-20',
      },
      {
        category: 'Public Speaking Cue Cards',
        title: 'Thick Index & Rehearsal Prompt Cards',
        description: 'Sturdy blank index cards for rehearsing opening hooks, [PAUSE] beats, and callback reminders on stage.',
        ctaLabel: 'View cue cards',
        url: 'https://www.amazon.com/s?k=thick+index+cue+cards+speaking&tag=tellcue-20',
      },
    ],
    faqTitle: 'Frequently Asked Questions on Telling Engaging Stories',
    faqs: [
      {
        question: 'How to tell engaging stories with strong hooks and twists?',
        answer:
          'Open inside a concrete moment or contradiction within the first 10 seconds, plant one or two subtle clues in plain sight, compress your sentence rhythm as stakes rise, and hold a 1.5-second pause right before revealing the twist.',
      },
      {
        question: 'What is the difference between a twist and a callback when telling a story?',
        answer:
          'A twist flips what the audience believed was true about the situation or motive, whereas a callback brings back an innocent object, phrase, or quirk from earlier in the story so the ending clicks into place.',
      },
      {
        question: 'How do you keep people hooked without rambling?',
        answer:
          'Cut chronological backstory that does not change the stakes, aim for three clear beats (Hook, Escalation + Callback Seed, Twist + Clean Ending), and end immediately after the payoff image without explaining the moral.',
      },
      {
        question: 'How long should an engaging spoken story or anecdote be?',
        answer:
          'In conversation or presentations, 90 seconds to 3 minutes (roughly 200 to 430 spoken words at 145 words per minute) is the sweet spot. Use TellCue’s rehearsal timer to test pauses aloud.',
      },
      {
        question: 'Does TellCue send my scripts or notes to any AI server?',
        answer:
          'No. TellCue runs 100% locally in your browser using deterministic rules and localStorage. You can export and import your scripts as JSON files or print them cleanly at any time.',
      },
    ],
  },
  footer: {
    privacyNotice:
      '100% client-side storytelling techniques trainer and script rehearsal tool. All scripts, notes, and progress remain stored locally in your browser without AI API calls.',
    copyright: '© TellCue · Oral & Written Storytelling Studio',
    canonicalLabel: 'Canonical URL',
  },
  print: {
    sheetTitle: 'TellCue — Printable Story Script & Technique Cheat Sheet',
    plantedCueLabel: 'Planted Callback Detail',
    notesLabel: 'Delivery & Pause Notes',
    savedTechniquesTitle: 'Bookmarked & Mastered Techniques',
    noSavedTechniques: 'Bookmark or master any technique in the library to include it on your printable cheat sheet.',
  },
};

export const UI_ES: UiLocaleBundle = {
  langName: 'Spanish',
  nativeName: 'Español',
  dir: 'ltr',
  ogLocale: 'es_ES',
  seo: {
    title: 'TellCue — Cómo contar historias interesantes: trucos, giros y guiños',
    description:
      'Aprende cómo contar historias interesantes y trucos para atraer la atención paso a paso. Domina ganchos, giros creíbles, guiños (callbacks), ritmo, pausas y ensayo local.',
    howToName: 'Cómo contar cuentos e historias sin aburrir paso a paso',
    howToDescription:
      'Método práctico en cuatro pasos para contar historias interesantes con ganchos potentes, guiños conectados, giros creíbles y cierres memorables.',
    howToSteps: [
      {
        name: 'Empieza con un gancho de contraste o acción',
        text: 'Evita los rodeos cronológicos y mete al oyente dentro de la escena o dilema en los primeros diez segundos.',
      },
      {
        name: 'Siembra un detalle inocente para un guiño posterior',
        text: 'Introduce un objeto, frase o manía cotidiana al principio sin subrayarlo para rescatarlo más tarde con otro sentido.',
      },
      {
        name: 'Acelera el ritmo y haz una pausa antes del giro',
        text: 'Acorta las frases cuando sube la tensión, deja dos pistas honestas y sostén 1,5 segundos de silencio antes del giro.',
      },
      {
        name: 'Cierra con una imagen limpia sin sermón final',
        text: 'Remata con la frase o imagen clave y detente sin explicar dos veces la moraleja.',
      },
    ],
  },
  nav: {
    techniques: 'Trucos',
    arc: 'Curva',
    workshop: 'Taller',
    guide: 'Guía y FAQ',
  },
  hero: {
    kicker: 'Taller de Storytelling Oral y Escrito',
    h1: 'Cómo contar historias interesantes con trucos, giros y guiños',
    subtitle:
      'Domina trucos reales para atraer la atención en los primeros segundos, sembrar callbacks que conecten toda la historia, crear giros creíbles y ensayar tu ritmo sin APIs externas.',
    primaryCta: 'Abrir taller de guion',
    secondaryCta: 'Ver trucos narrativos',
    statMastered: 'Trucos dominados',
    statChallenges: 'Retos resueltos',
    statScripts: 'Guiones locales',
  },
  categories: {
    all: 'Todos (20)',
    hooks: 'Ganchos',
    twists: 'Giros',
    callbacks: 'Guiños',
    pacing: 'Ritmo y Pausas',
    endings: 'Cierres',
  },
  library: {
    sectionTitle: 'Biblioteca de Trucos y Técnicas Narrativas',
    sectionSubtitle:
      'Cada ficha incluye cómo aplicarlo, una comparativa de relato plano frente a relato vivo y un reto rápido con retroalimentación inmediata.',
    searchPlaceholder: 'Buscar ganchos, giros, guiños, pausas...',
    filterBookmarked: 'Solo favoritos',
    filterMastered: 'Solo dominados',
    resetFilters: 'Limpiar filtros',
    howToLabel: 'Cómo aplicarlo',
    beforeLabel: 'Relato plano (Antes)',
    afterLabel: 'Relato vivo (Después)',
    challengeLabel: 'Reto rápido de elección',
    correctTag: 'Buena elección',
    tryAgainTag: 'Opción plana — compara',
    markMastered: 'Marcar dominado',
    masteredDone: 'Dominado',
    bookmark: 'Guardar',
    bookmarked: 'Guardado',
    useInWorkshop: 'Llevar al taller',
    emptyState: 'Ningún truco coincide con tu filtro actual. Limpia los filtros para ver los 20 trucos.',
  },
  arc: {
    sectionTitle: 'Esquema de Curva de Atención y Puntos de Giro',
    sectionSubtitle:
      'Pulsa cualquier punto de la curva para revisar dónde sube la curiosidad, dónde sembrar un guiño y cuándo sostener el silencio.',
    xAxisStart: '0s · Inicio',
    xAxisMid: '50% · Tensión',
    xAxisEnd: '100% · Remate',
    yAxisLabel: 'Atención del oyente',
    readyLabel: 'Redactado en tu guion',
    draftNeededLabel: 'Pendiente en el taller',
    stages: {
      hook: {
        label: '01. Gancho inicial',
        shortTime: '0–10 seg',
        description:
          'Rompe la inercia con acción en marcha, contraste sensorial o una pregunta con riesgo claro antes de que nadie desconecte.',
        tip: 'Borra las dos primeras frases de contexto ("Pues el martes pasado...") y arranca justo cuando algo se tuerce.',
      },
      tension: {
        label: '02. Escalada y siembra del guiño',
        shortTime: '15–55%',
        description:
          'Sube los obstáculos mientras cuelas un objeto, frase o manía aparentemente menor que cobrará sentido al final.',
        tip: 'No ilumines la pista con neón: escóndela dentro de una acción práctica o un comentario casual.',
      },
      callback: {
        label: '03. Guiño y giro narrativo',
        shortTime: '60–80%',
        description:
          'Recupera el detalle sembrado bajo una luz nueva o invierte la premisa que el oyente dio por sentada.',
        tip: 'Un giro brillante sorprende en el instante y parece inevitable tres segundos después.',
      },
      pause: {
        label: '04. Pausa previa al remate',
        shortTime: '1,5s Pausa',
        description:
          'Baja medio tono la voz y guarda 1,5 segundos de silencio justo antes de soltar la revelación para que el público se incline hacia ti.',
        tip: 'Escribe [PAUSA 1,5s] en tu guion y mira a un oyente a los ojos antes de pronunciar el giro.',
      },
      ending: {
        label: '05. Cierre limpio y eco final',
        shortTime: '10% final',
        description:
          'Aterriza en una imagen concreta o en el eco de la frase inicial y calla antes de sobreexplicar la lección.',
        tip: 'Si sientes la tentación de decir "Y la moraleja de esto es...", elimina esa última frase.',
      },
    },
  },
  workshop: {
    sectionTitle: 'Taller de Guion y Temporizador de Ensayo',
    sectionSubtitle:
      'Redacta tu cuento o anécdota en tres bloques, calcula palabras y duración en voz alta y ensaya tus pausas con precisión.',
    newScript: 'Nuevo guion',
    loadSample: 'Cargar historia de ejemplo',
    deleteScript: 'Eliminar',
    titleLabel: 'Título de la historia',
    titlePlaceholder: 'Ej. La llave de latón en la panera',
    paceLabel: 'Ritmo de lectura',
    paceSlow: '120 ppm · Pausado',
    paceNatural: '145 ppm · Natural',
    paceFast: '165 ppm · Ágil',
    hookLabel: '1. Gancho inicial (primeros 10 segundos)',
    hookPlaceholder: 'Empieza en mitad de la acción, con un contraste o una apuesta clara...',
    devLabel: '2. Desarrollo y siembra del guiño',
    devPlaceholder: 'Sube la tensión e introduce con naturalidad un objeto, frase o manía...',
    cueLabel: 'Detalle sembrado para el guiño (callback)',
    cuePlaceholder: 'Ej. "una taza verde desportillada" o "su manía de guardar tickets"',
    twistLabel: '3. Giro, pausa y cierre limpio',
    twistPlaceholder: 'Inserta [PAUSA 1,5s] antes del giro, recupera el guiño y cierra en seco...',
    notesLabel: 'Notas de voz y ritmo',
    notesPlaceholder: 'Dónde acelerar, bajar el volumen, sonreír o sostener la mirada...',
    insertPause: 'Insertar [PAUSA 1,5s]',
    wordsUnit: 'palabras',
    estTimeLabel: 'Duración estimada',
    pausesUnit: 'pausas',
    timerTitle: 'Temporizador de ensayo',
    timerStart: 'Iniciar',
    timerPause: 'Pausar',
    timerReset: 'Reiniciar',
    timerLap: 'Marcar bloque',
    timerTarget: 'Objetivo',
    exportJson: 'Exportar JSON',
    importJson: 'Importar JSON',
    copyLink: 'Copiar enlace',
    linkCopied: 'Enlace copiado',
    printSheet: 'Imprimir chuleta y guion',
    importSuccess: 'Guiones y progreso importados en tu navegador.',
    importError: 'Archivo JSON no válido. Selecciona una copia de TellCue.',
    sampleScript: {
      title: 'La llave de repuesto en la panera',
      hook: 'Tres minutos antes de abrir el museo al público, el restaurador descubrió que la vitrina de terciopelo estaba cerrada con llave... y la única copia dormía dentro de una panera oxidada al otro lado de la ciudad.',
      developmentAndCallback:
        'Toda la semana mi tío se había reído de mí por tener una llave de latón pegada con cinta detrás de su vieja panera "por si el mundo olvida cómo funcionan las puertas". Aquella mañana el tráfico se congeló en el puente, mi móvil cayó al dos por ciento y el comisario me dio seis minutos antes de que entrara la prensa.',
      plantedCue: 'La llave de latón pegada detrás de la panera',
      twistAndEnding:
        'Subí cuatro pisos de dos en dos, arranqué la llave de la panera y llegué jadeando a la sala... solo para ver que dos días antes habían cambiado la cerradura por un teclado digital. [PAUSA 1,5s] En ese instante saltó el diferencial de toda el ala, la pantalla se apagó a cero y la única ranura manual de emergencia bajo el marco pedía una sola cosa: la llave de latón de mi tío.',
      notes: 'Acelerar en "el tráfico se congeló... dos por ciento". Guardar 1,5s reales tras "teclado digital". Sonreír apenas en la última línea.',
    },
  },
  ads: {
    sponsorNotice: 'Espacio publicitario patrocinado',
    midSlotLabel: 'Contenedor Media.net Intermedio (728×90 / Adaptable)',
    footerSlotLabel: 'Contenedor Media.net Inferior (728×90 / Adaptable)',
  },
  guide: {
    sectionTitle: 'Guía Completa: Cómo Contar Historias Interesantes Sin Aburrir',
    sectionSubtitle:
      'Estructura práctica para contar cuentos, anécdotas, charlas y relatos con ganchos, guiños, giros creíbles y ritmo oral.',
    flatLabel: 'Versión plana',
    aliveLabel: 'Versión viva',
    sections: [
      {
        id: 'hook',
        anchor: 'guide-hook',
        title: '1. Cómo empezar una historia sin perder la atención en los primeros segundos',
        lead: 'Casi todas las historias aburridas mueren en el calentamiento. El público desconecta cuando arrancas con "Un día normal de octubre..." Entra directo en una escena en marcha, un contraste o un riesgo concreto.',
        bullets: [
          'Sustituye la introducción cronológica por un instante de acción o conflicto ya iniciado (In Medias Res).',
          'Abre con un detalle chocante o una contradicción ("Todos aplaudieron menos la persona que ganó el premio").',
          'Deja claro qué estaba en juego en las dos primeras frases para activar la curiosidad.',
        ],
        contrastBad: 'Pues el otoño pasado decidí coger un tren a León para visitar a un amigo que hacía años que no veía y estaba nublado.',
        contrastGood: 'A las 7:42 de la mañana, el revisor cerró mi maleta en el vagón equivocado justo cuando el tren empezó a moverse sin mí.',
      },
      {
        id: 'callback',
        anchor: 'guide-callback',
        title: '2. Cómo usar guiños y callbacks para que la historia se sienta conectada',
        lead: 'Un guiño o callback consiste en sembrar un objeto, una frase o una manía aparentemente inocente al principio y recuperarla más adelante con otro significado.',
        bullets: [
          'Introduce el detalle dentro de una escena natural o cómica para que no parezca una pista forzada.',
          'Deja pasar al menos un bloque de desarrollo para que el oyente casi lo olvide.',
          'Rescata exactamente ese objeto o frase en el clímax o en el cierre para provocar sensación de encaje perfecto.',
        ],
        contrastBad: 'Y por pura casualidad encontré un ticket viejo en el bolsillo que demostraba que yo tenía razón.',
        contrastGood: '¿Te acuerdas del ticket arrugado de la panadería que estuve a punto de tirar bajo la lluvia? Cuando el guardia preguntó dónde estaba a las ocho, lo puse entero sobre el mostrador.',
      },
      {
        id: 'twist',
        anchor: 'guide-twist',
        title: '3. Cómo crear giros creíbles que sorprendan sin hacer trampa',
        lead: 'Los giros baratos esconden información de forma arbitraria. Un giro honesto coloca pistas sutiles a plena vista mientras deja que el oyente saque la conclusión más probable.',
        bullets: [
          'Construye una suposición lógica al inicio ("estaba furiosa por mi retraso") que un dato nuevo reinterpreta por completo.',
          'Siembra al menos dos pistas discretas antes del giro para que al revelarlo parezca inevitable pero inesperado.',
          'Apoya el giro en motivaciones humanas o detalles físicos reales, nunca en casualidades mágicas.',
        ],
        contrastBad: 'De repente confesó que era agente secreto desde el principio, aunque nada en la historia lo había sugerido.',
        contrastGood: 'Creí que miraba el reloj cada diez segundos porque mi presentación le aburría... hasta que deslizó su placa por la mesa y susurró que estaban evacuando el edificio.',
      },
      {
        id: 'pacing',
        anchor: 'guide-pacing',
        title: '4. Cómo manejar el ritmo, las pausas y el cierre al contar un cuento o anécdota',
        lead: 'El impacto de una historia vive entre frase y frase: acelerar crea urgencia, pausar crea gravedad y callar a tiempo multiplica la huella emocional.',
        bullets: [
          'Usa frases más largas al describir calma y recórtalas a 4–7 palabras cuando sube la tensión.',
          'Haz una pausa real de 1,5 segundos justo antes del giro o del remate para que la atención se tense.',
          'Cierra con una imagen nítida o un eco del principio; nunca añadas un sermón explicando la moraleja.',
        ],
        contrastBad: 'Y por eso en la vida siempre hay que fijarse bien antes de prestarle las llaves del coche a alguien.',
        contrastGood: 'Me devolvió las llaves sin decir una palabra y, por primera vez en tres años, el testigo rojo del tablero se apagó.',
      },
    ],
    affiliateTitle: 'Recursos y Lecturas Recomendadas de Storytelling',
    affiliateSubtitle:
      'Selección contextual de manuales, antologías breves, cuadernos de guion y tarjetas de ensayo para hablar en público.',
    affiliateDisclosure: 'Los enlaces de afiliado incluyen rel="sponsored nofollow noopener".',
    affiliates: [
      {
        category: 'Manuales de Storytelling y Oratoria',
        title: 'Guías de Estructura Narrativa y Escena',
        description: 'Manuales de referencia sobre arcos de tensión, ganchos de apertura, manejo de voz y relato oral.',
        ctaLabel: 'Ver manuales',
        url: 'https://www.amazon.es/s?k=manual+storytelling+oratoria+narrativa&tag=tellcue-21',
      },
      {
        category: 'Antologías de Cuentos Breves y Fábulas',
        title: 'Colecciones de Microrrelatos y Fábulas',
        description: 'Lecturas cortas ideales para analizar giros limpios, callbacks en pocas líneas y cierres memorables.',
        ctaLabel: 'Ver antologías',
        url: 'https://www.amazon.es/s?k=antologia+cuentos+breves+fabulas&tag=tellcue-21',
      },
      {
        category: 'Cuadernos de Guion y Notas',
        title: 'Cuadernos de Bolsillo Punteados',
        description: 'Libretas compactas para anotar anécdotas reales, detalles sembrados y escaletas en tres actos.',
        ctaLabel: 'Ver cuadernos',
        url: 'https://www.amazon.es/s?k=cuaderno+bolsillo+escritor+guion&tag=tellcue-21',
      },
      {
        category: 'Tarjetas de Apoyo para Hablar en Público',
        title: 'Fichas de Ensayo y Oratoria',
        description: 'Tarjetas rígidas para ensayar tus ganchos, marcas de [PAUSA] y recordatorios de guiños sin perder el hilo.',
        ctaLabel: 'Ver tarjetas',
        url: 'https://www.amazon.es/s?k=tarjetas+fichas+oratoria+presentacion&tag=tellcue-21',
      },
    ],
    faqTitle: 'Preguntas Frecuentes sobre Cómo Contar Historias Interesantes',
    faqs: [
      {
        question: '¿Cómo contar historias interesantes sin enrollarse?',
        answer:
          'Elimina el contexto cronológico que no aporta tensión, abre directamente en una escena o contraste en los primeros 10 segundos y estructura tu relato en tres bloques: gancho, escalada con detalle sembrado y giro con cierre limpio.',
      },
      {
        question: '¿Cuál es la diferencia entre un giro y un guiño al contar una historia?',
        answer:
          'Un giro cambia la interpretación de lo que estaba ocurriendo al revelar un dato o intención oculta; un guiño (o callback) rescata un objeto, frase o manía inocente del inicio para darle un nuevo sentido al final y conectar toda la historia.',
      },
      {
        question: '¿Qué trucos funcionan mejor para atraer la atención al empezar una anécdota?',
        answer:
          'Entrar en mitad de la acción (in medias res), lanzar un detalle sensorial contradictorio o plantear una pregunta concreta con algo en juego antes de dar nombres ni fechas.',
      },
      {
        question: '¿Cuánto debe durar una historia oral para no aburrir?',
        answer:
          'En conversación o presentaciones, entre 90 segundos y 3 minutos (unas 200 a 430 palabras a ritmo natural de 145 ppm) mantiene la curva de atención arriba. El temporizador de TellCue te ayuda a medirlo con pausas incluidas.',
      },
      {
        question: '¿TellCue usa inteligencia artificial o sube mis guiones a internet?',
        answer:
          'No. TellCue funciona 100 % en local dentro de tu navegador sin llamadas a APIs de IA. Tus guiones, trucos dominados y notas se guardan en localStorage y puedes exportarlos o importarlos en JSON.',
      },
    ],
  },
  footer: {
    privacyNotice:
      '100% client-side storytelling techniques trainer and script rehearsal tool. All scripts, notes, and progress remain stored locally in your browser without AI API calls.',
    copyright: '© TellCue · Taller de Storytelling Oral y Escrito',
    canonicalLabel: 'URL canónica',
  },
  print: {
    sheetTitle: 'TellCue — Chuleta de Técnicas y Guion Imprimible',
    plantedCueLabel: 'Detalle sembrado para el guiño (callback)',
    notesLabel: 'Notas de voz y pausas',
    savedTechniquesTitle: 'Trucos Guardados y Dominados',
    noSavedTechniques: 'Guarda o marca como dominado cualquier truco en la biblioteca para incluirlo en tu chuleta impresa.',
  },
};
