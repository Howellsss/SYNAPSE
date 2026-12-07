/*
  Lawdeck · Faculty Ambassador application form, built in code so it can be
  recreated exactly. Prints the SQL that adds it (supabase/paste/lawdeck-ambassadors-form.sql):
    PRINT_SQL=1 npx vite-node scripts/forms/lawdeck-ambassadors.ts > supabase/paste/lawdeck-ambassadors-form.sql
  Colours and lettering follow the flyer: white, LawDeck gold (#E6B54A / #C9962E), near-black.
*/
import { createDefaultDefinition } from '@/lib/form-definition';
import { DEFAULT_THEME, type FormDefinition, type FormElement, type FormSection, type ElementType, type FieldDefinition } from '@/lib/form-builder-types';

export const FORM_ID = 'd75d756a-ae45-484f-9676-0e660ed33753';
export const SHORT_PATH = '/lawdeck-ambassadors';
const SITE = 'https://synapseconnector.com';
const WHATSAPP_GROUP = 'https://chat.whatsapp.com/HzOb2dvzYxrIBfU4Ia93tE?s=cl&p=i&iam=2';
const ART = `${SITE}/forms/lawdeck`;

const GOLD = '#E6B54A';
const GOLD_DEEP = '#B8860B';
const INK = '#111111';
const BODY = '#3B3B3B';
const MUTED = '#6B6B6B';
const LINE = '#E4E4E7';
const PAGE = '#F4F4F5';
const FONT = 'Montserrat, system-ui, sans-serif';
const TEXT_FONT = 'Poppins, system-ui, sans-serif';

const CATEGORY: Partial<Record<ElementType, FormElement['category']>> = {
  heading: 'content', text: 'content', paragraph: 'content', image: 'content', logo: 'content', divider: 'content', spacer: 'content',
  dropdown: 'choice', file_upload: 'advanced', consent: 'advanced',
};

let order = 0;
const el = (id: string, type: ElementType, rest: Partial<FormElement> = {}): FormElement => ({
  id: `el_${id}`, type, category: CATEGORY[type] ?? 'fields', displayLabel: rest.field?.label ?? type, sortOrder: order++, ...rest,
});
const field = (id: string, label: string, extra: Partial<FieldDefinition> = {}): FieldDefinition => ({
  fieldId: `fld_${id}`, label, required: true, visible: true, mappedContactField: null, ...extra,
});

