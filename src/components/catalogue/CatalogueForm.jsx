import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  LuUser, LuMail, LuPhone, LuLink, LuMapPin, LuBriefcase, LuBuilding2, LuGlobe, LuLinkedin,
} from 'react-icons/lu';
import FormField from '../forms/FormField';
import ChoiceChips from '../forms/ChoiceChips';
import ConsentField from '../forms/ConsentField';
import Honeypot from '../forms/Honeypot';
import { SubmitButton, FormSuccess, FormError } from '../forms/FormFeedback';
import useForm from '../../hooks/useForm';
import { sendForm } from '../../services/formService';
import {
  required, email, phone, url, minLength, accepted,
} from '../../utils/validators';
import {
  domainOptions, availabilityOptions, publishedContactOptions, experienceOptions,
} from './catalogueData';
import '../forms/Forms.scss';

const PERSON = 'Personne physique';
const ORGANISATION = 'Personne morale (organisation)';
const PRESENTATION_MAX = 600; // ≈ 5 lignes

const maxLength = (n) => (v) => (String(v || '').trim().length > n ? `${n} caractères maximum.` : null);

const schema = {
  candidateType: [required('Indiquez le type de candidature.')],
  ledBy: [required('Ce champ est obligatoire.')],
  fullName: [required()],
  country: [required()],
  city: [required()],
  title: [required()],
  email: [required(), email()],
  phone: [required(), phone()],
  domains: [required('Sélectionnez au moins un domaine.')],
  skills: [required()],
  sectors: [required()],
  experience: [required()],
  presentation: [required(), minLength(80, 'Présentez votre profil en 80 caractères minimum.'), maxLength(PRESENTATION_MAX)],
  achievements: [required()],
  languages: [required()],
  website: [url()],
  linkedin: [url()],
  dossierLink: [required('Indiquez le lien vers votre dossier complet.'), url()],
  nationality: [accepted('La nationalité camerounaise est une condition d\'éligibilité.')],
  publication: [accepted('L\'autorisation de publication est requise.')],
  accuracy: [accepted()],
  consent: [accepted()],
};

