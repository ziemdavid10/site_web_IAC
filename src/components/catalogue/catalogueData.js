// ─────────────────────────────────────────────────────────────────────────────
// Catalogue national des acteurs de l'IA — contenu issu des Termes de Référence
// de l'appel à candidatures (IAC – CAIPI). Mettre à jour ici en cas de
// modification du calendrier ou des conditions.
// ─────────────────────────────────────────────────────────────────────────────
import {
  LuBrain, LuDatabase, LuFactory, LuLanguages, LuScale, LuShieldCheck,
  LuGraduationCap, LuRocket, LuUser, LuBuilding2, LuPlane,
} from 'react-icons/lu';

// Dates de l'appel (heure de Yaoundé, UTC+1)
export const CALL_OPENS_AT = new Date('2026-11-27T00:00:00+01:00');
export const CALL_CLOSES_AT = new Date('2027-02-28T23:59:59+01:00');

export const getCallStatus = (now = new Date()) => {
  if (now < CALL_OPENS_AT) return 'upcoming';
  if (now > CALL_CLOSES_AT) return 'closed';
  return 'open';
};

export const SECRETARIAT = {
  address: 'Route de l\'aéroport, Rond-point Cami-Toyota, Coron, Immeuble Dangote, 2e étage, Yaoundé',
  phones: ['(+237) 222 306 079', '699 089 937', '677 238 022'],
  emails: ['contact@iacameroun.com', 'contact@jciacm.com'],
  dataEmails: ['jcia@iacameroun.com', 'contact@jcia.cm'],
  sites: ['www.iacameroun.com', 'www.jciacm.com'],
};

export const specificObjectives = [
  'Cartographier les experts, entreprises et organisations camerounais de l\'IA, au Cameroun comme à l\'étranger.',
  'Faciliter la mise en relation entre les experts, les institutions publiques, le secteur privé, les investisseurs et les partenaires techniques et financiers.',
  'Mobiliser les compétences de la diaspora camerounaise au profit de l\'écosystème national.',
  'Favoriser la participation des femmes et des jeunes talents dans l\'annuaire.',
  'Constituer une base de référence pour les politiques publiques, les projets de coopération et les médias.',
  'Promouvoir une intelligence artificielle éthique, inclusive et responsable.',
];

export const expectedResults = [
  { value: '300+', label: 'fiches validées' },
  { value: '30 %', label: 'au moins portées par des femmes' },
  { value: '2', label: 'ancrages équilibrés : Cameroun & diaspora' },
  { value: '8', label: 'domaines de l\'IA couverts' },
];

export const candidateProfiles = [
  {
    icon: LuUser,
    title: 'Personnes physiques',
    text: 'Experts, chercheurs, enseignants-chercheurs, ingénieurs, data scientists, développeurs, consultants, formateurs, juristes et spécialistes de l\'éthique de l\'IA, etc.',
    condition: 'Au moins 2 années d\'expérience ou une production attestée (projets, publications, brevets, enseignements, réalisations) dans le domaine de l\'IA.',
  },
  {
    icon: LuBuilding2,
    title: 'Personnes morales',
    text: 'Entreprises, startups, cabinets, laboratoires, centres de recherche, associations et organisations dirigés ou fondés par des Camerounais.',
    condition: 'L\'IA doit constituer une activité réelle et démontrable de l\'organisation.',
  },
  {
    icon: LuPlane,
    title: 'Membres de la diaspora',
    text: 'Camerounais établis à l\'étranger, y compris les binationaux, à titre individuel ou au sein d\'entreprises, d\'universités, d\'organisations internationales ou de centres de recherche.',
    condition: 'Les organisations promues par des Camerounais de l\'étranger sont également éligibles.',
  },
];

export const domains = [
  { icon: LuBrain, title: 'Fondements et développement', examples: 'Apprentissage automatique, apprentissage profond, traitement du langage naturel, vision par ordinateur, IA générative, robotique.' },
  { icon: LuDatabase, title: 'Données et infrastructures', examples: 'Science des données, ingénierie des données, cloud, calcul, MLOps.' },
  { icon: LuFactory, title: 'Applications sectorielles', examples: 'Santé, agriculture, éducation, finance, administration, énergie, transport, industries créatives.' },
  { icon: LuLanguages, title: 'Langues et culture', examples: 'Traitement des langues camerounaises, traduction automatique, patrimoine numérique.' },
  { icon: LuScale, title: 'Gouvernance, droit et éthique', examples: 'Éthique de l\'IA, régulation, protection des données, conformité, politiques publiques.' },
  { icon: LuShieldCheck, title: 'Cybersécurité et confiance', examples: 'Sécurité des systèmes d\'IA, détection des menaces, lutte contre la désinformation.' },
  { icon: LuGraduationCap, title: 'Formation et recherche', examples: 'Enseignement, formation professionnelle, recherche académique, vulgarisation.' },
  { icon: LuRocket, title: 'Entrepreneuriat et financement', examples: 'Startups d\'IA, incubation, accompagnement, investissement.' },
];

