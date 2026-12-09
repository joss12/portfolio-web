'use client';

import Link from 'next/link';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { useRouter } from 'next/navigation';

import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Check,
  ClipboardList,
  Code2,
  Copy,
  Download,
  Globe2,
  Handshake,
  Headphones,
  Layers3,
  Mail,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  Wrench,
} from 'lucide-react';

import {
  readJourney,
  clearJourney,
  saveJourney,
  MAX_INQUIRY_LENGTH,
  type ContactService,
} from '@/lib/commercial/journey';

import type { LucideIcon } from 'lucide-react';

type Locale = 'en' | 'ko' | 'fr';

type LocalizedText = Record<Locale, string>;

type LocalizedList = Record<Locale, string[]>;

interface ConsultationCategory {
  id: string;
  icon: LucideIcon;
  color: string;
  title: LocalizedText;
  description: LocalizedText;
  topics: LocalizedList;
  message: LocalizedText;
}

function text(
  en: string,
  ko: string,
  fr: string,
): LocalizedText {
  return { en, ko, fr };
}

function list(
  en: string[],
  ko: string[],
  fr: string[],
): LocalizedList {
  return { en, ko, fr };
}

const categories: ConsultationCategory[] = [
  {
    id: 'new-project',
    icon: Layers3,
    color: '#60a5fa',

    title: text(
      'New Software Project',
      '신규 소프트웨어 프로젝트',
      'Nouveau projet logiciel',
    ),

    description: text(
      'Turn your business idea into a custom software application.',
      '비즈니스 아이디어를 맞춤형 소프트웨어로 구현하세요.',
      'Transformez votre idée en application logicielle sur mesure.',
    ),

    topics: list(
      [
        'Project objectives and requirements',
        'Application architecture',
        'Development scope and budget',
        'Delivery and deployment',
      ],
      [
        '프로젝트 목표 및 요구사항',
        '애플리케이션 아키텍처',
        '개발 범위 및 예산',
        '납품 및 배포',
      ],
      [
        'Objectifs et besoins du projet',
        'Architecture de l’application',
        'Périmètre et budget',
        'Livraison et déploiement',
      ],
    ),

    message: text(
      'Hello Eddy,\n\nI would like to discuss a new software development project.\n\nProject overview:\n\nRequired functionality:\n\nEstimated budget and preferred timeline:\n\nI look forward to discussing the possibilities with you.',
      '안녕하세요.\n\n신규 소프트웨어 개발 프로젝트에 대해 문의드립니다.\n\n프로젝트 개요:\n\n필요한 기능:\n\n예상 예산 및 희망 일정:\n\n프로젝트에 대해 상담하고 싶습니다.',
      'Bonjour Eddy,\n\nJe souhaiterais discuter d’un nouveau projet de développement logiciel.\n\nPrésentation du projet :\n\nFonctionnalités nécessaires :\n\nBudget prévisionnel et délai souhaité :\n\nAu plaisir d’échanger avec vous.',
    ),
  },

  {
    id: 'existing-application',
    icon: Wrench,
    color: '#fb923c',

    title: text(
      'Existing Application',
      '기존 애플리케이션 개선',
      'Application existante',
    ),

    description: text(
      'Improve, modernize or extend your existing software.',
      '기존 소프트웨어를 개선하고 현대화하세요.',
      'Améliorez, modernisez ou étendez votre logiciel existant.',
    ),

    topics: list(
      [
        'Existing application architecture',
        'Performance improvements',
        'New feature implementation',
        'Technical debt and maintenance',
      ],
      [
        '기존 애플리케이션 아키텍처',
        '성능 개선',
        '새로운 기능 구현',
        '기술 부채 및 유지보수',
      ],
      [
        'Architecture existante',
        'Amélioration des performances',
        'Nouvelles fonctionnalités',
        'Dette technique et maintenance',
      ],
    ),

    message: text(
      'Hello Eddy,\n\nI am looking for assistance with an existing software application.\n\nCurrent application:\n\nTechnology stack:\n\nIssues or improvements required:\n\nPreferred timeline:\n\nI would appreciate discussing the next steps.',
      '안녕하세요.\n\n기존 소프트웨어 개선에 대해 문의드립니다.\n\n현재 애플리케이션:\n\n기술 스택:\n\n문제점 및 개선 요구사항:\n\n희망 일정:\n\n상담 부탁드립니다.',
      'Bonjour Eddy,\n\nJe recherche une assistance pour améliorer une application existante.\n\nApplication actuelle :\n\nTechnologies utilisées :\n\nProblèmes ou améliorations souhaitées :\n\nDélai souhaité :\n\nJe souhaiterais discuter des prochaines étapes.',
    ),
  },

  {
    id: 'technical-assistance',
    icon: Headphones,
    color: '#a78bfa',

    title: text(
      'Technical Assistance',
      '기술 지원',
      'Assistance technique',
    ),

    description: text(
      'Get development assistance with specific technical challenges.',
      '구체적인 기술 문제에 대한 개발 지원을 요청하세요.',
      'Obtenez une assistance pour résoudre vos défis techniques.',
    ),

    topics: list(
      [
        'Debugging and troubleshooting',
        'Backend and API integration',
        'Database and performance issues',
        'Deployment assistance',
      ],
      [
        '디버깅 및 문제 해결',
        '백엔드 및 API 연동',
        '데이터베이스 및 성능 문제',
        '배포 지원',
      ],
      [
        'Débogage et résolution de problèmes',
        'Backend et intégration API',
        'Bases de données et performances',
        'Assistance au déploiement',
      ],
    ),

    message: text(
      'Hello Eddy,\n\nI need technical assistance with a software development issue.\n\nTechnical environment:\n\nProblem description:\n\nExpected outcome:\n\nPreferred timeframe:\n\nCould we discuss how to resolve this?',
      '안녕하세요.\n\n소프트웨어 개발 관련 기술 지원이 필요합니다.\n\n기술 환경:\n\n문제 설명:\n\n기대하는 결과:\n\n희망 일정:\n\n기술 지원 가능 여부를 문의드립니다.',
      'Bonjour Eddy,\n\nJ’ai besoin d’une assistance technique concernant un problème logiciel.\n\nEnvironnement technique :\n\nDescription du problème :\n\nRésultat attendu :\n\nDélai souhaité :\n\nPourrions-nous discuter des solutions possibles ?',
    ),
  },

  {
    id: 'freelance',
    icon: Code2,
    color: '#34d399',

    title: text(
      'Freelance Assignment',
      '프리랜서 개발 의뢰',
      'Mission freelance',
    ),

    description: text(
      'Discuss a focused development assignment or short-term contract.',
      '특정 개발 업무 또는 단기 프로젝트를 문의하세요.',
      'Discutez d’une mission de développement ciblée ou de courte durée.',
    ),

    topics: list(
      [
        'Specific development tasks',
        'Required technologies',
        'Project deliverables',
        'Budget and engagement terms',
      ],
      [
        '구체적인 개발 업무',
        '필요한 기술',
        '프로젝트 결과물',
        '예산 및 계약 조건',
      ],
      [
        'Tâches de développement',
        'Technologies requises',
        'Livrables du projet',
        'Budget et conditions de mission',
      ],
    ),

    message: text(
      'Hello Eddy,\n\nI would like to discuss a freelance software development assignment.\n\nAssignment description:\n\nRequired skills:\n\nExpected deliverables:\n\nBudget and duration:\n\nPlease let me know if this opportunity would be of interest.',
      '안녕하세요.\n\n프리랜서 소프트웨어 개발 업무를 문의드립니다.\n\n업무 설명:\n\n필요한 기술:\n\n기대 결과물:\n\n예산 및 기간:\n\n협업 가능 여부를 알려주시면 감사하겠습니다.',
      'Bonjour Eddy,\n\nJe souhaiterais vous proposer une mission freelance en développement logiciel.\n\nDescription de la mission :\n\nCompétences requises :\n\nLivrables attendus :\n\nBudget et durée :\n\nSeriez-vous intéressé par cette opportunité ?',
    ),
  },

  {
    id: 'employment',
    icon: BriefcaseBusiness,
    color: '#fbbf24',

    title: text(
      'Employment Opportunities',
      '채용 및 취업 기회',
      'Opportunités professionnelles',
    ),

    description: text(
      'Connect regarding software development and engineering positions.',
      '소프트웨어 개발 및 엔지니어 채용에 대해 문의하세요.',
      'Échangez au sujet d’opportunités en développement logiciel.',
    ),

    topics: list(
      [
        'Backend and full-stack positions',
        'Required technical skills',
        'Remote or on-site opportunities',
        'Employment conditions',
      ],
      [
        '백엔드 및 풀스택 개발 직무',
        '필요한 기술 역량',
        '원격 또는 현장 근무',
        '근무 조건',
      ],
      [
        'Postes backend et full-stack',
        'Compétences techniques requises',
        'Télétravail ou travail sur site',
        'Conditions d’emploi',
      ],
    ),

    message: text(
      'Hello Eddy,\n\nI would like to discuss a professional opportunity with you.\n\nCompany:\n\nPosition:\n\nRequired technologies:\n\nLocation and working arrangement:\n\nEmployment type:\n\nI would be interested in discussing your availability.',
      '안녕하세요.\n\n채용 기회에 대해 연락드립니다.\n\n회사명:\n\n채용 직무:\n\n필요한 기술:\n\n근무 지역 및 형태:\n\n고용 형태:\n\n채용 관련 상담을 진행하고 싶습니다.',
      'Bonjour Eddy,\n\nJe souhaiterais échanger avec vous au sujet d’une opportunité professionnelle.\n\nEntreprise :\n\nPoste :\n\nTechnologies requises :\n\nLieu et organisation du travail :\n\nType de contrat :\n\nJe souhaiterais discuter de vos disponibilités.',
    ),
  },

  {
    id: 'partnership',
    icon: Handshake,
    color: '#f472b6',

    title: text(
      'Long-term Partnership',
      '장기 개발 파트너십',
      'Partenariat à long terme',
    ),

    description: text(
      'Explore ongoing development and professional collaboration.',
      '지속적인 개발 및 전문적인 협업을 논의하세요.',
      'Explorez une collaboration professionnelle durable.',
    ),

    topics: list(
      [
        'Ongoing software development',
        'Agency collaboration',
        'Application maintenance',
        'Long-term technical support',
      ],
      [
        '지속적인 소프트웨어 개발',
        '개발 에이전시 협업',
        '애플리케이션 유지보수',
        '장기 기술 지원',
      ],
      [
        'Développement logiciel continu',
        'Collaboration avec des agences',
        'Maintenance applicative',
        'Assistance technique à long terme',
      ],
    ),

    message: text(
      'Hello Eddy,\n\nI would like to explore a long-term development partnership.\n\nOrganization overview:\n\nType of collaboration:\n\nExpected development responsibilities:\n\nProposed duration and terms:\n\nI look forward to exploring a potential partnership.',
      '안녕하세요.\n\n장기 개발 파트너십에 대해 문의드립니다.\n\n기업 소개:\n\n협업 형태:\n\n개발 업무 범위:\n\n예상 기간 및 조건:\n\n장기 협업 가능성을 논의하고 싶습니다.',
      'Bonjour Eddy,\n\nJe souhaiterais explorer un partenariat de développement à long terme.\n\nPrésentation de l’organisation :\n\nType de collaboration :\n\nResponsabilités techniques :\n\nDurée et conditions proposées :\n\nAu plaisir d’échanger sur un éventuel partenariat.',
    ),
  },

  {
    id: 'international',
    icon: Globe2,
    color: '#22d3ee',

    title: text(
      'International Collaboration',
      '국제 프로젝트 협업',
      'Collaboration internationale',
    ),

    description: text(
      'Discuss remote software development across countries and time zones.',
      '국가와 시간대를 넘어 원격 개발 협업을 논의하세요.',
      'Discutez de projets à distance au-delà des frontières.',
    ),

    topics: list(
      [
        'International remote development',
        'Cross-border collaboration',
        'Communication and working hours',
        'Project scope and payment terms',
      ],
      [
        '국제 원격 개발',
        '국가 간 협업',
        '소통 및 근무 시간',
        '프로젝트 범위 및 결제 조건',
      ],
      [
        'Développement international à distance',
        'Collaboration transfrontalière',
        'Communication et horaires',
        'Périmètre et modalités de paiement',
      ],
    ),

    message: text(
      'Hello Eddy,\n\nI am interested in discussing an international software development collaboration.\n\nCountry and organization:\n\nProject overview:\n\nPreferred communication language:\n\nTime zone and working preferences:\n\nBudget and timeline:\n\nI look forward to discussing this opportunity.',
      '안녕하세요.\n\n국제 소프트웨어 개발 협업을 문의드립니다.\n\n국가 및 기업:\n\n프로젝트 개요:\n\n선호하는 소통 언어:\n\n시간대 및 근무 방식:\n\n예산 및 일정:\n\n협업 가능성을 논의하고 싶습니다.',
      'Bonjour Eddy,\n\nJe suis intéressé par une collaboration internationale en développement logiciel.\n\nPays et organisation :\n\nPrésentation du projet :\n\nLangue de communication souhaitée :\n\nFuseau horaire et organisation du travail :\n\nBudget et délais :\n\nAu plaisir d’échanger avec vous.',
    ),
  },

  {
    id: 'general',
    icon: MessageSquare,
    color: '#818cf8',

    title: text(
      'General Business Inquiry',
      '일반 비즈니스 문의',
      'Demande professionnelle générale',
    ),

    description: text(
      'Discuss other professional or business-related opportunities.',
      '기타 전문적인 비즈니스 기회를 논의하세요.',
      'Échangez au sujet d’autres opportunités professionnelles.',
    ),

    topics: list(
      [
        'Professional introductions',
        'Business opportunities',
        'Project feasibility',
        'Other collaboration possibilities',
      ],
      [
        '전문적인 소개',
        '비즈니스 기회',
        '프로젝트 타당성',
        '기타 협업 가능성',
      ],
      [
        'Présentations professionnelles',
        'Opportunités commerciales',
        'Faisabilité des projets',
        'Autres possibilités de collaboration',
      ],
    ),

    message: text(
      'Hello Eddy,\n\nI would like to get in touch regarding a professional opportunity.\n\nSubject:\n\nDetails:\n\nExpected next steps:\n\nThank you for your time.',
      '안녕하세요.\n\n비즈니스 관련 문의드립니다.\n\n문의 제목:\n\n상세 내용:\n\n희망하는 진행 방향:\n\n감사합니다.',
      'Bonjour Eddy,\n\nJe souhaiterais vous contacter au sujet d’une opportunité professionnelle.\n\nObjet :\n\nDétails :\n\nProchaines étapes souhaitées :\n\nMerci pour votre temps.',
    ),
  },
];

