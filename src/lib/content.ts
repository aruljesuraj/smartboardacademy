/* Syllabus and fixed content. Edit RAW to change subjects, chapters and topics. */
export type SubjectKey = 'phy' | 'che' | 'bio' | 'mat';
export type ClassNo = 11 | 12;
export interface Lesson { ch: string; t: string[] }
export interface Subject { name: string; c: string; 11: Lesson[]; 12: Lesson[] }

// Each line: Chapter|topic;topic;topic
const RAW: Record<SubjectKey, { name: string; c: string; 11: string; 12: string }> = {

phy:{name:'Physics',c:'var(--phy)',
11:`Units and Measurement|SI units;Significant figures;Errors in measurement;Dimensional analysis
Motion in a Straight Line|Position, velocity and speed;Acceleration;Kinematic equations;Relative velocity
Motion in a Plane|Vectors and resolution;Projectile motion;Uniform circular motion
Laws of Motion|Newton's laws;Momentum and impulse;Friction;Circular motion dynamics
Work, Energy and Power|Work–energy theorem;Potential energy;Conservation of energy;Collisions
System of Particles and Rotational Motion|Centre of mass;Torque and angular momentum;Moment of inertia;Rolling motion
Gravitation|Kepler's laws;Universal law of gravitation;Gravitational potential;Satellites and escape speed
Mechanical Properties of Solids|Stress and strain;Hooke's law;Elastic moduli
Mechanical Properties of Fluids|Pressure and Pascal's law;Bernoulli's principle;Viscosity;Surface tension
Thermal Properties of Matter|Thermal expansion;Calorimetry;Heat transfer
Thermodynamics|First law;Thermodynamic processes;Heat engines and second law
Kinetic Theory|Ideal gas behaviour;Kinetic interpretation of temperature;Equipartition of energy;Mean free path
Oscillations|Simple harmonic motion;Energy in SHM;Simple pendulum and springs
Waves|Transverse and longitudinal waves;Speed of a wave;Standing waves;Beats`,
12:`Electric Charges and Fields|Coulomb's law;Electric field and field lines;Electric dipole;Gauss's law
Electrostatic Potential and Capacitance|Electric potential;Equipotential surfaces;Capacitors;Dielectrics
Current Electricity|Ohm's law and resistivity;Kirchhoff's rules;Cells, EMF and internal resistance;Wheatstone bridge
Moving Charges and Magnetism|Lorentz force;Biot–Savart law;Ampere's law;Moving coil galvanometer
Magnetism and Matter|Bar magnet;Earth's magnetism;Magnetic materials
Electromagnetic Induction|Faraday's law;Lenz's law;Self and mutual inductance;AC generator
Alternating Current|AC circuits;LCR series circuit and resonance;Power factor;Transformers
Electromagnetic Waves|Displacement current;Properties of EM waves;EM spectrum
Ray Optics and Optical Instruments|Reflection and mirrors;Refraction and lenses;Prism and dispersion;Optical instruments
Wave Optics|Huygens principle;Interference and Young's experiment;Diffraction;Polarisation
Dual Nature of Radiation and Matter|Photoelectric effect;Einstein's equation;de Broglie waves
Atoms|Rutherford model;Bohr model;Hydrogen spectrum
Nuclei|Nuclear size and mass;Binding energy;Fission and fusion
Semiconductor Electronics|Intrinsic and extrinsic semiconductors;p-n junction;Diode as a rectifier`},
che:{name:'Chemistry',c:'var(--che)',
11:`Some Basic Concepts of Chemistry|Mole concept;Atomic and molecular masses;Stoichiometry;Concentration terms
Structure of Atom|Subatomic particles;Bohr's model;Quantum numbers;Electronic configuration
Classification of Elements and Periodicity|Modern periodic table;Periodic trends;Ionisation enthalpy and electronegativity
Chemical Bonding and Molecular Structure|Ionic and covalent bonds;VSEPR theory;Hybridisation;Molecular orbital theory
Thermodynamics|First law and enthalpy;Hess's law;Entropy and Gibbs energy
Equilibrium|Law of chemical equilibrium;Le Chatelier's principle;Ionic equilibrium and pH;Buffers and solubility product
Redox Reactions|Oxidation number;Balancing redox reactions;Redox in electrode processes
Organic Chemistry – Some Basic Principles and Techniques|IUPAC nomenclature;Isomerism;Electronic effects;Reaction intermediates
Hydrocarbons|Alkanes;Alkenes;Alkynes;Aromatic hydrocarbons`,
12:`Solutions|Concentration of solutions;Raoult's law;Colligative properties;Van't Hoff factor
Electrochemistry|Galvanic cells;Nernst equation;Conductance;Electrolysis
Chemical Kinetics|Rate of reaction;Order and molecularity;Integrated rate laws;Arrhenius equation
p-Block Elements|Group 15 elements;Group 16 elements;Group 17 elements;Group 18 elements
The d- and f-Block Elements|Properties of transition elements;KMnO4 and K2Cr2O7;Lanthanoids and actinoids
Coordination Compounds|Werner's theory;Nomenclature and isomerism;Valence bond theory;Crystal field theory
Haloalkanes and Haloarenes|Preparation;SN1 and SN2 reactions;Reactions of haloarenes
Alcohols, Phenols and Ethers|Preparation;Acidity of phenols;Reactions of alcohols and ethers
Aldehydes, Ketones and Carboxylic Acids|Nucleophilic addition;Named reactions;Acidity of carboxylic acids
Amines|Classification and preparation;Basicity of amines;Diazonium salts
Biomolecules|Carbohydrates;Proteins;Enzymes and vitamins;Nucleic acids`},
bio:{name:'Biology',c:'var(--bio)',
11:`The Living World|Characteristics of living organisms;Taxonomic categories;Taxonomical aids
Biological Classification|Five kingdom classification;Monera and Protista;Fungi;Viruses, viroids and lichens
Plant Kingdom|Algae;Bryophytes;Pteridophytes;Gymnosperms and angiosperms
Animal Kingdom|Basis of classification;Non-chordates;Chordates
Morphology of Flowering Plants|Root, stem and leaf;Inflorescence and flower;Fruit and seed;Floral formula
Anatomy of Flowering Plants|Tissues;Tissue systems;Dicot and monocot anatomy;Secondary growth
Structural Organisation in Animals|Animal tissues;Frog morphology and anatomy
Cell: The Unit of Life|Cell theory;Prokaryotic cells;Eukaryotic cell organelles
Biomolecules|Proteins, lipids and carbohydrates;Nucleic acids;Enzymes
Cell Cycle and Cell Division|Phases of the cell cycle;Mitosis;Meiosis
Photosynthesis in Higher Plants|Pigments and light reaction;Electron transport;Calvin cycle;C4 pathway and photorespiration
Respiration in Plants|Glycolysis;Fermentation;Krebs cycle;Electron transport system and respiratory quotient
Plant Growth and Development|Growth and differentiation;Plant growth regulators
Breathing and Exchange of Gases|Respiratory organs;Mechanism of breathing;Transport of gases;Disorders
Body Fluids and Circulation|Blood and lymph;Human heart and cardiac cycle;ECG;Circulatory disorders
Excretory Products and their Elimination|Human excretory system;Urine formation;Regulation of kidney function
Locomotion and Movement|Types of movement;Muscle contraction;Skeletal system and joints
Neural Control and Coordination|Neuron and nerve impulse;Central nervous system;Reflex action
Chemical Coordination and Integration|Endocrine glands;Hormones and their actions;Mechanism of hormone action`,
12:`Sexual Reproduction in Flowering Plants|Pre-fertilisation events;Pollination;Double fertilisation;Apomixis and polyembryony
Human Reproduction|Male and female reproductive systems;Gametogenesis;Menstrual cycle;Fertilisation and pregnancy
Reproductive Health|Population control;Contraception;STIs and infertility
Principles of Inheritance and Variation|Mendel's laws;Incomplete dominance and codominance;Linkage and sex determination;Genetic disorders
Molecular Basis of Inheritance|DNA structure and replication;Transcription;Genetic code and translation;Lac operon and human genome
Evolution|Origin of life;Evidence for evolution;Natural selection and Hardy–Weinberg;Human evolution
Human Health and Disease|Common diseases;Immunity;AIDS and cancer;Drugs and alcohol abuse
Microbes in Human Welfare|Household and industrial products;Sewage treatment;Biogas and biocontrol
Biotechnology: Principles and Processes|Restriction enzymes;Cloning vectors;PCR and gel electrophoresis
Biotechnology and its Applications|Applications in agriculture;Applications in medicine;Transgenic animals and ethics
Organisms and Populations|Population attributes;Population growth;Population interactions
Ecosystem|Productivity and decomposition;Energy flow;Ecological pyramids
Biodiversity and Conservation|Patterns of biodiversity;Loss of biodiversity;Conservation strategies`},
mat:{name:'Maths',c:'var(--mat)',
11:`Sets|Types of sets;Venn diagrams;Operations on sets
Relations and Functions|Cartesian product;Relations;Functions and graphs
Trigonometric Functions|Radian measure;Trigonometric identities;Compound angles
Complex Numbers and Quadratic Equations|Algebra of complex numbers;Modulus and argument;Quadratic equations
Linear Inequalities|Inequalities in one variable;Graphical solution
Permutations and Combinations|Fundamental principle of counting;Permutations;Combinations
Binomial Theorem|Binomial expansion;General and middle terms
Sequences and Series|Arithmetic progression;Geometric progression;AM–GM relation
Straight Lines|Slope of a line;Forms of equation of a line;Distance of a point from a line
Conic Sections|Circle;Parabola;Ellipse;Hyperbola
Introduction to Three Dimensional Geometry|Coordinate axes and planes;Distance formula
Limits and Derivatives|Limits;Standard limits;Derivatives from first principles
Statistics|Mean deviation;Variance and standard deviation
Probability|Sample space and events;Axiomatic probability`,
12:`Relations and Functions|Types of relations;Types of functions;Composition and invertible functions
Inverse Trigonometric Functions|Principal values;Properties of inverse functions
Matrices|Types of matrices;Matrix operations;Transpose and symmetric matrices;Inverse of a matrix
Determinants|Properties of determinants;Area of triangle;Adjoint and inverse;Solving linear equations
Continuity and Differentiability|Continuity;Chain rule;Implicit and logarithmic differentiation;Second order derivatives
Application of Derivatives|Rate of change;Increasing and decreasing functions;Maxima and minima
Integrals|Integration by substitution;Integration by parts;Partial fractions;Definite integrals
Application of Integrals|Area under curves;Area between two curves
Differential Equations|Order and degree;Variable separable;Linear differential equations
Vector Algebra|Types of vectors;Dot product;Cross product
Three Dimensional Geometry|Direction cosines;Equation of a line;Shortest distance between lines
Linear Programming|Formulation;Graphical method
Probability|Conditional probability;Bayes' theorem;Random variables and distributions`}
};