export const exclusions = [
  'Les candidats ne justifiant d\'aucune activité ou expertise réelle en intelligence artificielle.',
  'Les candidats de nationalité non camerounaise.',
  'Les dossiers incomplets, contenant des informations inexactes, soumis hors délai ou hors du formulaire officiel.',
  'Les activités contraires à la législation camerounaise, à l\'ordre public ou aux principes de la Recommandation de l\'UNESCO sur l\'éthique de l\'intelligence artificielle.',
  'Les membres du comité de validation, pour leur propre candidature : celle-ci doit être portée et validée par un partenaire institutionnel ou technique (par exemple la Plateforme d\'éthique de l\'IA, la Commission nationale pour l\'UNESCO ou le Ministère des Postes et Télécommunications).',
];

export const requiredDocuments = [
  'Une photo d\'identité du candidat, ou le logo pour une personne morale.',
  'Le CV actualisé (PDF) ou, pour une personne morale, la présentation de l\'organisation.',
  'La copie de la CNI, du récépissé de CNI ou du passeport (PDF).',
  'Pour les personnes morales : le document attestant de l\'existence légale de l\'organisation, le cas échéant, ou l\'attestation d\'incubation et de maturité délivrée par une entité spécialisée réputée, avec imminence de formalisation de l\'entreprise ou de mise en marché des premiers MVP.',
  'Les justificatifs d\'expertise : diplômes, certifications, attestations, publications, liens vers des réalisations ou projets (3 à 5 références maximum).',
  'La fiche de présentation.',
  'L\'autorisation expresse de publication des informations dans l\'annuaire.',
];

export const sheetContent = [
  'Identité : nom et prénom (ou dénomination), pays de résidence, ville',
  'Titre ou fonction, organisation d\'appartenance',
  'Domaines d\'expertise et compétences clés',
  'Secteurs d\'application',
  'Présentation en cinq (5) lignes maximum',
  'Principales réalisations et références',
  'Langues de travail',
  'Disponibilité pour des missions, collaborations, mentorat ou interventions (expertise, conférences, formation)',
  'Coordonnées de contact à publier (courriel, téléphone, site web, LinkedIn) : le candidat choisit lesquelles figureront dans l\'annuaire',
];

export const sheetFormat = [
  'PDF, deux (2) pages maximum',
  'Format A4, Times New Roman 12, interligne 1,5',
  'Rédaction en français ou en anglais',
];

export const validationSteps = [
  { title: 'Vérification administrative', text: 'Le secrétariat contrôle la complétude du dossier, la nationalité du candidat et le respect des délais.' },
  { title: 'Examen des profils', text: 'Le comité de validation évalue la réalité et le niveau de l\'expertise selon la grille de notation.' },
  { title: 'Notification', text: 'Chaque candidat est informé individuellement par courriel. Les dossiers non retenus peuvent être complétés et soumis à nouveau.' },
  { title: 'Publication', text: 'Les fiches validées sont intégrées à l\'annuaire, qui est lancé publiquement.' },
];

export const scoringGrid = [
  { criterion: 'Expertise démontrée', desc: 'Qualité et pertinence des diplômes, certifications, publications, réalisations.', weight: 35 },
  { criterion: 'Expérience', desc: 'Durée et diversité de l\'expérience dans le domaine de l\'IA.', weight: 30 },
  { criterion: 'Impact et références', desc: 'Projets menés, clients ou institutions servis, contribution à l\'écosystème.', weight: 20 },
  { criterion: 'Éthique et responsabilité', desc: 'Respect des bonnes pratiques et des principes d\'éthique de l\'IA.', weight: 10 },
  { criterion: 'Qualité du dossier', desc: 'Clarté, cohérence et exhaustivité des informations fournies.', weight: 5 },
];

export const benefits = [
  'Une fiche publique, consultable en ligne, valorisant votre profil et vos réalisations.',
  'Une visibilité auprès des institutions, entreprises, investisseurs, médias et partenaires internationaux.',
  'L\'opportunité d\'être sollicité pour des missions d\'expertise, des jurys, des conférences ou des projets de coopération.',
  'Une mise en réseau avec les autres acteurs camerounais de l\'IA, au Cameroun et dans la diaspora.',
  'Une invitation à la présentation officielle de l\'annuaire.',
];

export const timeline = [
  { date: '27 novembre 2026', label: 'Lancement officiel de l\'appel à candidatures' },
  { date: 'Déc. 2026 – janv. 2027', label: 'Webinaires d\'information et d\'aide à la candidature' },
  { date: '28 février 2027 · 23 h 59', label: 'Clôture de l\'appel à candidatures', highlight: true },
  { date: '1er – 31 mars 2027', label: 'Vérification administrative et examen des profils' },
  { date: '10 avril 2027', label: 'Notification des résultats aux candidats' },
  { date: '27 – 28 avril 2027', label: 'Présentation officielle de l\'annuaire (JCIA 2027, Hilton Hôtel de Yaoundé)' },
];

export const commitments = [
  'Garantir l\'exactitude des informations fournies : toute fausse déclaration entraîne le rejet ou le retrait de la fiche.',
  'Informer le secrétariat de tout changement important affectant la fiche.',
  'Accepter pleinement les Termes de Référence du seul fait de sa participation.',
];

// Options du formulaire
export const domainOptions = domains.map((d) => d.title);
export const availabilityOptions = ['Missions d\'expertise', 'Collaborations', 'Mentorat', 'Conférences', 'Formation'];
export const publishedContactOptions = ['Courriel', 'Téléphone', 'Site web', 'LinkedIn'];
export const experienceOptions = [
  'Moins de 2 ans (avec production attestée)',
  '2 à 5 ans',
  '5 à 10 ans',
  'Plus de 10 ans',
];