const content = {
  en: {
    label: 'International Collaboration',

    title: 'Let’s build something together.',

    description:
      'Whether you represent a business, a startup, a development team or a recruitment agency, choose the purpose of your inquiry and prepare a professional conversation.',

    select: 'How can I help you?',

    topics: 'Topics we can discuss',

    prepare: 'Prepare your inquiry',

    prepareDescription:
      'Use this editable message template to organize your requirements before contacting me.',

    template: 'Inquiry message',

    copy: 'Copy Message',

    copied: 'Message copied',

    copyError:
      'Unable to copy automatically. Please select and copy the message manually.',

    reset: 'Reset Message',

    contact: 'Continue to Contact',

    notice:
      'Preparing or copying a message does not send an inquiry, create a booking or establish a contractual agreement.',

    contactNotice:
      'Your prepared message will be transferred to the contact form. You can review and edit it before submitting.',

    privacy:
      'Do not include passwords, payment details or confidential information.',

    worldwide: 'International collaboration',

    languages: 'English · French · Korean',

    location: 'Based in South Korea',

    planningTitle: 'Still planning your project?',

    estimator: 'Simulate Project Cost',

    proposal: 'Build a Project Brief',
  },

  ko: {
    label: '국제 협업',

    title: '함께 새로운 가치를 만들어 보세요.',

    description:
      '기업, 스타트업, 개발팀 또는 채용 담당자라면 문의 목적을 선택하고 전문적인 상담을 준비하세요.',

    select: '어떤 도움이 필요하신가요?',

    topics: '상담 가능한 주제',

    prepare: '문의 메시지 준비',

    prepareDescription:
      '문의하기 전에 메시지 템플릿을 수정하여 요구사항을 정리하세요.',

    template: '문의 메시지',

    copy: '메시지 복사',

    copied: '복사 완료',

    copyError:
      '자동 복사에 실패했습니다. 메시지를 직접 선택하여 복사해 주세요.',

    reset: '메시지 초기화',

    contact: '문의 페이지로 이동',

    notice:
      '메시지를 작성하거나 복사하는 것만으로 문의 전송, 예약 또는 계약이 이루어지지 않습니다.',

    contactNotice:
      '작성한 메시지가 문의 양식으로 전달됩니다. 전송하기 전에 내용을 검토하고 수정할 수 있습니다.',

    privacy:
      '비밀번호, 결제 정보 또는 기밀 정보를 입력하지 마세요.',

    worldwide: '국제 프로젝트 협업',

    languages: '영어 · 프랑스어 · 한국어',

    location: '대한민국 거주',

    planningTitle: '아직 프로젝트를 계획 중이신가요?',

    estimator: '프로젝트 비용 시뮬레이션',

    proposal: '프로젝트 기획서 작성',
  },

  fr: {
    label: 'Collaboration internationale',

    title: 'Construisons quelque chose ensemble.',

    description:
      'Entreprise, startup, équipe technique ou recruteur : choisissez le motif de votre demande et préparez un échange professionnel.',

    select: 'Comment puis-je vous accompagner ?',

    topics: 'Sujets que nous pouvons aborder',

    prepare: 'Préparez votre demande',

    prepareDescription:
      'Personnalisez ce modèle de message pour organiser vos besoins avant de me contacter.',

    template: 'Message de prise de contact',

    copy: 'Copier le message',

    copied: 'Message copié',

    copyError:
      'La copie automatique a échoué. Veuillez copier le message manuellement.',

    reset: 'Réinitialiser le message',

    contact: 'Accéder au formulaire de contact',

    notice:
      'La préparation ou la copie d’un message ne constitue ni un envoi, ni une réservation, ni un engagement contractuel.',

    contactNotice:
      'Votre message sera transféré au formulaire de contact. Vous pourrez le vérifier et le modifier avant son envoi.',

    privacy:
      'N’incluez pas de mots de passe, de données de paiement ou d’informations confidentielles.',

    worldwide: 'Collaboration internationale',

    languages: 'Anglais · Français · Coréen',

    location: 'Basé en Corée du Sud',

    planningTitle: 'Votre projet est encore en préparation ?',

    estimator: 'Simuler le coût du projet',

    proposal: 'Créer un cahier des charges',
  },
} as const;