const parse = (s: string): Lesson[] =>
  s.trim().split('\n').map((l) => {
    const [ch, t] = l.split('|');
    return { ch: ch.trim(), t: t.split(';').map((x) => x.trim()) };
  });

export const SUB = Object.fromEntries(
  Object.entries(RAW).map(([k, v]) => [k, { name: v.name, c: v.c, 11: parse(v[11]), 12: parse(v[12]) }]),
) as Record<SubjectKey, Subject>;
export const SUBJECT_KEYS = Object.keys(SUB) as SubjectKey[];

export type SectionKey = 'lectures' | 'tests' | 'materials' | 'mindmaps';
export const SEC: Record<SectionKey, { label: string; verb: string; kind: string }> = {
  lectures: { label: 'Lectures', verb: 'Watch', kind: 'lecture video' },
  tests: { label: 'Tests', verb: 'Attempt', kind: 'topic test' },
  materials: { label: 'Study materials', verb: 'Open', kind: 'study material' },
  mindmaps: { label: 'Mind maps', verb: 'View', kind: 'mind map' },
};
export const isSection = (s: string): s is SectionKey => s in SEC;

export const nTopics = (sub: SubjectKey, cls?: ClassNo) =>
  (cls ? [cls] : ([11, 12] as ClassNo[])).reduce((a, c) => a + SUB[sub][c].reduce((x, l) => x + l.t.length, 0), 0);