const CatalogueForm = () => {
  const initial = useMemo(() => ({
    candidateType: '', ledBy: '', fullName: '', country: '', city: '', title: '', organization: '',
    email: '', phone: '', domains: [], skills: '', sectors: '', experience: '', presentation: '',
    achievements: '', languages: '', availability: [], publishedContacts: [], website: '', linkedin: '',
    dossierLink: '', nationality: false, publication: false, accuracy: false, consent: false,
  }), []);

  const {
    values, status, result, field, setField, handleSubmit, reset, errors,
  } = useForm(initial, schema, (v) => sendForm({
    formName: 'Catalogue national des acteurs de l\'IA',
    subject: `Candidature Catalogue national IA — ${v.fullName} (${v.candidateType})`,
    fromName: v.fullName,
    replyTo: v.email,
    fields: [
      { label: 'Type de candidature', value: v.candidateType },
      { label: 'Candidature portée par', value: v.ledBy },
      { label: v.candidateType === ORGANISATION ? 'Dénomination' : 'Nom et prénom', value: v.fullName },
      { label: 'Pays de résidence', value: v.country },
      { label: 'Ville', value: v.city },
      { label: 'Titre / fonction', value: v.title },
      { label: 'Organisation d\'appartenance', value: v.organization },
      { label: 'E-mail', value: v.email },
      { label: 'Téléphone', value: v.phone },
      { label: 'Domaines d\'expertise', value: v.domains },
      { label: 'Compétences clés', value: v.skills },
      { label: 'Secteurs d\'application', value: v.sectors },
      { label: 'Expérience en IA', value: v.experience },
      { label: 'Présentation', value: v.presentation },
      { label: 'Principales réalisations et références', value: v.achievements },
      { label: 'Langues de travail', value: v.languages },
      { label: 'Disponibilités', value: v.availability },
      { label: 'Coordonnées à publier', value: v.publishedContacts },
      { label: 'Site web', value: v.website },
      { label: 'LinkedIn', value: v.linkedin },
      { label: 'Dossier complet (lien)', value: v.dossierLink },
      { label: 'Nationalité camerounaise attestée', value: v.nationality ? 'Oui' : 'Non' },
      { label: 'Autorisation de publication', value: v.publication ? 'Oui' : 'Non' },
      { label: 'Exactitude des informations et acceptation des TDR', value: v.accuracy ? 'Oui' : 'Non' },
    ],
  }));

  if (status === 'success') {
    return (
      <FormSuccess
        via={result?.via}
        title="Candidature envoyée"
        onReset={reset}
        resetLabel="Déposer une autre candidature"
      />
    );
  }

  const isOrg = values.candidateType === ORGANISATION;
  const chips = (name) => ({
    name, value: values[name], onChange: setField, error: field(name).error,
  });

  return (
    <form className="iac-form" onSubmit={handleSubmit} noValidate>
      <Honeypot />

      <p className="iac-form__note">
        Les pièces justificatives (photo ou logo, CV ou présentation, CNI / passeport, justificatifs
        d'expertise, fiche de présentation PDF de 2 pages maximum) doivent être regroupées dans un
        dossier partagé (Google Drive, OneDrive, Dropbox…) accessible par lien. Les pièces d'identité
        ne sont jamais publiées.
      </p>

      <div className="iac-form__row">
        <FormField label="Type de candidature" as="select" options={[PERSON, ORGANISATION]} {...field('candidateType')} />
        <FormField
          label={isOrg ? 'Organisation dirigée ou fondée par' : 'Vous êtes'}
          as="select"
          options={isOrg ? ['Une femme', 'Un homme', 'Une équipe mixte'] : ['Une femme', 'Un homme']}
          {...field('ledBy')}
        />
      </div>

      <FormField
        label={isOrg ? 'Dénomination de l\'organisation' : 'Nom et prénom'}
        icon={isOrg ? LuBuilding2 : LuUser}
        autoComplete={isOrg ? 'organization' : 'name'}
        {...field('fullName')}
      />
      <div className="iac-form__row">
        <FormField label="Pays de résidence" icon={LuMapPin} autoComplete="country-name" {...field('country')} />
        <FormField label="Ville" autoComplete="address-level2" {...field('city')} />
      </div>
      <div className="iac-form__row">
        <FormField
          label={isOrg ? 'Nature de l\'organisation' : 'Titre ou fonction'}
          icon={LuBriefcase}
          placeholder={isOrg ? 'Startup, laboratoire, association…' : 'Ex. Data scientist, enseignant-chercheur…'}
          {...field('title')}
        />
        <FormField
          label={isOrg ? 'Responsable / représentant' : 'Organisation d\'appartenance'}
          {...field('organization')}
        />
      </div>
      <div className="iac-form__row">
        <FormField label="E-mail" type="email" icon={LuMail} autoComplete="email" {...field('email')} />
        <FormField label="Téléphone" type="tel" icon={LuPhone} autoComplete="tel" placeholder="+237 6XX XX XX XX" {...field('phone')} />
      </div>

      <ChoiceChips legend="Domaines d'expertise *" options={domainOptions} {...chips('domains')} />
      <FormField label="Compétences clés" placeholder="Ex. NLP, vision par ordinateur, MLOps, régulation des données…" {...field('skills')} />
      <div className="iac-form__row">
        <FormField label="Secteurs d'application" placeholder="Ex. santé, agriculture, finance…" {...field('sectors')} />
        <FormField label="Expérience dans l'IA" as="select" options={experienceOptions} {...field('experience')} />
      </div>
      <FormField
        label="Présentation (5 lignes maximum)"
        as="textarea"
        placeholder="Présentez votre profil ou votre organisation en quelques lignes."
        hint={`${values.presentation.trim().length} / ${PRESENTATION_MAX} caractères (80 minimum)`}
        maxLength={PRESENTATION_MAX + 50}
        {...field('presentation')}
      />
      <FormField
        label="Principales réalisations et références"
        as="textarea"
        placeholder="3 à 5 références : projets, publications, brevets, clients, enseignements…"
        {...field('achievements')}
      />
      <FormField label="Langues de travail" placeholder="Ex. français, anglais…" {...field('languages')} />

      <ChoiceChips
        legend="Disponibilité pour"
        hint="Facultatif — plusieurs choix possibles."
        options={availabilityOptions}
        {...chips('availability')}
      />
      <ChoiceChips
        legend="Coordonnées à publier dans l'annuaire"
        hint="Seules les coordonnées cochées figureront sur votre fiche publique."
        options={publishedContactOptions}
        {...chips('publishedContacts')}
      />
      <div className="iac-form__row">
        <FormField label="Site web" type="url" icon={LuGlobe} placeholder="https://…" {...field('website')} />
        <FormField label="LinkedIn" type="url" icon={LuLinkedin} placeholder="https://linkedin.com/in/…" {...field('linkedin')} />
      </div>

      <FormField
        label="Lien vers votre dossier complet"
        type="url"
        icon={LuLink}
        placeholder="https://drive.google.com/…"
        hint="Vérifiez que le lien est accessible sans demande d'autorisation."
        {...field('dossierLink')}
      />

      <ConsentField {...field('nationality')} checked={values.nationality}>
        J'atteste être de nationalité camerounaise{isOrg ? ' (ou que l\'organisation est dirigée, fondée ou promue par des Camerounais)' : ''}.
      </ConsentField>
      <ConsentField {...field('publication')} checked={values.publication}>
        J'autorise expressément IAC – CAIPI à publier dans l'annuaire les informations de ma fiche
        et les coordonnées que j'ai choisies.
      </ConsentField>
      <ConsentField {...field('accuracy')} checked={values.accuracy}>
        Je garantis l'exactitude des informations fournies et j'accepte les Termes de Référence de l'appel.
      </ConsentField>
      <ConsentField {...field('consent')} checked={values.consent}>
        J'accepte que mes données soient traitées aux seules fins de la constitution, de la publication
        et de l'actualisation de l'annuaire, conformément à la{' '}
        <Link to="/confidentialite" target="_blank">politique de confidentialité</Link>.
      </ConsentField>

      {status === 'error' && <FormError />}
      {Object.keys(errors).length > 0 && status !== 'sending' && (
        <p className="form-field__error" role="status">Certains champs sont à compléter ou à corriger.</p>
      )}
      <SubmitButton status={status}>Envoyer ma candidature</SubmitButton>
      <p className="iac-form__legend"><span className="form-field__req">*</span> Champs obligatoires</p>
    </form>
  );
};

export default CatalogueForm;