const elements: FormElement[] = [
  // Intro: the flyer's own artwork, then the call to act now.
  el('logo', 'logo', { content: { imageUrl: `${ART}/lawdeck-logo.webp`, altText: 'Lawdeck' }, style: { textAlign: 'center' } }),
  el('title', 'image', { content: { imageUrl: `${ART}/application-form-faculty-ambassador.webp`, altText: 'Application form: Lawdeck Faculty Ambassador. Be the face of Lawdeck in your university.' }, style: { objectFit: 'contain' } }),
  el('open', 'text', {
    content: { text: 'APPLICATIONS NOW OPEN  ·  ONLY 20 PLACES LEFT' },
    style: { textAlign: 'center', textColor: INK, backgroundColor: GOLD, padding: '11px 16px', borderRadius: '12px', fontSize: '12.5px', fontWeight: 'bold' },
  }),

  // What it takes, and what they get (the flyer's two lists).
  el('req_tag', 'text', { column: 1, content: { text: 'REQUIREMENTS' }, style: { textColor: '#FFFFFF', backgroundColor: INK, padding: '8px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold' } }),
  el('req_list', 'paragraph', {
    column: 1,
    content: { text: '•  Penultimate or final-year law student, or a law graduate\n•  Passionate about academics\n•  Active on social media\n•  Good communication and people skills' },
    style: { fontSize: '14px', textColor: BODY },
  }),
  el('get_tag', 'text', { column: 2, content: { text: 'WHAT YOU GET' }, style: { textColor: INK, backgroundColor: GOLD, padding: '8px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold' } }),
  el('get_list', 'paragraph', {
    column: 2,
    content: { text: '•  Earn a percentage on every student who joins through you\n•  Lawdeck at half the price\n•  Certificate of recognition' },
    style: { fontSize: '14px', textColor: BODY },
  }),

  // About you.
  el('name', 'full_name', { column: 1, field: field('name', 'Full name', { placeholder: 'e.g. Chiamaka Okafor', mappedContactField: 'full_name' }) }),
  el('email', 'email', { column: 2, field: field('email', 'Email address', { placeholder: 'you@example.com', mappedContactField: 'email' }) }),
  el('phone', 'phone', { column: 1, field: field('phone', 'Phone number (WhatsApp)', { placeholder: '803 123 4567', mappedContactField: 'phone', phoneCountry: 'NG' }) }),
  el('university', 'text_field', { column: 2, field: field('university', 'University', { placeholder: 'e.g. University of Port Harcourt' }) }),
  el('level', 'dropdown', {
    column: 1,
    field: field('level', 'Where you are now', { placeholder: 'Choose one', options: ['400 Level (penultimate year)', '500 Level (final year)', 'Nigerian Law School', 'Law graduate'] }),
  }),
  el('social', 'text_field', { column: 2, field: field('social', 'Your most active social media handle', { placeholder: '@yourhandle', description: 'Instagram, X or TikTok.' }) }),

  // Your story.
  el('story', 'long_text', {
    field: field('story', 'Tell us about a time you took responsibility and delivered', {
      description: 'What was the situation, what did you do, and what came of it?',
      placeholder: 'Share the story…', validation: { minLength: 80, maxLength: 2000 },
    }),
  }),
  el('why', 'long_text', {
    field: field('why', 'Why would you like to be a Lawdeck Faculty Ambassador?', {
      placeholder: 'In your own words…', validation: { minLength: 50, maxLength: 1500 },
    }),
  }),

  // You and Lawdeck.
  el('screenshot', 'file_upload', {
    field: field('screenshot', 'A screenshot of your Lawdeck account', {
      description: 'PNG, JPG or WebP, up to 10 MB.', allowedFileTypes: ['png', 'jpg', 'jpeg', 'webp'], maxFileSizeMB: 10,
    }),
  }),
  el('features_intro', 'text', { content: { text: 'Your three best Lawdeck features' }, style: { fontSize: '14px', fontWeight: 'semibold', textColor: INK } }),
  el('feature1', 'text_field', { style: { width: 'third' }, field: field('feature1', '1st', { placeholder: 'e.g. Past questions' }) }),
  el('feature2', 'text_field', { style: { width: 'third' }, field: field('feature2', '2nd', { placeholder: 'Your second pick' }) }),
  el('feature3', 'text_field', { style: { width: 'third' }, field: field('feature3', '3rd', { placeholder: 'Your third pick' }) }),

  // The one-minute pitch.
  el('pitch_how', 'paragraph', {
    content: { text: 'Record a 1-minute video introducing yourself: your name, your university and your level. Then tell us what the future looks like for Lawdeck in your school, and your favourite Lawdeck feature.' },
    style: { fontSize: '14px', textColor: BODY },
  }),
  el('pitch_video', 'file_upload', {
    field: field('pitch_video', 'Upload your pitch video', {
      required: false,
      description: 'MP4, MOV or WebM, up to 50 MB. Recording in 720p keeps a one-minute video under the limit.',
      allowedFileTypes: ['mp4', 'mov', 'webm'], maxFileSizeMB: 50,
    }),
  }),
  el('pitch', 'website', {
    field: field('pitch', 'Or paste a link to it', {
      required: false, placeholder: 'https://',
      description: 'Google Drive, YouTube (unlisted is fine), Instagram or TikTok. Make sure anyone with the link can watch it.',
    }),
  }),

  el('consent', 'consent', {
    content: { text: 'I confirm that the details I have shared are true, and I agree that Lawdeck may contact me about this application.' },
    field: field('consent', 'Consent'),
  }),
];