const journeyContent = {
  en: {
    label: 'Connected Project Planning',

    importTitle: 'Continue your project planning',

    importDescription:
      'Already configured a project or selected development services? Import your previous selection directly into your inquiry.',

    importAction: 'Import Previous Selection',

    imported:
      'Your previous selection has been imported successfully.',

    importedDescription:
      'Review the imported information and customize your message before contacting me.',

    empty:
      'No pending project brief or service selection was found. Transfers expire after 30 minutes.',

    tooLong:
      'The combined message exceeds the character limit. Shorten your existing draft and try importing again. Your previous selection has been preserved until it expires.',

    preserved:
      'Your existing draft has been preserved.',

    duplicate:
      'This selection is already included in your inquiry.',

    review: 'Review Imported Message',

    source: 'Imported planning information',

    projectProposal: 'Project brief',

    servicePackages: 'Development services',

    projectEstimator: 'Project estimate',

    privacy:
      'Transferred information stays within this browser session until you explicitly choose to share it. Nothing is submitted automatically.',

    download: 'Save Message',
  },

  ko: {
    label: '연결된 프로젝트 계획',

    importTitle: '프로젝트 계획 이어가기',

    importDescription:
      '이미 프로젝트를 구성했거나 개발 서비스를 선택하셨나요? 이전 선택을 문의 메시지로 직접 가져올 수 있습니다.',

    importAction: '이전 선택 가져오기',

    imported:
      '이전 선택을 성공적으로 가져왔습니다.',

    importedDescription:
      '가져온 정보를 검토하고 문의하기 전에 메시지를 수정하세요.',

    empty:
      '가져올 프로젝트 기획서 또는 서비스 선택이 없습니다. 전달 정보는 30분 후 만료됩니다.',

    tooLong:
      '결합된 메시지가 최대 글자 수를 초과합니다. 기존 메시지를 줄인 후 다시 가져오세요. 이전 선택은 만료될 때까지 유지됩니다.',

    preserved:
      '기존 문의 메시지가 유지되었습니다.',

    duplicate:
      '이미 문의 메시지에 포함된 정보입니다.',

    review: '가져온 메시지 검토',

    source: '가져온 프로젝트 계획 정보',

    projectProposal: '프로젝트 기획서',

    servicePackages: '개발 서비스',

    projectEstimator: '프로젝트 예상 견적',

    privacy:
      '전달된 정보는 사용자가 직접 공유하기 전까지 현재 브라우저 세션 내에 유지됩니다. 자동으로 제출되지 않습니다.',

    download: '메시지 저장',
  },

  fr: {
    label: 'Planification de projet connectée',

    importTitle: 'Poursuivez la préparation de votre projet',

    importDescription:
      'Vous avez déjà configuré un projet ou sélectionné des services ? Importez votre sélection directement dans votre demande.',

    importAction: 'Importer la sélection précédente',

    imported:
      'Votre sélection précédente a été importée avec succès.',

    importedDescription:
      'Vérifiez les informations importées et personnalisez votre message avant de me contacter.',

    empty:
      'Aucun cahier des charges ni service en attente. Les transferts expirent après 30 minutes.',

    tooLong:
      'Le message combiné dépasse la limite autorisée. Raccourcissez votre brouillon avant de réessayer. Votre sélection est conservée jusqu’à son expiration.',

    preserved:
      'Votre brouillon existant a été conservé.',

    duplicate:
      'Cette sélection figure déjà dans votre demande.',

    review: 'Vérifier le message importé',

    source: 'Informations de planification importées',

    projectProposal: 'Cahier des charges',

    servicePackages: 'Services de développement',

    projectEstimator: 'Estimation du projet',

    privacy:
      'Les informations transférées restent dans cette session de navigation jusqu’à ce que vous choisissiez de les partager. Aucun envoi automatique.',

    download: 'Enregistrer le message',
  },
} as const;

