'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useLocale } from 'next-intl';

import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  ChevronDown,
  ClipboardList,
  Globe2,
  HelpCircle,
  MessageSquare,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';

type Locale = 'en' | 'ko' | 'fr';

type LocalizedText = Record<Locale, string>;

type Category =
  | 'all'
  | 'general'
  | 'pricing'
  | 'development'
  | 'ownership'
  | 'support'
  | 'collaboration';

interface FAQItem {
  id: string;
  category: Exclude<Category, 'all'>;
  question: LocalizedText;
  answer: LocalizedText;
  link?: {
    href: string;
    label: LocalizedText;
  };
}

function text(
  en: string,
  ko: string,
  fr: string,
): LocalizedText {
  return { en, ko, fr };
}

const questions: FAQItem[] = [
  {
    id: 'international-clients',
    category: 'general',

    question: text(
      'Do you work with international clients?',
      '해외 고객과도 협업할 수 있나요?',
      'Travaillez-vous avec des clients internationaux ?',
    ),

    answer: text(
      'Yes. I am based in South Korea and open to international remote projects. Communication methods, working hours and collaboration arrangements can be agreed according to the project and your time zone.',
      '네. 대한민국에 거주하고 있으며 해외 원격 프로젝트 협업도 가능합니다. 프로젝트와 고객의 시간대에 따라 소통 방식, 근무 시간 및 협업 조건을 협의할 수 있습니다.',
      'Oui. Je suis basé en Corée du Sud et ouvert aux projets internationaux à distance. Les modalités de communication, les horaires et l’organisation du travail peuvent être définis selon le projet et votre fuseau horaire.',
    ),
  },

  {
    id: 'services',
    category: 'general',

    question: text(
      'What types of software can you develop?',
      '어떤 종류의 소프트웨어를 개발할 수 있나요?',
      'Quels types de logiciels pouvez-vous développer ?',
    ),

    answer: text(
      'My development services focus on web applications, backend systems, REST APIs, e-commerce platforms, business dashboards, database systems, integrations and custom business software. Each project is reviewed individually to determine its feasibility and scope.',
      '웹 애플리케이션, 백엔드 시스템, REST API, 전자상거래 플랫폼, 비즈니스 대시보드, 데이터베이스, 시스템 연동 및 맞춤형 소프트웨어 개발을 중심으로 서비스를 제공합니다. 각 프로젝트의 개발 가능성과 범위는 개별적으로 검토합니다.',
      'Mes services concernent principalement les applications web, les systèmes backend, les API REST, les plateformes e-commerce, les tableaux de bord, les bases de données, les intégrations et les logiciels métier sur mesure. Chaque projet fait l’objet d’une étude individuelle.',
    ),

    link: {
      href: '#business-solutions',

      label: text(
        'Explore Business Solutions',
        '비즈니스 솔루션 보기',
        'Explorer les solutions',
      ),
    },
  },

  {
    id: 'technical-knowledge',
    category: 'general',

    question: text(
      'Do I need technical knowledge before contacting you?',
      '문의하기 전에 기술 지식이 필요한가요?',
      'Dois-je avoir des connaissances techniques avant de vous contacter ?',
    ),

    answer: text(
      'No. You can describe your business objectives, the problems you want to solve and the results you expect. The appropriate technical approach can be discussed during project planning.',
      '아니요. 비즈니스 목표, 해결하고 싶은 문제 및 기대하는 결과를 설명해 주시면 됩니다. 적절한 기술적 접근 방식은 프로젝트 계획 단계에서 논의할 수 있습니다.',
      'Non. Vous pouvez simplement présenter vos objectifs, les problèmes à résoudre et les résultats attendus. L’approche technique appropriée pourra être définie pendant la planification.',
    ),

    link: {
      href: '/proposal',

      label: text(
        'Build Your Project Brief',
        '프로젝트 기획서 작성',
        'Créer votre cahier des charges',
      ),
    },
  },

  {
    id: 'small-projects',
    category: 'general',

    question: text(
      'Do you accept small development assignments?',
      '소규모 개발 작업도 가능한가요?',
      'Acceptez-vous les petites missions de développement ?',
    ),

    answer: text(
      'Yes. You can inquire about focused assignments such as bug fixing, API integration, database design, backend optimization, deployment or specific feature development. Acceptance depends on the requirements and availability.',
      '네. 버그 수정, API 연동, 데이터베이스 설계, 백엔드 최적화, 배포 및 특정 기능 개발과 같은 소규모 업무도 문의할 수 있습니다. 진행 여부는 요구사항과 일정에 따라 결정됩니다.',
      'Oui. Vous pouvez proposer des missions ciblées telles que la correction de bugs, l’intégration API, la conception de bases de données, l’optimisation backend ou le déploiement. Leur acceptation dépend des besoins et des disponibilités.',
    ),

    link: {
      href: '#service-packages',

      label: text(
        'Explore Service Packages',
        '서비스 패키지 보기',
        'Explorer les services',
      ),
    },
  },

  {
    id: 'project-pricing',
    category: 'pricing',

    question: text(
      'How much does a software project cost?',
      '소프트웨어 개발 비용은 얼마인가요?',
      'Combien coûte un projet logiciel ?',
    ),

    answer: text(
      'Development costs depend on functionality, complexity, integrations, testing requirements and project scope. The Project Estimator provides an illustrative budget range. A real quotation requires a detailed review of your requirements.',
      '개발 비용은 기능, 복잡도, 외부 연동, 테스트 요구사항 및 개발 범위에 따라 달라집니다. 프로젝트 견적 시뮬레이터에서 참고용 예산을 확인할 수 있으며 실제 견적은 상세 요구사항 검토가 필요합니다.',
      'Le coût dépend des fonctionnalités, de la complexité, des intégrations, des tests et du périmètre du projet. L’estimateur fournit une fourchette indicative. Un devis réel nécessite une étude détaillée de vos besoins.',
    ),

    link: {
      href: '/estimator',

      label: text(
        'Simulate Project Cost',
        '프로젝트 비용 시뮬레이션',
        'Simuler le coût du projet',
      ),
    },
  },

  {
    id: 'simulation-pricing',
    category: 'pricing',

    question: text(
      'Are simulator prices official quotations?',
      '시뮬레이터의 가격은 공식 견적인가요?',
      'Les prix du simulateur constituent-ils des devis officiels ?',
    ),

    answer: text(
      'No. All simulator prices, working hours and development timelines are illustrative. They do not constitute a quotation, contract or guaranteed delivery schedule. Actual commercial terms must be agreed separately.',
      '아니요. 시뮬레이터에 표시되는 가격, 작업 시간 및 개발 일정은 참고용입니다. 공식 견적, 계약 또는 납품 일정 보장을 의미하지 않으며 실제 조건은 별도로 협의해야 합니다.',
      'Non. Les prix, heures de travail et délais affichés sont indicatifs. Ils ne constituent ni un devis officiel, ni un contrat, ni une garantie de livraison. Les conditions commerciales réelles doivent être convenues séparément.',
    ),
  },

  {
    id: 'currencies',
    category: 'pricing',

    question: text(
      'Which currencies are supported?',
      '어떤 통화를 지원하나요?',
      'Quelles devises sont prises en charge ?',
    ),

    answer: text(
      'The planning simulators support USD, EUR, KRW, GBP, CAD, AUD, XAF and XOF. Currency conversions use fixed illustrative exchange rates. Actual invoicing currencies and payment arrangements must be agreed separately.',
      '계획 시뮬레이터는 USD, EUR, KRW, GBP, CAD, AUD, XAF 및 XOF를 지원합니다. 시뮬레이션용 고정 환율을 사용하며 실제 결제 통화와 결제 조건은 별도로 협의합니다.',
      'Les simulateurs prennent en charge USD, EUR, KRW, GBP, CAD, AUD, XAF et XOF. Les conversions utilisent des taux indicatifs fixes. Les devises de facturation et modalités de paiement réelles doivent être convenues séparément.',
    ),
  },

  {
    id: 'payment',
    category: 'pricing',

    question: text(
      'How are project payments organized?',
      '프로젝트 결제는 어떻게 진행되나요?',
      'Comment les paiements sont-ils organisés ?',
    ),

    answer: text(
      'Depending on the project, payment arrangements may be organized around agreed milestones, hourly development work or a defined project scope. Payment methods, amounts and schedules must be established before development begins.',
      '프로젝트에 따라 단계별 결제, 시간 단위 개발 비용 또는 확정된 개발 범위를 기준으로 결제 조건을 협의할 수 있습니다. 결제 방법, 금액 및 일정은 개발 시작 전에 결정해야 합니다.',
      'Selon le projet, les paiements peuvent être organisés par étapes, selon le temps de travail ou sur la base d’un périmètre défini. Les modalités, montants et échéances doivent être établis avant le début du développement.',
    ),
  },

  {
    id: 'timeline',
    category: 'development',

    question: text(
      'How long does development take?',
      '개발 기간은 얼마나 걸리나요?',
      'Combien de temps dure le développement ?',
    ),

    answer: text(
      'Development timelines vary according to complexity, functionality, integrations, testing and availability. Small assignments may require only a few working days, while larger applications may require several weeks or months. A schedule is established after reviewing the requirements.',
      '개발 기간은 복잡도, 기능, 외부 연동, 테스트 및 일정에 따라 달라집니다. 소규모 업무는 며칠이 소요될 수 있으며 대규모 애플리케이션은 수주 또는 수개월이 필요할 수 있습니다. 상세 요구사항 검토 후 일정을 협의합니다.',
      'Les délais varient selon la complexité, les fonctionnalités, les intégrations, les tests et les disponibilités. Une petite mission peut nécessiter quelques jours, tandis qu’une application plus importante peut demander plusieurs semaines ou mois.',
    ),
  },

  {
    id: 'technologies',
    category: 'development',

    question: text(
      'Which technologies do you work with?',
      '어떤 기술을 사용하나요?',
      'Avec quelles technologies travaillez-vous ?',
    ),

    answer: text(
      'My core development stack includes Node.js, Express, TypeScript, Go, Java, Spring Boot, React, Next.js, PostgreSQL and MySQL. Technology selection depends on the application requirements, architecture and maintainability considerations.',
      '주요 기술 스택은 Node.js, Express, TypeScript, Go, Java, Spring Boot, React, Next.js, PostgreSQL 및 MySQL입니다. 프로젝트 요구사항, 아키텍처 및 유지보수성을 고려하여 기술을 선택합니다.',
      'Mes principales technologies sont Node.js, Express, TypeScript, Go, Java, Spring Boot, React, Next.js, PostgreSQL et MySQL. Le choix dépend des besoins, de l’architecture et de la maintenabilité du projet.',
    ),

    link: {
      href: '#skills',

      label: text(
        'Explore Technical Expertise',
        '기술 전문성 보기',
        'Découvrir les compétences techniques',
      ),
    },
  },

  {
    id: 'existing-application',
    category: 'development',

    question: text(
      'Can you work on an existing application?',
      '기존 애플리케이션도 개선할 수 있나요?',
      'Pouvez-vous intervenir sur une application existante ?',
    ),

    answer: text(
      'Yes. Existing applications can be reviewed for bug fixes, new features, backend improvements, database changes and architectural improvements. The codebase and technical requirements must first be evaluated.',
      '네. 기존 애플리케이션의 버그 수정, 신규 기능, 백엔드 개선, 데이터베이스 변경 및 아키텍처 개선을 검토할 수 있습니다. 먼저 기존 코드와 기술적 요구사항을 평가해야 합니다.',
      'Oui. Je peux étudier des interventions portant sur les bugs, les nouvelles fonctionnalités, les améliorations backend, les bases de données et l’architecture. Le code existant doit d’abord être évalué.',
    ),
  },

  {
    id: 'deployment',
    category: 'development',

    question: text(
      'Can you deploy my application?',
      '애플리케이션 배포도 가능한가요?',
      'Pouvez-vous déployer mon application ?',
    ),

    answer: text(
      'Deployment assistance can be included in the project scope. This may involve application configuration, environment variables, database connections and cloud deployment. Hosting and external service fees are separate unless explicitly included in an agreement.',
      '프로젝트 범위에 배포 지원을 포함할 수 있습니다. 애플리케이션 설정, 환경 변수, 데이터베이스 연결 및 클라우드 배포 등이 포함될 수 있습니다. 호스팅 및 외부 서비스 비용은 별도입니다.',
      'L’assistance au déploiement peut être incluse dans le périmètre du projet, notamment la configuration, les variables d’environnement, les connexions aux bases de données et le déploiement cloud. Les frais externes restent distincts sauf accord contraire.',
    ),
  },

  {
    id: 'source-code',
    category: 'ownership',

    question: text(
      'Who owns the source code after delivery?',
      '납품 후 소스 코드의 소유권은 누구에게 있나요?',
      'À qui appartient le code source après la livraison ?',
    ),

    answer: text(
      'Source code ownership, usage rights and delivery conditions must be defined in the project agreement. Third-party libraries, open-source components and pre-existing reusable code remain subject to their applicable licenses and ownership terms.',
      '소스 코드 소유권, 사용 권한 및 납품 조건은 프로젝트 계약에서 정해야 합니다. 외부 라이브러리, 오픈소스 및 기존 재사용 코드는 해당 라이선스와 소유권 조건을 따릅니다.',
      'La propriété du code source, les droits d’utilisation et les conditions de livraison doivent être définis dans l’accord du projet. Les bibliothèques tierces, composants open source et codes préexistants restent soumis à leurs licences et conditions applicables.',
    ),
  },

  {
    id: 'nda',
    category: 'ownership',

    question: text(
      'Can we discuss a confidentiality agreement or NDA?',
      '비밀유지계약서(NDA)를 협의할 수 있나요?',
      'Pouvons-nous discuter d’un accord de confidentialité ?',
    ),

    answer: text(
      'Confidentiality requirements and potential non-disclosure agreements can be discussed before a project begins. Any agreement must be reviewed and accepted by both parties before confidential information is shared.',
      '프로젝트 시작 전에 비밀유지 요구사항과 NDA를 협의할 수 있습니다. 기밀 정보를 공유하기 전에 양측이 계약 내용을 검토하고 동의해야 합니다.',
      'Les exigences de confidentialité et les éventuels accords de non-divulgation peuvent être discutés avant le projet. Tout accord doit être examiné et accepté par les deux parties avant le partage d’informations confidentielles.',
    ),
  },

  {
    id: 'security',
    category: 'ownership',

    question: text(
      'How do you approach application security?',
      '애플리케이션 보안은 어떻게 고려하나요?',
      'Comment abordez-vous la sécurité des applications ?',
    ),

    answer: text(
      'Security considerations may include authentication, authorization, input validation, secure password storage, environment configuration and appropriate access controls. Requirements depend on the application and its risk profile. No application can be guaranteed completely free of vulnerabilities.',
      '사용자 인증, 권한 관리, 입력 검증, 안전한 비밀번호 저장, 환경 설정 및 접근 제어 등을 고려합니다. 보안 요구사항은 애플리케이션과 위험 수준에 따라 결정되며 모든 취약점이 완전히 제거된다고 보장할 수는 없습니다.',
      'La sécurité peut inclure l’authentification, les autorisations, la validation des entrées, le stockage sécurisé des mots de passe, la configuration et les contrôles d’accès. Les exigences dépendent des risques du projet. Aucune application ne peut être garantie totalement exempte de vulnérabilités.',
    ),
  },

  {
    id: 'maintenance',
    category: 'support',

    question: text(
      'Do you offer ongoing software maintenance?',
      '지속적인 소프트웨어 유지보수도 제공하나요?',
      'Proposez-vous une maintenance logicielle continue ?',
    ),

    answer: text(
      'Maintenance and ongoing development arrangements can be discussed separately. These may include bug fixes, dependency updates, small improvements and technical assistance within an agreed scope.',
      '유지보수 및 지속적인 개발 지원은 별도로 협의할 수 있습니다. 합의된 범위 내에서 버그 수정, 의존성 업데이트, 소규모 개선 및 기술 지원을 포함할 수 있습니다.',
      'La maintenance et le développement continu peuvent faire l’objet d’un accord distinct, incluant notamment les corrections de bugs, les mises à jour de dépendances, les améliorations et l’assistance technique.',
    ),
  },

  {
    id: 'future-features',
    category: 'support',

    question: text(
      'Can I request additional features after delivery?',
      '납품 후 추가 기능을 요청할 수 있나요?',
      'Puis-je demander de nouvelles fonctionnalités après la livraison ?',
    ),

    answer: text(
      'Yes. Additional features can be reviewed as new development requests. Their scope, cost and schedule will depend on the existing application and the requested changes.',
      '네. 추가 기능은 신규 개발 요청으로 검토할 수 있습니다. 개발 범위, 비용 및 일정은 기존 애플리케이션과 요청한 변경 사항에 따라 결정됩니다.',
      'Oui. Les fonctionnalités supplémentaires peuvent être étudiées comme de nouvelles demandes de développement. Leur périmètre, coût et délai dépendront de l’application existante et des modifications souhaitées.',
    ),
  },

  {
    id: 'documentation',
    category: 'support',

    question: text(
      'Will I receive technical documentation?',
      '기술 문서도 제공되나요?',
      'Recevrai-je une documentation technique ?',
    ),

    answer: text(
      'Technical documentation can be included in the agreed deliverables. Depending on the project, this may cover setup instructions, API documentation, environment configuration and deployment guidance.',
      '기술 문서는 합의된 결과물에 포함할 수 있습니다. 프로젝트에 따라 설치 방법, API 문서, 환경 설정 및 배포 가이드 등을 제공할 수 있습니다.',
      'La documentation technique peut être incluse dans les livrables convenus, notamment les instructions d’installation, la documentation API, la configuration et les guides de déploiement.',
    ),
  },

  {
    id: 'development-teams',
    category: 'collaboration',

    question: text(
      'Can you collaborate with an existing development team?',
      '기존 개발팀과 협업할 수 있나요?',
      'Pouvez-vous collaborer avec une équipe de développement existante ?',
    ),

    answer: text(
      'Yes. Collaboration with existing teams can be discussed, including backend development, API implementation, feature delivery, code contributions and technical improvements. Responsibilities and working processes should be agreed beforehand.',
      '네. 기존 개발팀과 백엔드 개발, API 구현, 기능 개발, 코드 기여 및 기술 개선 등의 협업을 논의할 수 있습니다. 업무 책임과 협업 방식은 사전에 협의해야 합니다.',
      'Oui. Une collaboration avec une équipe existante peut être envisagée pour le développement backend, les API, les fonctionnalités et les améliorations techniques. Les responsabilités et méthodes de travail doivent être définies au préalable.',
    ),
  },

  {
    id: 'employment',
    category: 'collaboration',

    question: text(
      'Are you open to employment opportunities?',
      '채용 제안도 가능한가요?',
      'Êtes-vous ouvert aux opportunités d’emploi ?',
    ),

    answer: text(
      'Yes. I am open to discussing backend, full-stack and software development opportunities, as well as suitable professional collaborations. Recruiters and hiring managers are welcome to contact me with relevant position details.',
      '네. 백엔드, 풀스택 및 소프트웨어 개발 직무와 적합한 전문 협업 기회를 논의할 수 있습니다. 채용 담당자는 관련 직무 정보를 포함하여 문의해 주세요.',
      'Oui. Je suis ouvert aux opportunités de développement backend, full-stack et logiciel, ainsi qu’aux collaborations professionnelles pertinentes. Les recruteurs peuvent me contacter en précisant les informations du poste.',
    ),

    link: {
      href: '/contact',

      label: text(
        'Discuss an Opportunity',
        '채용 기회 문의',
        'Discuter d’une opportunité',
      ),
    },
  },

  {
    id: 'getting-started',
    category: 'collaboration',

    question: text(
      'How do we get started?',
      '어떻게 시작할 수 있나요?',
      'Comment commencer ?',
    ),

    answer: text(
      'Start by describing your idea, business objectives or technical requirements. You can use the free planning tools to organize your project or contact me directly. We can then discuss feasibility, development scope, availability and possible next steps.',
      '아이디어, 비즈니스 목표 또는 기술적 요구사항을 설명하는 것부터 시작하세요. 무료 계획 도구를 이용하거나 직접 문의할 수 있습니다. 이후 개발 가능성, 범위, 일정 및 다음 단계를 논의할 수 있습니다.',
      'Commencez par présenter votre idée, vos objectifs ou vos besoins techniques. Vous pouvez utiliser les outils de planification gratuits ou me contacter directement afin de discuter de la faisabilité, du périmètre, des disponibilités et des prochaines étapes.',
    ),

    link: {
      href: '#consultation',

      label: text(
        'Visit Consultation Center',
        '상담 센터 이용',
        'Accéder au centre de consultation',
      ),
    },
  },
];