export const TOTAL_LESSONS = SUBJECT_KEYS.reduce((a, k) => a + SUB[k][11].length + SUB[k][12].length, 0);
export const TOTAL_TOPICS = SUBJECT_KEYS.reduce((a, k) => a + nTopics(k), 0);

export const PAT = {
  NEET: { sec: 'Physics, Chemistry, Biology', dur: 200, pos: 4, neg: 1 },
  JEE: { sec: 'Physics, Chemistry, Mathematics', dur: 180, pos: 4, neg: 1 },
  Custom: { sec: 'General', dur: 60, pos: 4, neg: 1 },
} as const;
export type Pattern = keyof typeof PAT;

/* Static, trusted SVG markup */
export const ICON: Record<SubjectKey, string> ={phy:'<circle cx="32" cy="32" r="6" fill="#fff"/><ellipse cx="32" cy="32" rx="28" ry="10" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="32" cy="32" rx="28" ry="10" transform="rotate(60 32 32)" fill="none" stroke="#fff" stroke-width="3"/><ellipse cx="32" cy="32" rx="28" ry="10" transform="rotate(120 32 32)" fill="none" stroke="#fff" stroke-width="3"/>',
che:'<path d="M24 6h16M28 6v18L12 54a4 4 0 0 0 4 6h32a4 4 0 0 0 4-6L36 24V6" fill="none" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/><path d="M18 44h28l6 10a4 4 0 0 1-4 6H16a4 4 0 0 1-4-6z" fill="#fff"/>',
bio:'<path d="M20 4c0 18 24 18 24 28S20 42 20 60M44 4c0 18-24 18-24 28s24 10 24 28" fill="none" stroke="#fff" stroke-width="3.5"/><path d="M23 14h18M22 50h20M26 24h12M26 40h12" stroke="#fff" stroke-width="3"/>',
mat:'<path d="M8 56 30 8l4 8M14 32h28M44 22v34M36 40h16" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'};
export const SICON: Record<SectionKey, string> ={lectures:'<path d="M8 5v14l11-7z" fill="currentColor"/>',tests:'<path d="M9 11l3 3 8-8M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',materials:'<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>',mindmaps:'<circle cx="12" cy="12" r="3" fill="currentColor"/><circle cx="4" cy="5" r="2" fill="currentColor"/><circle cx="20" cy="5" r="2" fill="currentColor"/><circle cx="4" cy="19" r="2" fill="currentColor"/><circle cx="20" cy="19" r="2" fill="currentColor"/><path d="M6 6l4 4M18 6l-4 4M6 18l4-4M18 18l-4-4" stroke="currentColor" stroke-width="2"/>'};
export const BOARD =`<svg class="boardart" viewBox="0 0 520 340" fill="none" stroke="#f3f1e7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
<rect x="10" y="10" width="500" height="296" rx="14" fill="#06402f" stroke="#8a5a34" stroke-width="12"/>
<rect x="22" y="22" width="476" height="272" rx="6" fill="#084634" stroke="none"/>
<g stroke-width="2.4" opacity=".92"><circle cx="110" cy="100" r="7" fill="#f3f1e7"/><ellipse cx="110" cy="100" rx="52" ry="18"/><ellipse cx="110" cy="100" rx="52" ry="18" transform="rotate(60 110 100)"/><ellipse cx="110" cy="100" rx="52" ry="18" transform="rotate(120 110 100)"/></g>
<g stroke-width="2.4" opacity=".9"><path d="M262 58l26 15v30l-26 15-26-15V73z"/><circle cx="262" cy="88" r="11"/><path d="M288 73l22-12M236 103l-20 12"/></g>
<g stroke="#ffb08f" stroke-width="2.4"><path d="M390 50c0 28 40 28 40 56s-40 28-40 56M430 50c0 28-40 28-40 56s40 28 40 56"/><path d="M396 66h28M394 146h32M402 92h16M402 120h16"/></g>
<g stroke="#9fd0ff" stroke-width="2.4"><path d="M50 236h150M60 236c14-40 28-40 42 0s28 40 42 0 28-40 42 0"/></g>
<g fill="#f3f1e7" stroke="none" font-family="Figtree,sans-serif" font-weight="600"><text x="232" y="170" font-size="22">PV = nRT</text><text x="232" y="214" font-size="22">∫ eˣ dx = eˣ + C</text><text x="232" y="258" font-size="22">E = hν</text><text x="60" y="190" font-size="16" opacity=".75">F = ma</text></g>
<g stroke="#ffe08a" stroke-width="2.2" opacity=".9"><path d="M420 214l30 30M450 214l-30 30"/><circle cx="436" cy="262" r="0"/></g>
<rect x="120" y="306" width="280" height="12" rx="4" fill="#6e4628" stroke="none"/><rect x="150" y="298" width="40" height="9" rx="3" fill="#f3f1e7" stroke="none"/><rect x="200" y="299" width="26" height="8" rx="3" fill="#ffb08f" stroke="none"/>
</svg>`;
export const RICON: Record<string, string> ={student:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/></svg>',
 parent:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="7" r="3"/><circle cx="17" cy="10" r="2.4"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M14 20c0-2.6 1.4-4.5 3-4.5s4 1.9 4 4.5"/></svg>',
 teacher:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 8h6M7 11h4"/></svg>'};
export const LOCK ='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