const byId = Object.fromEntries(elements.map((e) => [e.id, e]));
const ids = (...names: string[]) => names.map((n) => `el_${n}`);
const section = (id: string, cols: 1 | 2, names: string[], extra: Partial<FormSection> = {}): FormSection => ({
  id: `sec_${id}`, name: id, visible: true, columnCount: cols, elementIds: ids(...names), ...extra,
});

const sections: FormSection[] = [
  section('intro', 1, ['logo', 'title', 'open']),
  section('perks', 2, ['req_tag', 'req_list', 'get_tag', 'get_list'], { style: { marginBottom: '36px' } }),
  section('you', 2, ['name', 'email', 'phone', 'university', 'level', 'social'], { title: 'About you', description: 'The basics, so we can reach you.' }),
  section('story', 1, ['story', 'why'], { title: 'Your story' }),
  section('lawdeck', 1, ['screenshot', 'features_intro', 'feature1', 'feature2', 'feature3'], { title: 'You and Lawdeck' }),
  section('pitch', 1, ['pitch_how', 'pitch_video', 'pitch'], { title: 'Your 1-minute pitch', description: 'Upload the video, or paste a link to it. One of the two is needed.' }),
  section('finish', 1, ['consent']),
];

export function definition(): FormDefinition {
  const base = createDefaultDefinition('Lawdeck · Faculty Ambassador Application');
  const pageId = 'pg_main';
  return {
    ...base,
    pages: [{ id: pageId, name: 'Application', sectionIds: sections.map((s) => s.id), visible: true }],
    sections: Object.fromEntries(sections.map((s) => [s.id, s])),
    elements: byId,
    // The pitch video: an upload or a link, at least one of them.
    logic: [
      { id: 'rule_video_or_link', targetElementId: 'el_pitch', action: 'require', triggerFieldId: 'fld_pitch_video', operator: 'is_empty', triggerValue: '' },
      { id: 'rule_link_or_video', targetElementId: 'el_pitch_video', action: 'require', triggerFieldId: 'fld_pitch', operator: 'is_empty', triggerValue: '' },
    ],
    header: { enabled: false, showLogo: false, showTitle: false, showDescription: false, showProgress: false },
    footer: { enabled: false, content: '' },
    theme: {
      ...DEFAULT_THEME,
      primaryColor: INK, backgroundColor: PAGE, fontFamily: TEXT_FONT, buttonColor: INK, buttonTextColor: '#FFFFFF',
      inputBorderColor: LINE, inputBorderRadius: '10px', maxFormWidth: '680px',
      layoutPreset: 'card',
      colors: {
        pageBackground: PAGE, surfaceBackground: '#FFFFFF', primary: INK, secondary: GOLD, heading: INK, bodyText: BODY, mutedText: MUTED,
        border: LINE, inputBackground: '#FFFFFF', inputText: INK, buttonBg: INK, buttonText: '#FFFFFF', error: '#C62828', success: '#2E7D32', focusRing: GOLD,
      },
      typography: {
        ...DEFAULT_THEME.typography,
        primaryFont: TEXT_FONT, headingFont: FONT, bodyFont: TEXT_FONT,
        headingSize: '24px', headingWeight: '800', headingLetterSpacing: '-0.01em',
        bodySize: '14px', labelSize: '13.5px', labelWeight: '600', buttonSize: '15px', buttonWeight: '700',
      },
      layout: { formWidth: 'standard', contentAlign: 'left', sectionSpacing: 30, fieldSpacing: 16, pagePadding: 32, columnGap: 16, containerRadius: 'large', containerShadow: 'medium' },
      fieldStyle: {
        ...DEFAULT_THEME.fieldStyle,
        background: '#FFFFFF', textColor: INK, border: LINE, borderRadius: 'medium', focusBorder: GOLD_DEEP, placeholderColor: '#A1A1AA',
        height: 46, labelColor: INK, labelSize: '13.5px', labelWeight: '600', helpTextColor: MUTED, errorColor: '#C62828',
      },
      buttonStyle: { background: INK, textColor: '#FFFFFF', border: INK, borderRadius: 'medium', height: 52, width: 'full', padding: 18, font: FONT, weight: '700', align: 'center', style: 'filled' },
      background: { ...DEFAULT_THEME.background, type: 'solid', color: PAGE },
      branding: { ...DEFAULT_THEME.branding, companyName: 'Lawdeck', logoUrl: '', footerText: 'mylawdeck.com' },
      progress: { ...DEFAULT_THEME.progress, color: GOLD },
    },
    settings: {
      ...base.settings,
      createContact: true, updateContact: true, autoTags: ['Lawdeck ambassador applicant'],
      successMessage: 'Application received. Thank you!',
      redirectUrl: WHATSAPP_GROUP,
      submitLabel: 'Submit application',
      presentation: 'one_page', spamProtection: true, rememberRespondent: false,
    },
    notifications: {
      ...base.notifications,
      // After applying: a moment on the thank-you card, then on to the applicants' WhatsApp group.
      postSubmission: {
        ...base.notifications.postSubmission,
        type: 'redirect',
        redirectUrl: WHATSAPP_GROUP,
        thankYouPage: {
          heading: 'Application received',
          message: 'Thank you for applying to be a Lawdeck Faculty Ambassador. Join the applicants’ WhatsApp group for updates.',
          imageUrl: null, buttonText: 'Join the WhatsApp group', buttonLink: WHATSAPP_GROUP,
        },
      },
    },
  };
}