const content = {
  en: {
    label: 'Frequently Asked Questions',

    title: 'Good questions. Clear answers.',

    description:
      'Find answers to common questions about software development, project planning, pricing and professional collaboration.',

    search: 'Search questions...',

    clear: 'Clear search',

    categories: {
      all: 'All Questions',
      general: 'General',
      pricing: 'Pricing & Payments',
      development: 'Development',
      ownership: 'Ownership & Security',
      support: 'Support',
      collaboration: 'Collaboration',
    },

    results: 'Questions found',

    emptyTitle: 'No matching questions',

    emptyDescription:
      'Try a different keyword or select another category.',

    reset: 'Reset Filters',

    helpTitle: 'Still have a question?',

    helpDescription:
      'Every project is different. Get in touch if you need more information about your specific requirements.',

    contact: 'Contact Me',

    estimate: 'Project Estimator',

    proposal: 'Project Brief Builder',

    notice:
      'The information provided here is general guidance. Project-specific commercial, legal and technical conditions must be agreed separately.',
  },

  ko: {
    label: '자주 묻는 질문',

    title: '궁금한 질문에 명확한 답변을.',

    description:
      '소프트웨어 개발, 프로젝트 계획, 비용 및 전문적인 협업에 관한 자주 묻는 질문을 확인하세요.',

    search: '질문 검색...',

    clear: '검색 지우기',

    categories: {
      all: '모든 질문',
      general: '일반',
      pricing: '비용 및 결제',
      development: '개발',
      ownership: '소유권 및 보안',
      support: '기술 지원',
      collaboration: '협업',
    },

    results: '검색된 질문',

    emptyTitle: '일치하는 질문이 없습니다',

    emptyDescription:
      '다른 검색어를 입력하거나 카테고리를 변경해 주세요.',

    reset: '필터 초기화',

    helpTitle: '추가 질문이 있으신가요?',

    helpDescription:
      '모든 프로젝트는 다릅니다. 구체적인 요구사항에 대한 추가 정보가 필요하시면 문의해 주세요.',

    contact: '문의하기',

    estimate: '프로젝트 견적 시뮬레이터',

    proposal: '프로젝트 기획서 작성',

    notice:
      '위 정보는 일반적인 안내입니다. 프로젝트별 상업적, 법적 및 기술적 조건은 별도로 협의해야 합니다.',
  },

  fr: {
    label: 'Questions fréquentes',

    title: 'De bonnes questions. Des réponses claires.',

    description:
      'Retrouvez les réponses aux questions fréquentes sur le développement logiciel, les budgets, la planification et la collaboration professionnelle.',

    search: 'Rechercher une question...',

    clear: 'Effacer la recherche',

    categories: {
      all: 'Toutes les questions',
      general: 'Général',
      pricing: 'Tarifs et paiements',
      development: 'Développement',
      ownership: 'Propriété et sécurité',
      support: 'Assistance',
      collaboration: 'Collaboration',
    },

    results: 'Questions trouvées',

    emptyTitle: 'Aucune question correspondante',

    emptyDescription:
      'Essayez un autre mot-clé ou sélectionnez une autre catégorie.',

    reset: 'Réinitialiser les filtres',

    helpTitle: 'Vous avez encore une question ?',

    helpDescription:
      'Chaque projet est différent. Contactez-moi pour obtenir davantage d’informations concernant vos besoins spécifiques.',

    contact: 'Me contacter',

    estimate: 'Estimateur de projet',

    proposal: 'Cahier des charges',

    notice:
      'Ces informations sont fournies à titre général. Les conditions commerciales, juridiques et techniques propres à chaque projet doivent être convenues séparément.',
  },
} as const;

