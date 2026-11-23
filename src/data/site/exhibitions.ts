/**
 * Pixels2GenAI exhibitions — one-off group shows co-organised with Academis,
 * showing printed and code-driven work side by side. Each exhibition has its
 * own dedicated route at /exhibitions/<id>. The landing page's § 4 Exhibition
 * section is the catalog entry that links into the per-show page.
 */

export type ExhibitionStatus = 'past' | 'upcoming';

export interface ExhibitionArtist {
  name: string;
  /** Optional one-line role or contribution note. Omit for "contributing artist" placeholder. */
  role?: string;
}

export interface ExhibitionPrintedWork {
  id: string;
  title: string;
  /** Italic em subtitle ("void", "bloom", "ReLU"). */
  subtitle?: string;
  artist: string;
  /**
   * One-line technique summary (mono micro-typography in card caption).
   * Optional: title-only works (e.g. a guest artist's prints, pending their
   * own technique note) omit it and the caption/modal hide the line.
   */
  technique?: string;
  /** Longer description for the modal. */
  description?: string;
  /** Public path to the image asset. */
  src: string;
  year?: string;
  dimensions?: string;
  /** Process strip: the operation behind this print, in a few words ("np.zeros()"). */
  operation?: string;
  /** Process strip: a small function curve drawn under the print. */
  curve?: 'relu' | 'sigmoid' | 'tanh';
  /** The catalog work (`works[].id`) this print belongs to; the landing wall links to it. */
  workId?: string;
}

export interface ExhibitionAnimatedWork {
  id: string;
  title: string;
  subtitle?: string;
  artist: string;
  technique: string;
  description: string;
  githubUrl: string;
  /** Public path to a still frame. Absent → typographic placeholder. */
  stillSrc?: string;
  /** Optional second still used to simulate the hover-to-play affordance. */
  hoverSrc?: string;
  /**
   * Public path to a looping capture (muted, playsinline). When present, the
   * per-show card renders an autoplaying <video> with `stillSrc` as its poster
   * and reduced-motion fallback; the landing strip still shows the poster only.
   */
  videoSrc?: string;
  status: 'capture-available' | 'capture-pending';
  /** The catalog work (`works[].id`) this piece is; the landing wall links to it. */
  workId?: string;
}

/**
 * Editorial grouping for the per-show print gallery. `printedWorks` stays the
 * flat source of truth (the lightbox modal and landing strip resolve works by
 * `id`); `printSeries` only groups the landing wall's prints into
 * titled series. Mirrors the curriculum's `{ id, title, children[] }` shape.
 */
export interface ExhibitionPrintSeries {
  id: string;
  /** Display heading for the cluster. */
  title: string;
  /** One-line curatorial statement (drawn from the printed wall text). */
  statement?: string;
  /** Ordered `printedWorks` ids shown under this series. */
  workIds: string[];
  /** Guest-artist credit; when set with `artistUrl`, the heading links out. */
  artist?: string;
  artistUrl?: string;
  /** Process strip: draw an arrow between consecutive prints (a series that builds step by step). */
  arrows?: boolean;
}

/** One image (or looping capture) of a catalog work on the per-show page. */
export interface ExhibitionWorkImage {
  src: string;
  alt: string;
  /** Upper-case caption line under the mat ("void", "ReLU"). */
  label: string;
  /** Second caption line ("np.zeros()"). */
  note?: string;
  /** Looping muted capture; `src` is its poster and reduced-motion still. */
  videoSrc?: string;
}

/**
 * A work as the exhibition catalog lists it (title, artist, year, text, pages).
 * Drives the per-show page; `printedWorks` / `animatedWorks` stay for the landing wall.
 */
export interface ExhibitionWork {
  id: string;
  title: string;
  artist: string;
  year: string;
  section: 'still' | 'live';
  /** Noun counted in the card strip: "4 images", "1 capture". */
  unit: 'image' | 'capture';
  /** The catalog subtitle line. */
  lede: string;
  /** Short text adapted from the catalog; may hold <i> for book titles. */
  text: string;
  /** Medium line ("Render · own path tracer"). */
  kind?: string;
  source?: { href: string; label: string };
  /** Catalog page(s) the work sits on ("15", "16–17"). */
  pages: string;
  /** Process strip arrows between consecutive images. */
  arrows?: boolean;
  images: ExhibitionWorkImage[];
}

