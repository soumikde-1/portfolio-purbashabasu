import anchorPortraitImg from '../assets/images/purbasha_portrait.png';
import heroStudioImg from '../assets/images/hero_broadcast_studio_1798439836570.jpg';
import anchoringStudioImg from '../assets/images/track_anchoring_studio_1798439836483.jpg';
import fieldReportingImg from '../assets/images/track_field_reporting_1798439835892.jpg';
import voiceoverBoothImg from '../assets/images/track_voiceover_booth_1798439836529.jpg';
import voiceDictionStudioImg from '../assets/images/voice_diction_studio_1798473228262.jpg';
import cameraSuiteImg from '../assets/images/media_camera_lens_1798439836046.jpg';

/**
 * Centralized portfolio content for Purbasha Basu.
 */
export const PORTRAIT_IMAGE_SRC: string = anchorPortraitImg;
export const PORTRAIT_ALT =
  'Purbasha Basu — Broadcast Anchor, Field Reporter and Voice-Over Artist';
export const PORTRAIT_OBJECT_POSITION = 'object-bottom';

export const HERO_STUDIO_IMAGE: string = heroStudioImg;
export const ANCHORING_STUDIO_IMAGE: string = anchoringStudioImg;
export const CAMERA_SUITE_IMAGE: string = cameraSuiteImg;
export const VOICEOVER_BOOTH_IMAGE: string = voiceoverBoothImg;
export const VOICE_DICTION_IMAGE: string = voiceDictionStudioImg;

export type TabId =
  | 'overview'
  | 'experience'
  | 'education'
  | 'capabilities'
  | 'contact';

export interface NavTab {
  id: TabId;
  label: string;
  shortLabel: string;
}

export const NAV_TABS: NavTab[] = [
  { id: 'overview', label: 'Overview', shortLabel: 'Overview' },
  { id: 'experience', label: 'Experience', shortLabel: 'Experience' },
  { id: 'education', label: 'Education & Training', shortLabel: 'Education' },
  { id: 'capabilities', label: 'Capabilities & Interests', shortLabel: 'Capabilities' },
  { id: 'contact', label: 'Contact', shortLabel: 'Contact' },
];

export const PROFILE = {
  fullName: 'PURBASHA BASU',
  signatureName: 'Purbasha Basu',
  monogram: 'PB',
  roleSubtitle: 'Anchor • Field Reporter • Voice-Over Artist',
  objective:
    'To begin my career as an Anchor in a professional environment where I can utilize my communication, presentation, and public speaking skills. I aim to create engaging experiences for audiences while continuously developing my confidence, creativity, and hosting abilities.',
  permanentLocation: 'Siliguri',
  currentLocation: 'Kolkata, West Bengal',
  phone: '8250789938',
  whatsappNumber: '918250789938',
  email: 'purbashabasu006@gmail.com',
  footerTagline:
    'Broadcast Anchor, Field Reporter & Voice-Over Artist — available for studio programs, live events, and voice productions.',
};

export const GOOGLE_SEARCH_QUERY = 'journalist purbasha basu';
export const GOOGLE_SEARCH_URL = `https://www.google.com/search?q=${encodeURIComponent(
  GOOGLE_SEARCH_QUERY
)}`;

export interface SocialLink {
  id: 'instagram' | 'facebook' | 'linkedin';
  label: string;
  handle: string;
  url: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@anchor_purbashabasu',
    url: 'https://www.instagram.com/anchor_purbashabasu',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'Facebook Profile',
    url: 'https://www.facebook.com/share/1XTNUSsH7W/',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'in/purbasha-basu',
    url: 'https://www.linkedin.com/in/purbasha-basu-736412428',
  },
];

export const MARQUEE_ITEMS: string[] = [
  'Anchoring & Event Hosting',
  'Field Reporting',
  'Voice-Over Artistry',
  'Durgapur 24 X 7',
  'Aarohi News Bangla',
  'SGN News',
  'Bengali · English · Hindi',
  'Kolkata & Siliguri',
];

export interface MediaTrack {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const MEDIA_TRACKS: MediaTrack[] = [
  {
    number: '01',
    title: 'Anchoring & Event Hosting',
    description:
      'Composed script reading, clear camera presence, and attentive audience engagement shaped for news broadcasts, live discussions, and hosted events.',
    image: anchoringStudioImg,
    imageAlt: 'Modern television news anchor desk with microphone and broadcast scripts',
  },
  {
    number: '02',
    title: 'Field Reporting',
    description:
      'On-ground news reporting and field coordination delivered with clarity, adaptability, and confidence under live broadcast timelines.',
    image: fieldReportingImg,
    imageAlt: 'Broadcast reporter handheld microphone overlooking warm twilight city avenue',
  },
  {
    number: '03',
    title: 'Voice-Over Artistry',
    description:
      'Expressive voice delivery grounded in crisp pronunciation, balanced pacing, and appropriate tone across media and broadcast assignments.',
    image: voiceoverBoothImg,
    imageAlt: 'Studio condenser microphone and headphones inside a voice-over booth',
  },
];

export interface MediaGalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
}