const categories: Category[] = [
  'all',
  'general',
  'pricing',
  'development',
  'ownership',
  'support',
  'collaboration',
];

function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim();
}

export default function CommercialFAQ() {
  const currentLocale = useLocale();

  const locale: Locale =
    currentLocale === 'ko' ||
    currentLocale === 'fr'
      ? currentLocale
      : 'en';

  const copy = content[locale];

  const [category, setCategory] =
    useState<Category>('all');

  const [search, setSearch] =
    useState('');

  const [expandedId, setExpandedId] =
    useState<string | null>(null);

  const query = normalizeSearch(search);

  const filteredQuestions = questions.filter(
    (item) => {
      const matchesCategory =
        category === 'all' ||
        item.category === category;

      const searchableText = normalizeSearch(
        [
          item.question[locale],
          item.answer[locale],
          copy.categories[item.category],
        ].join(' '),
      );

      const matchesSearch =
        query === '' ||
        query.split(/\s+/).every(
          (word) => searchableText.includes(word),
        );

      return matchesCategory && matchesSearch;
    },
  );

  function resolveHref(href: string) {
    return href.startsWith('#')
      ? href
      : `/${locale}${href}`;
  }

  function changeCategory(next: Category) {
    setCategory(next);
    setExpandedId(null);
  }

  function resetFilters() {
    setCategory('all');
    setSearch('');
    setExpandedId(null);
  }

  function toggleQuestion(id: string) {
    setExpandedId((previous) =>
      previous === id ? null : id,
    );
  }

  return (
    <section
      id="faq"
      className="
        section-spacing section-divider
        scroll-mt-24
      "
    >
      <style>{`
        .commercial-faq-item {
          transition:
            border-color 250ms ease,
            background-color 250ms ease;
        }

        .commercial-faq-item:hover {
          border-color:
            color-mix(
              in srgb,
              var(--primary) 30%,
              var(--border)
            );
        }

        .commercial-faq-answer {
          animation:
            commercial-faq-enter
            280ms ease-out both;
        }

        .commercial-faq-line {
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
            commercial-faq-flow
            8s linear infinite;
        }

        @keyframes commercial-faq-enter {
          from {
            opacity: 0;
            transform: translateY(-5px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes commercial-faq-flow {
          from {
            background-position: 200% 0;
          }

          to {
            background-position: 0% 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .commercial-faq-item,
          .commercial-faq-answer,
          .commercial-faq-line {
            animation: none;
            transition: none;
          }
        }
      `}</style>

      <div className="site-container">

        {/* Section introduction */}

        <header className="mb-10">
          <div
            className="
              inline-flex items-center gap-2
              rounded-full border
              border-primary/20
              bg-primary/5 px-4 py-2
              text-xs font-medium
              text-primary-light
            "
          >
            <HelpCircle size={16} />

            {copy.label}
          </div>

          <h2
            className="
              mt-6 max-w-4xl text-3xl
              font-bold tracking-[-0.035em]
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
        </header>

        {/* Search and categories */}

        <div
          className="
            rounded-2xl border border-border
            bg-surface p-5 sm:p-7
          "
        >
          <div
            className="
              flex items-center gap-3
              rounded-xl border border-border
              bg-background-secondary/40
              px-4 transition-colors
              focus-within:border-primary/50
            "
          >
            <Search
              size={20}
              className="shrink-0 text-text-muted"
            />

            <input
              type="search"
              aria-label={copy.search}
              value={search}
              placeholder={copy.search}
              onChange={(event) => {
                setSearch(event.target.value);
                setExpandedId(null);
              }}
              className="
                min-w-0 flex-1 bg-transparent
                py-4 text-sm
                text-foreground outline-none
                placeholder:text-text-muted
                [&::-webkit-search-cancel-button]:hidden
              "
            />

            {search && (
              <button
                type="button"
                aria-label={copy.clear}
                onClick={() => {
                  setSearch('');
                  setExpandedId(null);
                }}
                className="
                  rounded-lg p-2
                  text-text-muted
                  hover:bg-background-secondary
                  hover:text-foreground
                "
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* FAQ category filters */}

          <div
            role="group"
            aria-label={copy.label}
            className="mt-5 flex flex-wrap gap-2"
          >
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => changeCategory(item)}
                className={`
                  rounded-lg border
                  px-4 py-2.5
                  text-xs font-medium
                  transition-colors

                  ${
                    category === item
                      ? 'border-primary/40 bg-primary/10 text-primary-light'
                      : 'border-border bg-background-secondary/30 text-text-secondary hover:border-primary/30'
                  }
                `}
              >
                {copy.categories[item]}
              </button>
            ))}
          </div>

          {/* Search results count */}

          <div
            aria-live="polite"
            className="
              mt-5 flex items-center
              justify-between gap-3
              border-t border-border pt-4
              text-xs text-text-muted
            "
          >
            <span>
              {filteredQuestions.length}
              {' '}
              {copy.results}
            </span>

            {(search || category !== 'all') && (
              <button
                type="button"
                onClick={resetFilters}
                className="
                  font-medium text-primary-light
                  hover:text-foreground
                "
              >
                {copy.reset}
              </button>
            )}
          </div>
        </div>

        {/* FAQ accordion */}

        <div className="mt-7 space-y-3">
          {filteredQuestions.length > 0 ? (
            filteredQuestions.map((item) => {
              const expanded =
                expandedId === item.id;

              return (
                <article
                  key={item.id}
                  className={`
                    commercial-faq-item
                    overflow-hidden rounded-xl
                    border bg-surface

                    ${
                      expanded
                        ? 'border-primary/35'
                        : 'border-border'
                    }
                  `}
                >
                  <h3>
                    <button
                      id={`faq-question-${item.id}`}
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`faq-answer-${item.id}`}
                      onClick={() => toggleQuestion(item.id)}
                      className="
                        flex w-full items-center
                        justify-between gap-5
                        p-5 text-left
                        sm:px-6 sm:py-5
                      "
                    >
                      <div
                        className="
                          flex min-w-0
                          items-start gap-3
                        "
                      >
                        <span
                          className={`
                            mt-0.5 flex h-8 w-8
                            shrink-0 items-center
                            justify-center
                            rounded-lg border

                            ${
                              expanded
                                ? 'border-primary/20 bg-primary/10 text-primary-light'
                                : 'border-border bg-background-secondary/40 text-text-muted'
                            }
                          `}
                        >
                          <HelpCircle size={17} />
                        </span>

                        <span
                          className="
                            min-w-0 text-sm
                            font-semibold leading-7
                            text-foreground
                          "
                        >
                          {item.question[locale]}
                        </span>
                      </div>

                      <ChevronDown
                        size={19}
                        className={`
                          shrink-0 text-primary-light
                          transition-transform
                          duration-300
                          motion-reduce:transition-none

                          ${expanded ? 'rotate-180' : ''}
                        `}
                      />
                    </button>
                  </h3>

                  <div
                    id={`faq-answer-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-question-${item.id}`}
                    hidden={!expanded}
                  >
                    {expanded && (
                      <div
                        className="
                          commercial-faq-answer
                          border-t border-border
                          px-5 py-6
                          sm:px-6
                        "
                      >
                        <span
                          className="
                            inline-flex rounded-md
                            border border-primary/15
                            bg-primary/5
                            px-2.5 py-1
                            text-[10px]
                            text-primary-light
                          "
                        >
                          {copy.categories[item.category]}
                        </span>

                        <p
                          className="
                            mt-4 text-sm leading-8
                            text-text-secondary
                          "
                        >
                          {item.answer[locale]}
                        </p>

                        {item.link && (
                          <Link
                            href={resolveHref(item.link.href)}
                            className="
                              mt-5 inline-flex
                              items-center gap-2
                              text-xs font-semibold
                              text-primary-light
                              hover:text-foreground
                            "
                          >
                            {item.link.label[locale]}

                            <ArrowUpRight size={15} />
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })
          ) : (
            <div
              className="
                rounded-2xl border border-dashed
                border-border bg-surface
                px-6 py-14 text-center
              "
            >
              <div
                className="
                  mx-auto flex h-16 w-16
                  items-center justify-center
                  rounded-2xl
                  bg-background-secondary
                  text-text-muted
                "
              >
                <Search size={28} />
              </div>

              <h3
                className="
                  mt-5 text-xl font-semibold
                  text-foreground
                "
              >
                {copy.emptyTitle}
              </h3>

              <p
                className="
                  mt-3 text-sm leading-7
                  text-text-secondary
                "
              >
                {copy.emptyDescription}
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="btn-secondary mt-6"
              >
                {copy.reset}
              </button>
            </div>
          )}
        </div>

        {/* General information notice */}

        <div className="mt-6 flex items-start gap-2">
          <ShieldCheck
            size={16}
            className="mt-1 shrink-0 text-success"
          />

          <p
            className="
              max-w-3xl text-xs leading-6
              text-text-muted
            "
          >
            {copy.notice}
          </p>
        </div>

        {/* Contact and planning tools */}

        <div
          className="
            relative isolate mt-12
            overflow-hidden rounded-3xl
            border border-border
            bg-surface p-7 sm:p-10
          "
        >
          <div
            aria-hidden="true"
            className="
              commercial-faq-line
              pointer-events-none absolute
              inset-x-0 top-0 h-px
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -right-24 -top-24 -z-10
              h-80 w-80 rounded-full
              bg-primary/10 blur-[100px]
            "
          />

          <div
            className="
              flex flex-col items-start
              justify-between gap-8
              lg:flex-row lg:items-center
            "
          >
            <div className="max-w-xl">
              <div
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-xl border
                  border-primary/20
                  bg-primary/10
                  text-primary-light
                "
              >
                <MessageSquare size={24} />
              </div>

              <h3
                className="
                  mt-5 text-2xl font-semibold
                  tracking-tight text-foreground
                  sm:text-3xl
                "
              >
                {copy.helpTitle}
              </h3>

              <p
                className="
                  mt-4 text-sm leading-8
                  text-text-secondary
                "
              >
                {copy.helpDescription}
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3">
              <Link
                href={`/${locale}/contact`}
                className="btn-primary justify-center"
              >
                {copy.contact}

                <ArrowRight size={17} />
              </Link>

              <Link
                href={`/${locale}/estimator`}
                className="btn-secondary justify-center"
              >
                <Calculator size={16} />

                {copy.estimate}
              </Link>

              <Link
                href={`/${locale}/proposal`}
                className="btn-secondary justify-center"
              >
                <ClipboardList size={16} />

                {copy.proposal}
              </Link>
            </div>
          </div>
        </div>

        {/* International collaboration */}

        <div
          className="
            mt-6 flex flex-wrap
            items-center justify-center
            gap-3 text-xs text-text-muted
          "
        >
          <Globe2 size={15} />

          <span>English</span>

          <span aria-hidden="true">·</span>

          <span>Français</span>

          <span aria-hidden="true">·</span>

          <span>한국어</span>
        </div>
      </div>
    </section>
  );
}