/** The exhibition catalog (made by the coordinator) offered as a download. */
export interface ExhibitionCatalog {
  title: string;
  subtitle: string;
  credit: string;
  meta: string;
  summary: string;
  href: string;
  sizeLabel: string;
  pages: number;
  cover: string;
  coverAlt: string;
}

export interface Exhibition {
  id: string;
  /** Roman lowercase ordinal — matches the workshops register. */
  ordinal: string;
  status: ExhibitionStatus;

  date: string;
  dateIso: string;
  openingHours: string;
  publicHours: string;
  admission: string;

  city: string;
  district?: string;
  venue: string;
  station?: string;
  address: string;

  poster: string;
  posterWebp?: string;
  posterPdf?: string;
  posterCaption?: string;

  organiser: string;
  organiserHref: string;

  /** Statement paragraphs — the first paragraph gets a drop-cap. */
  statement: string[];

  artists: ExhibitionArtist[];
  /**
   * Curators credited on the per-show page. Rendered as a separate
   * sub-block below the artists grid.
   */
  curators: ExhibitionArtist[];
  printedWorks: ExhibitionPrintedWork[];
  animatedWorks: ExhibitionAnimatedWork[];

  /**
   * Editorial clustering of `printedWorks` into titled series for the per-show
   * gallery. When undefined, the page falls back to one flat plate grid.
   */
  printSeries?: ExhibitionPrintSeries[];

  /**
   * Ordered work `id`s (printedWorks or animatedWorks) hung on the framed
   * wall in the landing § 3 row (DEC E2). A print stands for its series: the
   * frame tag shows the series title and the count of prints in it. Animated
   * works need a `stillSrc`; one without a capture stays out of the wall and
   * is counted in the facts only.
   */
  landingWall?: string[];

  /** Short date span for the landing summary bar ("March 27–28, 2026"). */
  dateRange?: string;
  /** Short form for the page chip ("27–28 Mar 2026"). */
  dateShort?: string;
  /** The days of the show, for the date tiles on the per-show page. */
  schedule?: { dateIso: string; label: string; time: string }[];

  /** The catalog download block on the per-show page. */
  catalog?: ExhibitionCatalog;
  /** Works in catalog form, in page order (still works, then live). */
  works?: ExhibitionWork[];
}