export const MEDIA_GALLERY: MediaGalleryItem[] = [
  {
    id: 'studio-desk',
    title: 'Broadcast Studio Desk',
    category: 'Anchoring & Hosting',
    caption:
      'Newsroom anchor desk environment reflecting studio presentation, script delivery, and audience engagement.',
    image: heroStudioImg,
    alt: 'Wide view of a modern television news broadcast studio desk at dusk',
  },
  {
    id: 'control-camera',
    title: 'Camera & Control Suite',
    category: 'News Production',
    caption:
      'Close look at studio camera framing, teleprompter alignment, and coordinated broadcast workflows.',
    image: cameraSuiteImg,
    alt: 'Professional television broadcast camera on tripod inside a newsroom suite',
  },
  {
    id: 'field-evening',
    title: 'On-Ground Field Coverage',
    category: 'Field Reporting',
    caption:
      'Evening outdoor reporting atmosphere highlighting adaptability and live ground coordination.',
    image: fieldReportingImg,
    alt: 'Handheld broadcast microphone on an evening city street for field reporting',
  },
  {
    id: 'voice-booth',
    title: 'Voice-Over Recording Booth',
    category: 'Voice-Over',
    caption:
      'Sound-treated recording space representing clear pronunciation, vocal warmth, and balanced pacing.',
    image: voiceoverBoothImg,
    alt: 'Condenser microphone with pop filter and studio headphones inside a booth',
  },
];

export interface SnapshotItem {
  label: string;
  value: string;
  detail?: string;
}

export const SNAPSHOT_ITEMS: SnapshotItem[] = [
  {
    label: 'Current Base',
    value: 'Kolkata, West Bengal',
  },
  {
    label: 'Hometown',
    value: 'Siliguri',
  },
  {
    label: 'Training',
    value: '6-Month Anchoring & Reporting',
    detail: 'Bishal dar class',
  },
  {
    label: 'Active Broadcast Footprint',
    value: 'Durgapur 24 X 7, Aarohi News Bangla, SGN News',
  },
];

export type ExperienceFilter = 'all' | 'anchoring' | 'field' | 'voiceover';

export interface ExperienceEntry {
  id: string;
  index: string;
  role: string;
  organization: string;
  focus: string;
  categories: Array<Exclude<ExperienceFilter, 'all'>>;
  summary: string;
  responsibilities: string[];
}

export const EXPERIENCE_LIST: ExperienceEntry[] = [
  {
    id: 'durgapur-24x7',
    index: '01',
    role: 'Voice Over Artist',
    organization: 'Durgapur 24 X 7',
    focus: 'Voice-Over Production',
    categories: ['voiceover'],
    summary:
      'Delivered professional and engaging voice-overs, ensuring clear pronunciation and appropriate tone for various media content and broadcast requirements.',
    responsibilities: [
      'Maintained clear pronunciation, steady cadence, and broadcast-ready vocal tone.',
      'Adapted delivery style to suit varied news segments and media content requirements.',
    ],
  },
  {
    id: 'aarohi-news-bangla',
    index: '02',
    role: 'Anchor, Field Work & Voiceover Artist',
    organization: 'Aarohi News Bangla',
    focus: 'Broadcast Anchoring · Field Reporting · Voice-Over',
    categories: ['anchoring', 'field', 'voiceover'],
    summary:
      'Broadcast anchoring, ground/field reporting, and voice-over work across news production workflows.',
    responsibilities: [
      'Anchored news presentations with clarity, composure, and audience engagement.',
      'Executed ground and field reporting assignments with teamwork and coordination.',
      'Recorded voice-overs aligned with editorial tone and tight newsroom schedules.',
    ],
  },
  {
    id: 'sgn-news',
    index: '03',
    role: 'Anchor, Field Work & Voiceover Artist',
    organization: 'SGN News',
    focus: 'Broadcast Anchoring · Field Reporting · Voice-Over',
    categories: ['anchoring', 'field', 'voiceover'],
    summary:
      'Broadcast anchoring, ground/field reporting, and voice-over work supporting news coverage and presentation.',
    responsibilities: [
      'Presented broadcast segments with clear script reading and confident delivery.',
      'Handled field work assignments requiring adaptability and time management.',
      'Contributed voice-over narration tailored to news and feature stories.',
    ],
  },
];

export interface EducationEntry {
  id: string;
  qualification: string;
  institution: string;
  statusOrYear: string;
  result?: string;
  note?: string;
}

export const EDUCATION_LIST: EducationEntry[] = [
  {
    id: 'ba-jmc',
    qualification: 'BA Honours (Journalism & Mass Communication)',
    institution: 'Calcutta University',
    statusOrYear: 'Currently Running',
    note: 'Prior 1st Year: University of North Bengal (1y)',
  },
  {
    id: 'hs-12',
    qualification: 'Higher Secondary (12th Grade)',
    institution: 'Siliguri Girls High School',
    statusOrYear: 'Passed: 2025',
    result: '77%',
  },
  {
    id: 'madhyamik-10',
    qualification: 'Madhyamik (10th Grade)',
    institution: 'Siliguri Girls High School',
    statusOrYear: 'Passed: 2023',
    result: '67%',
  },
];

export interface CertificationEntry {
  id: string;
  title: string;
  duration: string;
  institute: string;
}

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'anchoring-reporting',
    title: 'Anchoring & Reporting',
    duration: '6 Months',
    institute: 'Bishal dar class',
  },
];

export const CORE_SKILLS: string[] = [
  'Excellent Communication',
  'Public Speaking',
  'Audience Engagement',
  'Clear Voice & Pronunciation',
  'Script Reading & Presentation',
  'Confidence Under Pressure',
  'Time Management',
  'Teamwork & Coordination',
  'Quick Learning Ability',
];

export interface SpokenLanguage {
  name: string;
  proficiency: string;
}

export const SPOKEN_LANGUAGES: SpokenLanguage[] = [
  { name: 'Bengali', proficiency: 'Fluent' },
  { name: 'English', proficiency: 'Fluent' },
  { name: 'Hindi', proficiency: 'Fluent' },
];

export const AREAS_OF_INTEREST: string[] = [
  'Anchoring & Event Hosting',
  'Reporting',
  'Voice Over',
];