const contactServiceMap: Record<
  string,
  ContactService
> = {
  'new-project': 'other',
  'existing-application': 'maintenance',
  'technical-assistance': 'maintenance',
  freelance: 'other',
  employment: 'employment',
  partnership: 'other',
  international: 'other',
  general: 'other',
};

const contactTransferContent = {
  en: {
    error:
      'Unable to transfer your message. Please copy it manually and open the contact form.',
    empty:
      'Please prepare your message before continuing.',
    manual: 'Open Contact Form',
  },

  ko: {
    error:
      '메시지를 전달할 수 없습니다. 메시지를 직접 복사한 후 문의 양식을 열어 주세요.',
    empty:
      '계속하기 전에 문의 메시지를 작성해 주세요.',
    manual: '문의 양식 열기',
  },

  fr: {
    error:
      'Impossible de transférer votre message. Copiez-le manuellement puis ouvrez le formulaire de contact.',
    empty:
      'Veuillez préparer votre message avant de continuer.',
    manual: 'Ouvrir le formulaire',
  },
} as const;

type ImportStatus =
  | 'idle'
  | 'success'
  | 'empty'
  | 'length'
  | 'duplicate';

type InquirySource =
  | 'service-packages'
  | 'project-proposal'
  | 'project-estimator';

const MESSAGE_SEPARATOR =
  '\n\n────────────────────────────────\n\n';