const sql = (s: string) => `'${s.replace(/'/g, "''")}'`;

if (process.env.PRINT_SQL) {
  const def = JSON.stringify(definition());
  process.stdout.write(`-- ONE FILE TO PASTE into Supabase → SQL Editor → Run.
-- Lawdeck · Faculty Ambassador application: adds the form, published, to the Lawdeck workspace.
-- Link: ${SITE}${SHORT_PATH}  (same as ${SITE}/f/${FORM_ID})
-- Safe to run more than once: running it again updates the form to this version.
-- Made by scripts/forms/lawdeck-ambassadors.ts; don't edit here.

DO $$
DECLARE ws uuid; owner uuid; n int; pick text := '%lawdeck%';
BEGIN
  -- The Lawdeck workspace if there is one, otherwise Howells's own workspace.
  SELECT count(*) INTO n FROM workspaces WHERE name ILIKE pick;
  IF n = 0 THEN pick := '%howell%'; SELECT count(*) INTO n FROM workspaces WHERE name ILIKE pick; END IF;
  IF n <> 1 THEN
    RAISE EXCEPTION 'Could not tell which workspace the form belongs in (% match "%"). Workspaces: %', n, pick,
      (SELECT string_agg(name, ', ' ORDER BY name) FROM workspaces);
  END IF;
  SELECT id, owner_id INTO ws, owner FROM workspaces WHERE name ILIKE pick;

  INSERT INTO forms (id, workspace_id, owner_id, name, description, type, status, success_message, create_contact, update_contact, auto_tags, definition)
  VALUES (${sql(FORM_ID)}, ws, owner, 'Lawdeck · Faculty Ambassador Application',
          'Be the face of Lawdeck in your university. Application form for Faculty Ambassadors.', 'form', 'published',
          'Application received. Thank you!', true, true, '["Lawdeck ambassador applicant"]'::jsonb, ${sql(def)}::jsonb)
  ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, status = 'published',
    success_message = EXCLUDED.success_message, auto_tags = EXCLUDED.auto_tags, definition = EXCLUDED.definition, updated_at = now();
END $$;

SELECT 'Done. The form is live at ${SITE}${SHORT_PATH} (in the workspace "' || w.name || '")' AS result
FROM forms f JOIN workspaces w ON w.id = f.workspace_id WHERE f.id = ${sql(FORM_ID)};
`);
}