export const EXHIBITIONS: Exhibition[] = [
  {
    id: 'exhibition-2026-03',
    ordinal: 'i',
    status: 'past',
    date: 'March 27, 2026',
    dateRange: 'March 27–28, 2026',
    dateShort: '27–28 Mar 2026',
    schedule: [
      { dateIso: '2026-03-27', label: 'Opening', time: '18:00' },
      { dateIso: '2026-03-28', label: 'Public', time: '10:00–16:00' },
    ],
    dateIso: '2026-03-27',
    openingHours: 'March 27 · 18:00, opening',
    publicHours: 'March 28 · 10:00–16:00, public',
    admission: 'Free',
    city: 'Berlin',
    district: 'Schöneberg',
    venue: 'IT studio Academis',
    station: 'U Kleistpark',
    address: 'Steinmetzstrasse 40',
    poster: '/exhibitions/poster-2026-03.png',
    posterWebp: '/exhibitions/poster-2026-03.webp',
    posterPdf: '/exhibitions/poster-2026-03.pdf',
    posterCaption: 'Poster · Pixels2GenAI · March 27',
    organiser: 'Academis · Kristian Rother',
    organiserHref: 'https://www.academis.eu',
    statement: [
      'Pixels2GenAI is an exhibition by software developers creating computer art. The works on view use equations, algorithms, and AI models to generate images and installations, exploring the space between hand-programmed images, the aesthetics of mathematical rules, and AI as an art-making tool.',
      'At the end of March 2026, the office of IT studio Academis transformed into a gallery for two days: an opening evening for invited guests, then a day open to the public.',
    ],
    artists: [
      { name: 'Burak Kağan Yılmazer', role: 'Project author' },
      { name: 'Sara Maras' },
      { name: 'Alexander Hendorf' },
      { name: 'Hansu Kim' },
      { name: 'Maris Nieuwenhuis' },
      { name: 'Ewa Rother' },
      { name: 'Magdalena Rother' },
    ],
    // The catalog: "coordinated by Dr. Kristian Rother"; he also made the catalog.
    curators: [
      { name: 'Kristian Rother', role: 'Coordinator · catalog · Academis' },
    ],
    printedWorks: [
      {
        id: 'array-zero-void',
        title: 'Array Zero',
        subtitle: 'void',
        artist: 'Burak Kağan Yılmazer',
        technique: 'NumPy · np.zeros() · printed on paper',
        description: 'Every digital image begins as an array of zeros. canvas = np.zeros((4096, 4096, 3)), the void before the first pixel of light. The opening frame of the series, and the first lesson of the Pixels2GenAI platform.',
        src: '/exhibitions/prints/array-zero-01-void.jpg',
        operation: 'np.zeros()',
      },
      {
        id: 'array-zero-spark',
        title: 'Array Zero',
        subtitle: 'spark',
        artist: 'Burak Kağan Yılmazer',
        technique: 'NumPy · Gaussian falloff · printed on paper',
        description: 'A single NumPy operation places the first pixel of light. A Gaussian falloff (glow = 255 · exp(−½ (distance / σ)²)) radiates from the centre of the zero array. The code that drew it is printed onto the canvas.',
        src: '/exhibitions/prints/array-zero-02-spark.jpg',
        operation: 'Gaussian falloff',
      },
      {
        id: 'array-zero-bloom',
        title: 'Array Zero',
        subtitle: 'radial bloom',
        artist: 'Burak Kağan Yılmazer',
        technique: 'NumPy · meshgrid + exponential decay · printed on paper',
        description: 'The spark expands. The same Gaussian field bloomed across the canvas through meshgrid coordinates and exponential decay: the seed pixel grown into a radial disc of light.',
        src: '/exhibitions/prints/array-zero-03-bloom.jpg',
        operation: 'meshgrid + exp decay',
      },
      {
        id: 'array-zero-spiral-bloom',
        workId: 'array-zero',
        title: 'Array Zero',
        subtitle: 'spiral bloom',
        artist: 'Burak Kağan Yılmazer',
        technique: 'NumPy · polar coordinates + arctangent · printed on paper',
        description: 'Polar coordinates spin colour into existence: an arctangent angle, twisted by distance and wrapped to [0, 1], mapped through a warm-ember gradient. The void fully bloomed: the final frame of the series. Generative art begins not with inspiration but with np.zeros().',
        src: '/exhibitions/prints/array-zero-04-spiral-bloom.jpg',
        operation: 'polar coords + arctan',
      },
      {
        id: 'tectonic-threshold-relu',
        title: 'Thresholds',
        subtitle: 'ReLU',
        artist: 'Burak Kağan Yılmazer',
        technique: 'ReLU activation over layered trigonometry · printed on paper',
        description: 'Neural networks pass signals through activation functions, mathematical gates deciding what flows forward. ReLU discards everything negative, and the kink at zero becomes a geological fault. One activation applied to layered trigonometric compositions at rising frequencies, building terrain from pure mathematics.',
        src: '/exhibitions/prints/tectonic-threshold-relu.jpg',
        curve: 'relu',
      },
      {
        id: 'tectonic-threshold-sigmoid',
        title: 'Thresholds',
        subtitle: 'sigmoid',
        artist: 'Burak Kağan Yılmazer',
        technique: 'Sigmoid activation over layered trigonometry · printed on paper',
        description: 'The same operation under the sigmoid activation. Sigmoid compresses its input into a smooth curve, and the fault smooths into a soft ridge. The geological resemblance is not accidental: threshold functions across scales share the structure of tectonic processes.',
        src: '/exhibitions/prints/tectonic-threshold-sigmoid.jpg',
        curve: 'sigmoid',
      },
      {
        id: 'tectonic-threshold-tanh',
        workId: 'thresholds',
        title: 'Thresholds',
        subtitle: 'tanh',
        artist: 'Burak Kağan Yılmazer',
        technique: 'Tanh activation over layered trigonometry · printed on paper',
        description: 'f(x) = (eˣ − e⁻ˣ) / (eˣ + e⁻ˣ): the hyperbolic tangent stretches the boundary symmetrically about zero, so positive and negative inputs mirror into balanced ridges and basins. The same layered trigonometric field as its ReLU and sigmoid siblings, resolved into a symmetric, contour-mapped terrain.',
        src: '/exhibitions/prints/tectonic-threshold-tanh.jpg',
        curve: 'tanh',
      },
      {
        id: 'orbit-sediment-trichrome',
        workId: 'orbit-sediment',
        title: 'Orbit Sediment',
        subtitle: 'trichrome',
        artist: 'Burak Kağan Yılmazer',
        technique: 'Clifford · De Jong · Svensson attractors → RGB channels · Perlin displacement',
        description: 'Three strange attractors (Clifford, De Jong, Svensson) layered into separate red, green, and blue channels for iridescent interference, then displaced by turbulent Perlin noise into organic ridges. Violet, amber, and cyan orbits overlap where the three systems cross. Over 10 million iterations per print.',
        src: '/exhibitions/prints/orbit-sediment-trichrome.jpg',
        operation: 'Clifford · De Jong · Svensson',
      },
      {
        id: 'orbit-sediment-widespread',
        title: 'Orbit Sediment',
        subtitle: 'widespread',
        artist: 'Burak Kağan Yılmazer',
        technique: 'Clifford attractor · turbulent Perlin displacement · printed on paper',
        description: 'A single Clifford attractor (x = sin(a·y) + c·cos(a·x), y = sin(b·x) + d·cos(b·y)), a deterministic system tracing never-repeating orbits, spread wide across the field and displaced by turbulent noise into pale, sedimentary filaments. Over 10 million iterations.',
        src: '/exhibitions/prints/orbit-sediment-widespread.jpg',
        operation: 'Clifford',
      },
      {
        id: 'orbit-sediment-dualglow',
        title: 'Orbit Sediment',
        subtitle: 'dual glow',
        artist: 'Burak Kağan Yılmazer',
        technique: 'Clifford attractor · turbulent Perlin displacement · printed on paper',
        description: 'The same deterministic orbits resolved into a warm core glowing against cooler blue wings: two registers of the one attractor, displaced by Perlin noise into ridged sediment. Over 10 million iterations.',
        src: '/exhibitions/prints/orbit-sediment-dualglow.jpg',
        operation: 'Clifford',
      },
      {
        id: 'maris-menger-flake',
        workId: 'mengerflake',
        title: 'MengerFlake',
        artist: 'Maris Nieuwenhuis',
        src: '/exhibitions/prints/maris-menger-flake.jpg',
      },
      {
        id: 'maris-koch-3d',
        title: 'Koch3D',
        artist: 'Maris Nieuwenhuis',
        src: '/exhibitions/prints/maris-koch-3d.jpg',
      },
      {
        id: 'maris-scene-rework',
        title: 'Mixed Scene',
        artist: 'Maris Nieuwenhuis',
        src: '/exhibitions/prints/maris-scene-rework.jpg',
      },
    ],
    animatedWorks: [
      {
        id: 'neural-mycelium',
        workId: 'metabolic',
        title: 'Metabolic Rate',
        artist: 'Burak Kağan Yılmazer',
        technique: 'GPU-thermal-driven slime-mold simulation · live',
        description: "150,000 digital organisms deposit luminous trails that branch like fungal mycelium, following Jones' (2010) Physarum sense-rotate-deposit model over a Hebbian network. Every parameter answers to the host machine's live vital signs: GPU temperature widens the sensory angle from 22° to 67°, CPU load extends sensing distance, power draw intensifies the deposits. The machine renders its own metabolic state as visible growth.",
        githubUrl: 'https://github.com/burakkagann/mycelium-metabolic-rate',
        videoSrc: '/exhibitions/animated/neural-mycelium.mp4',
        stillSrc: '/exhibitions/animated/neural-mycelium-poster.jpg',
        status: 'capture-available',
      },
      {
        id: 'selection-pressure',
        workId: 'selection',
        title: 'Selection Pressure',
        artist: 'Burak Kağan Yılmazer',
        technique: 'Reynolds boid model + tournament-selection evolutionary algorithm · live',
        description: "Stars swarm under Craig Reynolds' 1987 boid rules (separation, alignment, cohesion) while black holes prowl as predators, bending light and consuming any star that drifts too close. An evolutionary algorithm runs beneath: survivors pass their behavioural weights to the next generation. The swarm learns by losing members.",
        githubUrl: 'https://github.com/burakkagann/selection-pressure',
        videoSrc: '/exhibitions/animated/selection-pressure.mp4',
        stillSrc: '/exhibitions/animated/selection-pressure-poster.jpg',
        status: 'capture-available',
      },
      {
        id: 'dissolution',
        workId: 'dissolution',
        title: 'Dissolution',
        subtitle: 'noise → portrait',
        artist: 'Burak Kağan Yılmazer',
        technique: 'DDPM forward process + ControlNet · live webcam',
        description: 'A webcam feed runs through MediaPipe face, hand, and pose tracking, Canny edges, then ControlNet-guided Stable Diffusion trained on anime. The DDPM forward process dissolves it: x_t = √(ᾱ)·image + √(1−ᾱ)·noise, until self becomes drawing, drawing becomes noise, and noise becomes self. Built from curriculum modules 12.3.2 (ControlNet) and 11.2.3 (face detection).',
        githubUrl: 'https://github.com/burakkagann/dissolution',
        status: 'capture-pending',
      },
    ],
    // Series grouping for the landing wall. Statements are the
    // taglines from each piece's printed wall text; Maris's guest cluster stays
    // technique-free (title-only works) and links to her LinkedIn.
    printSeries: [
      {
        id: 'array-zero',
        title: 'Array Zero',
        statement: 'Creation from nothing, in four NumPy operations.',
        arrows: true,
        workIds: [
          'array-zero-void',
          'array-zero-spark',
          'array-zero-bloom',
          'array-zero-spiral-bloom',
        ],
      },
      {
        id: 'tectonic-threshold',
        title: 'Thresholds',
        statement: 'Activation functions rendered as geological landscapes.',
        workIds: ['tectonic-threshold-relu', 'tectonic-threshold-sigmoid', 'tectonic-threshold-tanh'],
      },
      {
        id: 'orbit-sediment',
        title: 'Orbit Sediment',
        statement: 'Strange attractors displaced by turbulent noise fields.',
        workIds: [
          'orbit-sediment-trichrome',
          'orbit-sediment-widespread',
          'orbit-sediment-dualglow',
        ],
      },
      {
        id: 'maris',
        title: 'Maris Nieuwenhuis',
        artist: 'Maris Nieuwenhuis',
        artistUrl: 'https://www.linkedin.com/in/maris-nieuwenhuis/',
        statement: 'Guest artist · geometry rendered in three dimensions.',
        workIds: ['maris-menger-flake', 'maris-koch-3d', 'maris-scene-rework'],
      },
    ],
    // The landing § 3 framed wall: one frame per print series (three by
    // Burak, one by Maris) plus the two live pieces that have a capture.
    // Dissolution has none, so it appears in the facts only.
    landingWall: [
      'array-zero-spiral-bloom',
      'tectonic-threshold-tanh',
      'orbit-sediment-trichrome',
      'maris-menger-flake',
      'neural-mycelium',
      'selection-pressure',
    ],
    // The exhibition catalog by Dr. Kristian Rother (Academis). Web copy: the
    // original 18.9 MB PDF with its images recompressed; text stays vector.
    catalog: {
      title: 'Pixels2GenAI',
      subtitle: 'An exhibition combining algorithms, math and AI',
      credit: 'Catalog by Dr. Kristian Rother, Academis',
      meta: 'Berlin · March 2026 · 13 works · 7 artists',
      summary: 'The story of the show, the venue at Steinmetzstrasse 40, and one entry per work with its text and images.',
      href: '/exhibitions/Pix2GenAI_Catalog_2026.pdf',
      sizeLabel: '2.9 MB',
      pages: 26,
      cover: '/exhibitions/catalog/catalog-cover.webp',
      coverAlt: 'Cover of the catalog: the title Pixels2GenAI above a square of concentric red, yellow and purple rings on a green and pink ground.',
    },
    // Works as the catalog lists them (titles, years, pages). Texts are
    // adapted from the catalog; Kağan's own prints and captures keep their
    // repo files (the same images at a higher resolution, and the video loops).
    works: [
      {
        id: 'array-zero', title: 'Array Zero', artist: 'Burak Kağan Yılmazer', year: '2026',
        section: 'still', unit: 'image', pages: '15', arrows: true,
        lede: 'Creation from nothing, in four NumPy operations.',
        text: 'Void, spark, radial bloom, spiral bloom. Each frame is built from one NumPy operation and shows the code that made it, printed onto the canvas. The operations form the first lesson of the Pixels2GenAI platform.',
        images: [
          { src: '/exhibitions/prints/array-zero-01-void-1600.webp', alt: 'Array Zero, void, by Burak Kağan Yılmazer', label: 'void', note: 'np.zeros()' },
          { src: '/exhibitions/prints/array-zero-02-spark-1600.webp', alt: 'Array Zero, spark, by Burak Kağan Yılmazer', label: 'spark', note: 'Gaussian falloff' },
          { src: '/exhibitions/prints/array-zero-03-bloom-1600.webp', alt: 'Array Zero, radial bloom, by Burak Kağan Yılmazer', label: 'radial bloom', note: 'meshgrid + exp decay' },
          { src: '/exhibitions/prints/array-zero-04-spiral-bloom-1600.webp', alt: 'Array Zero, spiral bloom, by Burak Kağan Yılmazer', label: 'spiral bloom', note: 'polar coords + arctan' },
        ],
      },
      {
        id: 'thresholds', title: 'Thresholds', artist: 'Burak Kağan Yılmazer', year: '2026',
        section: 'still', unit: 'image', pages: '16–17',
        lede: 'Activation functions rendered as geological landscapes.',
        text: 'Each print applies one activation function to layered trigonometric compositions at rising frequencies. The formula overlay on each image traces the path from equation to landscape.',
        images: [
          { src: '/exhibitions/prints/tectonic-threshold-relu-1600.webp', alt: 'Thresholds, ReLU, by Burak Kağan Yılmazer', label: 'ReLU', note: 'f(x) = max(0, x)' },
          { src: '/exhibitions/prints/tectonic-threshold-sigmoid-1600.webp', alt: 'Thresholds, sigmoid, by Burak Kağan Yılmazer', label: 'sigmoid', note: '1 / (1 + e^-x)' },
          { src: '/exhibitions/prints/tectonic-threshold-tanh-1600.webp', alt: 'Thresholds, tanh, by Burak Kağan Yılmazer', label: 'tanh', note: 'symmetric' },
        ],
      },
      {
        id: 'orbit-sediment', title: 'Orbit Sediment', artist: 'Burak Kağan Yılmazer', year: '2026',
        section: 'still', unit: 'image', pages: '18–19',
        lede: 'Strange attractors displaced by turbulent noise fields.',
        text: 'The Clifford attractor, displaced by Perlin noise into ridges like geological erosion. The trichrome variant layers Clifford, De Jong and Svensson into separate RGB channels. Over ten million iterations per print.',
        images: [
          { src: '/exhibitions/prints/orbit-sediment-trichrome-1600.webp', alt: 'Orbit Sediment, trichrome, by Burak Kağan Yılmazer', label: 'trichrome', note: '3 attractors, RGB' },
          { src: '/exhibitions/prints/orbit-sediment-widespread-1600.webp', alt: 'Orbit Sediment, Clifford attractor, first image on page 19, by Burak Kağan Yılmazer', label: 'Clifford', note: 'p. 19' },
          { src: '/exhibitions/prints/orbit-sediment-dualglow-1600.webp', alt: 'Orbit Sediment, Clifford attractor, second image on page 19, by Burak Kağan Yılmazer', label: 'Clifford', note: 'p. 19' },
        ],
      },
      {
        id: 'projections', title: 'Projections', artist: 'Sara Maras', year: '2023',
        section: 'still', unit: 'image', pages: '8–9',
        lede: 'The Geometry of Awakening.',
        text: 'Cartographic projection logic embedded in custom nonlinear transformations, with trigonometric waves woven into power-law equations. The coordinate system is treated as a fluid medium rather than a fixed grid. For Maras the series reflects the start of a spiritual journey, from external landmarks toward the structures of her own perception.',
        images: [
          { src: '/exhibitions/catalog/projections-1.webp', alt: 'Projections, first image, by Sara Maras', label: 'Projections', note: 'I' },
          { src: '/exhibitions/catalog/projections-2.webp', alt: 'Projections, second image, by Sara Maras', label: 'Projections', note: 'II' },
          { src: '/exhibitions/catalog/projections-3.webp', alt: 'Projections, third image, by Sara Maras', label: 'Projections', note: 'III' },
        ],
      },
      {
        id: 'mengerflake', title: 'MengerFlake', artist: 'Maris Nieuwenhuis', year: '2026',
        section: 'still', unit: 'image', pages: '10', kind: 'Render · own path tracer',
        lede: 'Happy accident from doing volumetric shading in Blender.',
        text: 'Menger cubes arranged in six snowflake branches, three iterations each: 392,000 small cubes. First made in Blender, then recreated in his own path tracer, written in Java, with an orthographic camera.',
        images: [{ src: '/exhibitions/prints/maris-menger-flake-1600.webp', alt: 'MengerFlake, by Maris Nieuwenhuis', label: 'MengerFlake', note: '2026' }],
      },
      {
        id: 'koch3d', title: 'Koch3D', artist: 'Maris Nieuwenhuis', year: '2023',
        section: 'still', unit: 'image', pages: '11', kind: 'Render · own path tracer',
        lede: "Delta Fractal's outer surface resembles the 2-dimensional Koch curve.",
        text: 'The Delta Fractal, discovered by Eric Baird in 2011: each iteration places three copies at one third scale. Rendered at 10 iterations, 354,294 triangles, in his Java path tracer.',
        images: [{ src: '/exhibitions/prints/maris-koch-3d-1600.webp', alt: 'Koch3D, by Maris Nieuwenhuis', label: 'Koch3D', note: '2023' }],
      },
      {
        id: 'mixed-scene', title: 'Mixed Scene', artist: 'Maris Nieuwenhuis', year: '2022',
        section: 'still', unit: 'image', pages: '12', kind: 'Render · own path tracer',
        lede: 'Mixed scene made from circular planes, spheres and a Menger cube.',
        text: 'One of the first scenes from his path tracer: 18 circular planes form a ball of colour beside a half ring of spheres and a Menger cube, on a rough mirror floor.',
        images: [{ src: '/exhibitions/prints/maris-scene-rework-1600.webp', alt: 'Mixed Scene, by Maris Nieuwenhuis', label: 'Mixed Scene', note: '2022' }],
      },
      {
        id: 'pathfinding', title: 'Differentiable Pathfinding', artist: 'Hansu Kim', year: '2025',
        section: 'still', unit: 'image', pages: '13–14',
        source: { href: 'https://github.com/CheongJea/Pathfinding_Optimization_LBFGS', label: 'github.com/CheongJea/Pathfinding_Optimization_LBFGS' },
        lede: 'The optimal path in flat land is determined by L-BFGS.',
        text: 'A path found by L-BFGS optimisation with three loss terms: length, smoothness and obstacles. The space is a continuous field, so cost does not grow with grid size as it does for A*.',
        images: [
          { src: '/exhibitions/catalog/pathfinding-1.webp', alt: 'Differentiable Pathfinding, a path around one obstacle, by Hansu Kim', label: 'one obstacle', note: 'L-BFGS' },
          { src: '/exhibitions/catalog/pathfinding-2.webp', alt: 'Differentiable Pathfinding, a path around two obstacles, by Hansu Kim', label: 'two obstacles', note: 'L-BFGS' },
          { src: '/exhibitions/catalog/pathfinding-3.webp', alt: 'Differentiable Pathfinding, a path around five obstacles, by Hansu Kim', label: 'five obstacles', note: 'L-BFGS' },
        ],
      },
      {
        id: 'ada', title: 'Ada Lovelace', artist: 'Magdalena Rother & Ewa Rother', year: '2025',
        section: 'still', unit: 'image', pages: '24', kind: 'Drawing',
        lede: 'The woman who dreamed the machine.',
        text: 'A portrait of Augusta Ada King-Noel, Countess of Lovelace, who wrote the first computer program in the mid-19th century. Adapted from an illustration in <i>Good Night Stories for Rebel Girls</i>.',
        images: [{ src: '/exhibitions/catalog/ada-lovelace.webp', alt: 'Ada Lovelace, drawing by Magdalena Rother and Ewa Rother', label: 'Ada Lovelace', note: 'drawing' }],
      },
      {
        id: 'babel', title: 'Babel Renders', artist: 'Alexander Hendorf and Claude Code', year: '2026',
        section: 'live', unit: 'capture', pages: '6–7', kind: 'Interactive · live',
        lede: 'You speak. A machine listens. Code appears. The screen comes alive.',
        text: 'Visitors type any phrase. A language model turns it into Python that draws only with mathematical motion, rendered live as spirals, waves and orbiting shapes. The idea came from a PyCon DE experience committee chat.',
        images: [
          { src: '/exhibitions/catalog/babel-1.webp', alt: 'Babel Renders, live capture 1, by Alexander Hendorf and Claude Code', label: 'capture I', note: 'live' },
          { src: '/exhibitions/catalog/babel-2.webp', alt: 'Babel Renders, live capture 2, by Alexander Hendorf and Claude Code', label: 'capture II', note: 'live' },
          { src: '/exhibitions/catalog/babel-3.webp', alt: 'Babel Renders, live capture 3, by Alexander Hendorf and Claude Code', label: 'capture III', note: 'live' },
        ],
      },
      {
        id: 'dissolution', title: 'Dissolution', artist: 'Burak Kağan Yılmazer', year: '2026',
        section: 'live', unit: 'capture', pages: '20–21', kind: 'Live · webcam',
        lede: 'Watch yourself dissolve into noise, then crystallize as anime.',
        text: 'A webcam feed runs through MediaPipe and Canny edges into ControlNet-guided Stable Diffusion. The DDPM forward process dissolves the portrait into noise. Each cycle loads the GPU and so changes Metabolic Rate nearby.',
        images: [
          { src: '/exhibitions/catalog/dissolution-1.webp', alt: 'Dissolution, edge stage, by Burak Kağan Yılmazer', label: 'edge stage', note: 'Canny + ControlNet' },
          { src: '/exhibitions/catalog/dissolution-2.webp', alt: 'Dissolution, anime stage, by Burak Kağan Yılmazer', label: 'anime stage', note: 'Stable Diffusion' },
        ],
      },
      {
        id: 'metabolic', title: 'Metabolic Rate', artist: 'Burak Kağan Yılmazer', year: '2026',
        section: 'live', unit: 'capture', pages: '22', kind: 'Live · screen',
        lede: "Living network shaped by the machine's own vital signs.",
        text: '150,000 agents follow the Physarum slime mold rules. GPU temperature widens the sensory angle from 22 to 67 degrees, CPU load extends sensing distance, power draw intensifies deposits.',
        images: [{ src: '/exhibitions/animated/neural-mycelium-poster.jpg', videoSrc: '/exhibitions/animated/neural-mycelium.mp4', alt: 'Metabolic Rate, live capture, by Burak Kağan Yılmazer', label: 'capture', note: 'Physarum' }],
      },
      {
        id: 'selection', title: 'Selection Pressure', artist: 'Burak Kağan Yılmazer', year: '2026',
        section: 'live', unit: 'capture', pages: '23', kind: 'Live · projection',
        lede: 'Emergent flocking under gravitational threat, projected live.',
        text: "Stars flock under Craig Reynolds' boid rules while black holes hunt them. An evolutionary algorithm passes the survivors' behaviour weights to the next generation.",
        images: [{ src: '/exhibitions/animated/selection-pressure-poster.jpg', videoSrc: '/exhibitions/animated/selection-pressure.mp4', alt: 'Selection Pressure, live capture, by Burak Kağan Yılmazer', label: 'capture', note: 'boids' }],
      },
    ],
  },
];

export const EXHIBITION_BY_ID: Record<string, Exhibition> = Object.fromEntries(
  EXHIBITIONS.map((e) => [e.id, e])
);

export const PAST_EXHIBITIONS = EXHIBITIONS.filter((e) => e.status === 'past');