export default function ConsultationCenter() {
  const currentLocale = useLocale();
  const router = useRouter();

  const [contactError, setContactError] =
    useState<'idle' | 'empty' | 'storage'>('idle');

  const locale: Locale =
    currentLocale === 'ko' ||
    currentLocale === 'fr'
      ? currentLocale
      : 'en';

  const copy = content[locale];

  const journey = journeyContent[locale];

  const [selectedId, setSelectedId] =
    useState<string>('new-project');

  const [drafts, setDrafts] =
    useState<Record<string, string>>({});

  const [copyStatus, setCopyStatus] =
    useState<'idle' | 'success' | 'error'>(
      'idle',
    );

  const [importStatus, setImportStatus] =
    useState<ImportStatus>('idle');

  const [importedSource, setImportedSource] =
    useState<InquirySource | null>(null);

  const [draftPreserved, setDraftPreserved] =
    useState(false);

  const selected =
    categories.find(
      (category) =>
        category.id === selectedId,
    ) ?? categories[0];

  const SelectedIcon = selected.icon;

  const draftKey =
    `${locale}:${selected.id}`;

  const message =
    drafts[draftKey] ??
    selected.message[locale];

  const sourceLabels: Record<
    InquirySource,
    string
  > = {
    'service-packages':
      journey.servicePackages,

    'project-proposal':
      journey.projectProposal,

    'project-estimator':
      journey.projectEstimator,
  };

  function selectCategory(id: string) {
    setContactError('idle');
    setSelectedId(id);

    setCopyStatus('idle');

    setImportStatus('idle');

    setDraftPreserved(false);

    setImportedSource(null);
  }

  function updateMessage(value: string) {
    setContactError('idle');
    setDrafts((previous) => ({
      ...previous,

      [draftKey]: value.slice(
        0,
        MAX_INQUIRY_LENGTH,
      ),
    }));

    setCopyStatus('idle');
  }

  function resetMessage() {
    setContactError('idle');
    setDrafts((previous) => {
      const next = { ...previous };

      delete next[draftKey];

      return next;
    });

    setCopyStatus('idle');

    setImportStatus('idle');

    setImportedSource(null);

    setDraftPreserved(false);
  }

  function importPreviousSelection() {
    setContactError('idle');
    const transferred =
      readJourney('inquiry');

    setCopyStatus('idle');

    setDraftPreserved(false);

    setImportedSource(null);

    if (!transferred) {
      setImportStatus('empty');

      return;
    }

    const targetCategory =
      transferred.source === 'service-packages'
        ? 'freelance'
        : 'new-project';

    const targetKey =
      `${locale}:${targetCategory}`;

    const existingDraft =
      drafts[targetKey] ?? '';

    const incomingMessage =
      transferred.message.trim();

    setSelectedId(targetCategory);

    if (
      existingDraft.includes(
        incomingMessage,
      )
    ) {
      clearJourney('inquiry');

      setImportedSource(
        transferred.source,
      );

      setImportStatus('duplicate');

      return;
    }

    const combinedMessage = [
      existingDraft.trim(),

      incomingMessage,
    ]
      .filter(Boolean)
      .join(MESSAGE_SEPARATOR);

    if (
      combinedMessage.length >
      MAX_INQUIRY_LENGTH
    ) {
      setImportStatus('length');

      return;
    }

    setDrafts((previous) => ({
      ...previous,

      [targetKey]: combinedMessage,
    }));

    setDraftPreserved(
      existingDraft.trim().length > 0,
    );

    setImportedSource(
      transferred.source,
    );

    clearJourney('inquiry');

    setImportStatus('success');
  }

  function reviewImportedMessage() {
    const textarea =
      document.getElementById(
        'consultation-message',
      );

    if (
      textarea instanceof HTMLTextAreaElement
    ) {
      textarea.focus({
        preventScroll: true,
      });

      const reducedMotion =
        window.matchMedia(
          '(prefers-reduced-motion: reduce)',
        ).matches;

      textarea.scrollIntoView({
        behavior: reducedMotion
          ? 'auto'
          : 'smooth',

        block: 'center',
      });
    }
  }

  async function copyMessage() {
    if (!message.trim()) {
      return;
    }

    try {
      await navigator.clipboard.writeText(
        message,
      );

      setCopyStatus('success');
    } catch {
      setCopyStatus('error');
    }
  }

  function continueToContact() {
    const preparedMessage = message.trim();

    setContactError('idle');

    if (
      !preparedMessage ||
      preparedMessage.length > MAX_INQUIRY_LENGTH
    ) {
      setContactError('empty');
      return;
    }

    const service =
      contactServiceMap[selected.id] ?? 'other';

    const transferred = saveJourney('contact', {
      locale,
      service,
      message: preparedMessage,
    });

    if (!transferred) {
      setContactError('storage');
      return;
    }

    router.push(
      `/${locale}/contact?prefill=1`,
    );
  }

  function downloadMessage() {
    if (!message.trim()) {
      return;
    }

    const blob = new Blob(
      ['\uFEFF', message],
      {
        type: 'text/plain;charset=utf-8',
      },
    );

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement('a');

    link.href = url;

    link.download =
      `${selected.id}-inquiry.txt`;

    document.body.appendChild(link);

    link.click();

    link.remove();

    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  return (
    <section
      id="consultation"
      className="
        section-spacing section-divider
        scroll-mt-24
        bg-background-secondary/30
      "
    >
      <style>{`
        .consultation-shell {
          position: relative;
          isolation: isolate;
          overflow: hidden;
        }

        .consultation-shell::before {
          content: '';
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;

          background: radial-gradient(
            ellipse at 100% 0%,
            rgba(59, 130, 246, 0.07),
            transparent 45%
          );
        }

        .consultation-top-line {
          background: linear-gradient(
            90deg,
            transparent,
            #60a5fa,
            #34d399,
            #a78bfa,
            transparent
          );

          background-size: 200% 100%;

          animation:
            consultation-line-flow
            7s linear infinite;
        }

        .consultation-option {
          transition:
            transform 250ms ease,
            border-color 250ms ease,
            background-color 250ms ease;
        }

        .consultation-option:hover {
          transform: translateY(-2px);
        }

        .consultation-option:focus-visible {
          outline: 2px solid var(--primary);
          outline-offset: 3px;
        }

        .consultation-panel {
          animation:
            consultation-panel-enter
            350ms ease-out both;
        }

        .consultation-orbit {
          animation:
            consultation-orbit
            14s linear infinite;
        }

        .consultation-glow {
          animation:
            consultation-glow
            5s ease-in-out infinite;
        }

        .consultation-import-panel {
          position: relative;
          isolation: isolate;
          overflow: hidden;
        }

        .consultation-import-panel::before {
          content: '';
          position: absolute;
          inset: 0;
          z-index: -1;
          pointer-events: none;

          background: radial-gradient(
            ellipse at 100% 0%,
            rgba(52, 211, 153, 0.06),
            transparent 55%
          );
        }

        @keyframes consultation-line-flow {
          from {
            background-position: 200% 0;
          }

          to {
            background-position: 0% 0;
          }
        }

        @keyframes consultation-panel-enter {
          from {
            opacity: 0;
            transform: translateY(8px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes consultation-orbit {
          from {
            transform: rotate(0deg);
          }

          to {
            transform: rotate(360deg);
          }
        }

        @keyframes consultation-glow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }

          50% {
            opacity: 0.65;
            transform: scale(1.1);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .consultation-top-line,
          .consultation-panel,
          .consultation-orbit,
          .consultation-glow {
            animation: none;
          }

          .consultation-option {
            transition: none;
          }

          .consultation-option:hover {
            transform: none;
          }
        }
      `}</style>

      <div className="site-container">

        {/* Introduction */}

        <header className="mb-10">
          <div
            className="
              inline-flex items-center gap-2
              rounded-full
              border border-primary/20
              bg-primary/5 px-4 py-2
              text-xs font-medium
              text-primary-light
            "
          >
            <Globe2 size={15} />

            {copy.label}
          </div>

          <h2
            className="
              mt-6 max-w-4xl
              text-3xl font-bold
              tracking-[-0.035em]
              text-foreground
              sm:text-4xl lg:text-5xl
            "
          >
            {copy.title}
          </h2>

          <p
            className="
              mt-5 max-w-3xl
              text-sm leading-8
              text-text-secondary
              sm:text-base
            "
          >
            {copy.description}
          </p>

          {/* International information */}

          <div className="mt-6 flex flex-wrap gap-3">
            {[
              {
                icon: Globe2,
                label: copy.worldwide,
              },

              {
                icon: MessageSquare,
                label: copy.languages,
              },

              {
                icon: Building2,
                label: copy.location,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <span
                  key={item.label}
                  className="
                    inline-flex items-center
                    gap-2 rounded-lg
                    border border-border
                    bg-surface px-3 py-2
                    text-xs text-text-secondary
                  "
                >
                  <Icon
                    size={15}
                    className="text-primary-light"
                  />

                  {item.label}
                </span>
              );
            })}
          </div>
        </header>

        {/* Connected Client Journey */}

        <div
          className="
            consultation-import-panel
            mb-8 rounded-2xl
            border border-primary/20
            bg-surface p-6 sm:p-8
          "
        >
          <div
            aria-hidden="true"
            className="
              consultation-top-line
              pointer-events-none
              absolute inset-x-0 top-0
              h-px
            "
          />

          <div
            className="
              flex flex-col items-start
              justify-between gap-6
              lg:flex-row lg:items-center
            "
          >
            <div className="flex items-start gap-4">
              <div
                className="
                  flex h-12 w-12
                  shrink-0 items-center
                  justify-center
                  rounded-xl border
                  border-primary/20
                  bg-primary/10
                  text-primary-light
                "
              >
                <ClipboardList
                  size={24}
                  strokeWidth={1.7}
                />
              </div>

              <div className="min-w-0">
                <span
                  className="
                    text-[10px] font-semibold
                    uppercase tracking-wider
                    text-primary-light
                  "
                >
                  {journey.label}
                </span>

                <h3
                  className="
                    mt-2 text-lg
                    font-semibold
                    tracking-tight
                    text-foreground
                  "
                >
                  {journey.importTitle}
                </h3>

                <p
                  className="
                    mt-3 max-w-2xl
                    text-xs leading-7
                    text-text-secondary
                  "
                >
                  {journey.importDescription}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={
                importPreviousSelection
              }
              className="
                btn-primary shrink-0
              "
            >
              <Download size={16} />

              {journey.importAction}
            </button>
          </div>

          {/* Import feedback */}

          <div aria-live="polite">
            {importStatus === 'success' && (
              <div
                className="
                  consultation-panel
                  mt-6 rounded-xl
                  border border-success/20
                  bg-success/5 p-5
                "
              >
                <div className="flex items-start gap-3">
                  <Check
                    size={20}
                    className="
                      mt-1 shrink-0
                      text-success
                    "
                  />

                  <div className="min-w-0">
                    <p
                      className="
                        text-sm font-semibold
                        text-foreground
                      "
                    >
                      {journey.imported}
                    </p>

                    <p
                      className="
                        mt-2 text-xs
                        leading-6
                        text-text-secondary
                      "
                    >
                      {journey.importedDescription}
                    </p>

                    {draftPreserved && (
                      <p
                        className="
                          mt-2 text-xs
                          leading-6
                          text-success
                        "
                      >
                        {journey.preserved}
                      </p>
                    )}

                    {importedSource && (
                      <div
                        className="
                          mt-3 inline-flex
                          items-center gap-2
                          rounded-md border
                          border-success/20
                          bg-success/5
                          px-3 py-1.5
                          text-[10px]
                          text-success
                        "
                      >
                        <ClipboardList size={13} />

                        {
                          sourceLabels[
                            importedSource
                          ]
                        }
                      </div>
                    )}

                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={
                          reviewImportedMessage
                        }
                        className="
                          inline-flex
                          items-center gap-2
                          text-xs font-semibold
                          text-primary-light
                          transition-colors
                          hover:text-foreground
                        "
                      >
                        {journey.review}

                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {importStatus === 'empty' && (
              <div
                className="
                  consultation-panel
                  mt-5 rounded-xl
                  border border-border
                  bg-background-secondary/30
                  p-4
                "
              >
                <p
                  className="
                    text-xs leading-6
                    text-text-muted
                  "
                >
                  {journey.empty}
                </p>

                <div className="mt-4 flex flex-wrap gap-4">
                  <Link
                    href={`/${locale}/estimator`}
                    className="
                      inline-flex items-center
                      gap-2 text-xs
                      font-medium
                      text-primary-light
                      hover:text-foreground
                    "
                  >
                    {copy.estimator}

                    <ArrowUpRight size={13} />
                  </Link>

                  <Link
                    href={`/${locale}/proposal`}
                    className="
                      inline-flex items-center
                      gap-2 text-xs
                      font-medium
                      text-primary-light
                      hover:text-foreground
                    "
                  >
                    {copy.proposal}

                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            )}

            {importStatus === 'length' && (
              <div
                role="alert"
                className="
                  consultation-panel
                  mt-5 rounded-xl
                  border border-danger/20
                  bg-danger/5 p-4
                "
              >
                <p
                  className="
                    text-xs leading-6
                    text-danger
                  "
                >
                  {journey.tooLong}
                </p>

                <button
                  type="button"
                  onClick={
                    reviewImportedMessage
                  }
                  className="
                    mt-3 inline-flex
                    items-center gap-2
                    text-xs font-medium
                    text-primary-light
                    hover:text-foreground
                  "
                >
                  {journey.review}

                  <ArrowRight size={14} />
                </button>
              </div>
            )}

            {importStatus === 'duplicate' && (
              <div
                className="
                  consultation-panel
                  mt-5 rounded-xl
                  border border-success/20
                  bg-success/5 p-4
                "
              >
                <div className="flex items-start gap-2">
                  <Check
                    size={16}
                    className="
                      mt-0.5 shrink-0
                      text-success
                    "
                  />

                  <p
                    className="
                      text-xs leading-6
                      text-text-secondary
                    "
                  >
                    {journey.duplicate}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={
                    reviewImportedMessage
                  }
                  className="
                    mt-3 inline-flex
                    items-center gap-2
                    text-xs font-medium
                    text-primary-light
                    hover:text-foreground
                  "
                >
                  {journey.review}

                  <ArrowRight size={14} />
                </button>
              </div>
            )}
          </div>

          {/* Transfer privacy notice */}

          <div
            className="
              mt-6 flex items-start
              gap-2 border-t
              border-border pt-4
            "
          >
            <ShieldCheck
              size={15}
              className="
                mt-0.5 shrink-0
                text-success
              "
            />

            <p
              className="
                text-[11px] leading-6
                text-text-muted
              "
            >
              {journey.privacy}
            </p>
          </div>
        </div>

        {/* Main consultation workspace */}

        <div
          className="
            consultation-shell
            rounded-3xl border border-border
            bg-surface
          "
        >
          <div
            aria-hidden="true"
            className="
              consultation-top-line
              pointer-events-none absolute
              inset-x-0 top-0 h-px
            "
          />

          <div
            className="
              grid items-start gap-8
              p-5 sm:p-8
              lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]
              lg:p-10
            "
          >
            {/* Category selector */}

            <div className="min-w-0">
              <h3
                className="
                  mb-6 text-xl font-semibold
                  tracking-tight
                  text-foreground
                "
              >
                {copy.select}
              </h3>

              <div
                role="group"
                aria-label={copy.select}
                className="space-y-3"
              >
                {categories.map((category) => {
                  const Icon = category.icon;

                  const active =
                    selectedId === category.id;

                  return (
                    <button
                      key={category.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        selectCategory(
                          category.id,
                        )
                      }
                      className={`
                        consultation-option
                        flex w-full items-center
                        gap-4 rounded-xl border
                        p-4 text-left

                        ${
                          active
                            ? 'border-primary/45 bg-primary/5'
                            : 'border-border bg-background-secondary/30 hover:border-primary/25'
                        }
                      `}
                    >
                      <div
                        style={{
                          color: `color-mix(
                            in srgb,
                            ${category.color} 75%,
                            var(--foreground)
                          )`,

                          backgroundColor:
                            `${category.color}12`,

                          borderColor:
                            `${category.color}25`,
                        }}
                        className="
                          flex h-12 w-12
                          shrink-0 items-center
                          justify-center
                          rounded-xl border
                        "
                      >
                        <Icon
                          size={23}
                          strokeWidth={1.7}
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p
                          className="
                            text-sm font-semibold
                            text-foreground
                          "
                        >
                          {category.title[locale]}
                        </p>

                        <p
                          className="
                            mt-1 text-xs leading-6
                            text-text-secondary
                          "
                        >
                          {
                            category.description[
                              locale
                            ]
                          }
                        </p>
                      </div>

                      {active ? (
                        <span
                          className="
                            flex h-5 w-5 shrink-0
                            items-center
                            justify-center
                            rounded-full
                            bg-primary text-white
                          "
                        >
                          <Check size={12} />
                        </span>
                      ) : (
                        <ArrowRight
                          size={16}
                          className="
                            shrink-0 text-text-muted
                          "
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected consultation panel */}

            <div
              key={selected.id}
              className="
                consultation-panel
                min-w-0 space-y-6
                lg:sticky lg:top-28
              "
            >
              <div
                className="
                  rounded-2xl border border-border
                  bg-background p-6
                  sm:p-8
                "
              >
                {/* Animated category icon */}

                <div
                  aria-hidden="true"
                  className="
                    relative mb-6
                    flex h-24 w-24
                    items-center justify-center
                  "
                >
                  <div
                    style={{
                      backgroundColor:
                        `${selected.color}25`,
                    }}
                    className="
                      consultation-glow
                      absolute inset-3
                      rounded-full blur-xl
                    "
                  />

                  <div
                    style={{
                      borderColor:
                        `${selected.color}40`,
                    }}
                    className="
                      consultation-orbit
                      absolute inset-0
                      rounded-full border
                      border-dashed
                    "
                  >
                    <span
                      style={{
                        backgroundColor:
                          selected.color,
                      }}
                      className="
                        absolute left-1/2 top-0
                        h-2 w-2 rounded-full
                      "
                    />
                  </div>

                  <div
                    style={{
                      color: selected.color,

                      backgroundColor:
                        `${selected.color}12`,

                      borderColor:
                        `${selected.color}30`,
                    }}
                    className="
                      relative flex h-16 w-16
                      items-center justify-center
                      rounded-2xl border
                    "
                  >
                    <SelectedIcon
                      size={30}
                      strokeWidth={1.6}
                    />
                  </div>
                </div>

                <h3
                  className="
                    text-2xl font-semibold
                    tracking-tight
                    text-foreground
                  "
                >
                  {selected.title[locale]}
                </h3>

                <p
                  className="
                    mt-4 text-sm leading-7
                    text-text-secondary
                  "
                >
                  {selected.description[locale]}
                </p>

                {/* Discussion topics */}

                <div
                  className="
                    mt-6 border-t
                    border-border pt-6
                  "
                >
                  <h4
                    className="
                      mb-5 text-xs font-semibold
                      uppercase tracking-wider
                      text-text-muted
                    "
                  >
                    {copy.topics}
                  </h4>

                  <ul className="space-y-4">
                    {selected.topics[locale].map(
                      (topic) => (
                        <li
                          key={topic}
                          className="
                            flex items-start
                            gap-3 text-sm
                            leading-6
                            text-text-secondary
                          "
                        >
                          <span
                            style={{
                              color:
                                selected.color,

                              backgroundColor:
                                `${selected.color}12`,
                            }}
                            className="
                              mt-0.5 flex h-6 w-6
                              shrink-0 items-center
                              justify-center
                              rounded-md
                            "
                          >
                            <Check size={14} />
                          </span>

                          {topic}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              </div>

              {/* Message preparation */}

              <div
                className="
                  rounded-2xl border border-border
                  bg-background p-6
                  sm:p-8
                "
              >
                <div className="flex items-center gap-3">
                  <div
                    className="
                      flex h-11 w-11
                      items-center justify-center
                      rounded-xl
                      bg-primary/10
                      text-primary-light
                    "
                  >
                    <Mail size={22} />
                  </div>

                  <h3
                    className="
                      text-lg font-semibold
                      text-foreground
                    "
                  >
                    {copy.prepare}
                  </h3>
                </div>

                <p
                  className="
                    mt-4 text-sm leading-7
                    text-text-secondary
                  "
                >
                  {copy.prepareDescription}
                </p>

                {/* Imported information badge */}

                {importedSource &&
                  (
                    importStatus === 'success' ||
                    importStatus === 'duplicate'
                  ) && (
                    <div
                      className="
                        mt-5 flex items-start
                        gap-3 rounded-xl
                        border border-success/20
                        bg-success/5 p-4
                      "
                    >
                      <ClipboardList
                        size={18}
                        className="
                          mt-0.5 shrink-0
                          text-success
                        "
                      />

                      <div>
                        <p
                          className="
                            text-xs font-semibold
                            text-foreground
                          "
                        >
                          {journey.source}
                        </p>

                        <p
                          className="
                            mt-2 text-[11px]
                            text-text-secondary
                          "
                        >
                          {
                            sourceLabels[
                              importedSource
                            ]
                          }
                        </p>
                      </div>
                    </div>
                  )}

                <label
                  htmlFor="consultation-message"
                  className="
                    mb-3 mt-6 block
                    text-xs font-medium
                    text-text-muted
                  "
                >
                  {copy.template}
                </label>

                <textarea
                  id="consultation-message"
                  rows={12}
                  maxLength={MAX_INQUIRY_LENGTH}
                  value={message}
                  onChange={(event) =>
                    updateMessage(
                      event.target.value,
                    )
                  }
                  className="
                    w-full resize-y rounded-xl
                    border border-border
                    bg-background-secondary/40
                    p-4 text-sm leading-7
                    text-foreground
                    outline-none
                    transition-colors
                    focus:border-primary/50
                  "
                />

                <div
                  className="
                    mt-2 text-right
                    font-mono text-[10px]
                    text-text-muted
                  "
                >
                  {message.length}

                  {' / '}

                  {MAX_INQUIRY_LENGTH}
                </div>

                {/* Message actions */}

                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={copyMessage}
                    disabled={!message.trim()}
                    className="
                      btn-secondary
                      disabled:cursor-not-allowed
                      disabled:opacity-40
                    "
                  >
                    {copyStatus === 'success' ? (
                      <Check size={16} />
                    ) : (
                      <Copy size={16} />
                    )}

                    {copyStatus === 'success'
                      ? copy.copied
                      : copy.copy}
                  </button>

                  <button
                    type="button"
                    onClick={downloadMessage}
                    disabled={!message.trim()}
                    className="
                      btn-secondary
                      disabled:cursor-not-allowed
                      disabled:opacity-40
                    "
                  >
                    <Download size={16} />

                    {journey.download}
                  </button>

                  <button
                    type="button"
                    onClick={resetMessage}
                    className="btn-secondary"
                  >
                    <RotateCcw size={15} />

                    {copy.reset}
                  </button>
                </div>

                <div
                  aria-live="polite"
                  className="mt-2"
                >
                  {copyStatus === 'success' && (
                    <p className="text-xs text-success">
                      {copy.copied}
                    </p>
                  )}

                  {copyStatus === 'error' && (
                    <p
                      role="alert"
                      className="
                        text-xs text-danger
                      "
                    >
                      {copy.copyError}
                    </p>
                  )}
                </div>

                {/* Real contact entrance */}

                <div
                  className="
                    mt-6 border-t
                    border-border pt-6
                  "
                >
                  <button
                    type="button"
                    onClick={continueToContact}
                    className="
                      btn-primary group
                      w-full justify-center
                    "
                  >
                    {copy.contact}

                    <ArrowUpRight
                      size={17}
                      className="
                        shrink-0
                        transition-transform
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                        motion-reduce:transform-none
                      "
                    />
                  </button>

                  {contactError !== 'idle' && (
                    <div
                      role="alert"
                      className="mt-3 text-xs leading-6 text-danger"
                    >
                      {contactError === 'empty'
                        ? contactTransferContent[locale].empty
                        : contactTransferContent[locale].error}

                      {contactError === 'storage' && (
                        <Link
                          href={`/${locale}/contact`}
                          className="mt-2 block text-primary-light underline"
                        >
                          {contactTransferContent[locale].manual}
                        </Link>
                      )}
                    </div>
                  )}

                  <p
                    className="
                      mt-4 text-xs leading-6
                      text-text-secondary
                    "
                  >
                    {copy.contactNotice}
                  </p>
                </div>

                {/* Privacy notice */}

                <div
                  className="
                    mt-5 flex items-start
                    gap-2 rounded-lg
                    border border-success/15
                    bg-success/5 p-3
                  "
                >
                  <ShieldCheck
                    size={16}
                    className="
                      mt-1 shrink-0
                      text-success
                    "
                  />

                  <p
                    className="
                      text-xs leading-6
                      text-text-muted
                    "
                  >
                    {copy.privacy}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Submission notice */}

          <div
            className="
              border-t border-border
              px-6 py-5
              text-center sm:px-10
            "
          >
            <p
              className="
                text-xs leading-6
                text-text-muted
              "
            >
              {copy.notice}
            </p>
          </div>
        </div>

        {/* Existing commercial tools */}

        <div
          className="
            mt-8 rounded-2xl
            border border-border
            bg-surface p-6
            sm:p-8
          "
        >
          <div
            className="
              flex flex-col items-start
              justify-between gap-6
              lg:flex-row lg:items-center
            "
          >
            <div className="flex items-center gap-4">
              <div
                className="
                  flex h-12 w-12
                  shrink-0 items-center
                  justify-center rounded-xl
                  bg-primary/10
                  text-primary-light
                "
              >
                <ClipboardList size={24} />
              </div>

              <h3
                className="
                  text-lg font-semibold
                  tracking-tight
                  text-foreground
                "
              >
                {copy.planningTitle}
              </h3>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href={`/${locale}/estimator`}
                className="btn-secondary"
              >
                {copy.estimator}

                <ArrowUpRight size={15} />
              </Link>

              <Link
                href={`/${locale}/proposal`}
                className="btn-secondary"
              >
                {copy.proposal}

                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
