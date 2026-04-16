export interface Metric {
  value: string;
  label: string;
}

export interface ProjectExtra {
  slug: string;
  accent: string;
  company: string;
  companyUrl: string;
  period: string;
  role: string;
  challenge: string;
  solution: string;
  images: { src: string; alt: string }[];
  metrics: Metric[];
  tags: string[];
  titleEs: string;
  titleEn: string;
  categoryEs: string;
  categoryEn: string;
}

export const projects: ProjectExtra[] = [
  {
    slug: 'kueski-ai-support',
    accent: '#7C3AED',
    company: 'Kueski',
    companyUrl: 'https://kueski.com',
    period: 'Aug 2024 – Present',
    role: 'Lead Backend Engineer',
    challenge:
      'Kueski\'s support team handled 50K+ monthly tickets manually. 70% were repetitive loan eligibility and payment queries — burning analyst time and stalling customer decisions at scale.',
    solution:
      'Built a reactive Spring Boot + Spring WebFlux microservice that processes support events from a Kafka topic at ~1M+ daily events. Integrated LLM APIs with a RAG pipeline over an internal knowledge base. Spring Cloud Gateway routes triage results to the appropriate downstream service. Spring Cloud Circuit Breaker ensures graceful degradation when the LLM API is slow.',
    images: [
      { src: '/images/kueski-app-home.webp', alt: 'Kueski app home screen' },
      { src: '/images/kueski-loan.webp', alt: 'Kueski personal loan flow' },
      { src: '/images/kueski-pay.webp', alt: 'KueskiPay B2B merchant portal' },
    ],
    metrics: [
      { value: '35%', label: 'Support automation gain' },
      { value: '~1M+', label: 'Daily events processed' },
      { value: '25%', label: 'Latency reduction' },
    ],
    tags: ['Spring Boot', 'Spring WebFlux', 'Kafka', 'LLM APIs', 'RAG', 'Spring Cloud', 'Docker'],
    titleEs: 'Microservicios Financieros con IA',
    titleEn: 'AI-Powered Financial Microservices',
    categoryEs: 'AI / FinTech',
    categoryEn: 'AI / FinTech',
  },
  {
    slug: 'kueski-dashboard',
    accent: '#059669',
    company: 'Kueski',
    companyUrl: 'https://kueski.com',
    period: 'Aug 2024 – Present',
    role: 'Lead Backend Engineer',
    challenge:
      'Fraud investigators were reviewing cases using stale batch-processed data, causing false negatives and slowing time-to-action by hours during high-risk periods.',
    solution:
      'Designed a vector-based search pipeline using Spring Boot + Spring Data Elasticsearch. Transaction embeddings are generated asynchronously via a WebFlux-powered enrichment service and indexed in Elasticsearch. Spring Security + JWT secures per-investigator access scopes. Observability via Micrometer + Prometheus/Grafana surfaces embedding latency and search hit rates in real time.',
    images: [
      { src: '/images/project-financial-dashboard.webp', alt: 'KueskiPay merchant dashboard' },
      { src: '/images/kueski-app-home.webp', alt: 'Kueski analytics overview' },
      { src: '/images/kueski-loan.webp', alt: 'Kueski loan flow UI' },
    ],
    metrics: [
      { value: '40%', label: 'Investigation time reduced' },
      { value: '30%', label: 'Incident response faster' },
      { value: '99.9%', label: 'Service uptime' },
    ],
    tags: ['Spring Boot', 'Elasticsearch', 'Spring Security', 'Redis', 'Micrometer', 'Prometheus', 'Grafana'],
    titleEs: 'Sistema de Detección de Fraude',
    titleEn: 'Fraud Detection System',
    categoryEs: 'FinTech / Backend',
    categoryEn: 'FinTech / Backend',
  },
  {
    slug: 'retool-platform',
    accent: '#D97706',
    company: 'Retool',
    companyUrl: 'https://retool.com',
    period: 'Apr 2021 – Jul 2024',
    role: 'Senior Backend Engineer',
    challenge:
      'Retool\'s internal tooling backends were inconsistent microservices with duplicated auth middleware, no shared API contracts, and no observability — causing P0 incidents every sprint.',
    solution:
      'Re-architected core services as Spring Boot microservices with consistent REST and GraphQL (Spring for GraphQL) interfaces. Replaced direct service calls with Kafka topics and AWS SQS queues for async dispatch, improving fault tolerance. Added Redis caching at the query layer, reducing average API response time by 40%. Instrumented all services with Micrometer + ELK stack.',
    images: [
      { src: '/images/project-tooling-platform.jpg', alt: 'Retool builder interface' },
      { src: '/images/retool-multimodal-01.svg', alt: 'Retool multimodal AI builder' },
      { src: '/images/retool-multimodal-02.svg', alt: 'Retool workflow automation' },
      { src: '/images/retool-multimodal-03.svg', alt: 'Retool app deployment' },
    ],
    metrics: [
      { value: '40%', label: 'API response time reduced' },
      { value: '45%', label: 'System throughput gain' },
      { value: '20%', label: 'Downtime reduction' },
    ],
    tags: ['Spring Boot', 'GraphQL', 'Kafka', 'AWS SQS', 'Redis', 'Micrometer', 'ELK', 'Docker'],
    titleEs: 'Plataforma de Herramientas Internas',
    titleEn: 'Internal Tooling Platform',
    categoryEs: 'Backend / Distribuido',
    categoryEn: 'Backend / Distributed',
  },
  {
    slug: 'retool-observability',
    accent: '#0891B2',
    company: 'Retool',
    companyUrl: 'https://retool.com',
    period: 'Apr 2021 – Jul 2024',
    role: 'Senior Backend Engineer',
    challenge:
      'Production issues were being discovered by users before the engineering team. No unified metrics, no distributed tracing, and no alerting — downtime was invisible until customer reports came in.',
    solution:
      'Rolled out OpenTelemetry instrumentation across all Spring Boot services via a shared auto-configuration library. Metrics flow to Prometheus and visualised in Grafana dashboards. Traces ship to OpenSearch (ELK) for cross-service root-cause analysis. Micrometer custom meters track business-level SLIs (query success rate, p99 latency). Reduced mean time to detect (MTTD) and respond (MTTR) significantly.',
    images: [
      { src: '/images/retool-multimodal-02.svg', alt: 'Retool workflow monitoring' },
      { src: '/images/retool-multimodal-03.svg', alt: 'Retool deployment pipeline' },
      { src: '/images/project-tooling-platform.jpg', alt: 'Retool platform overview' },
    ],
    metrics: [
      { value: '20%', label: 'Downtime reduction' },
      { value: '30%', label: 'Faster incident response' },
      { value: '100%', label: 'Service trace coverage' },
    ],
    tags: ['OpenTelemetry', 'Prometheus', 'Grafana', 'ELK / OpenSearch', 'Micrometer', 'Spring Boot'],
    titleEs: 'Observabilidad y Monitoreo',
    titleEn: 'Observability & Monitoring Stack',
    categoryEs: 'DevOps / Observabilidad',
    categoryEn: 'DevOps / Observability',
  },
  {
    slug: 'factorial-hr',
    accent: '#DB2777',
    company: 'Factorial',
    companyUrl: 'https://factorialhr.com',
    period: 'Jan 2019 – Mar 2021',
    role: 'Full Stack Engineer',
    challenge:
      'Factorial\'s HR modules ran on a mix of legacy Rails APIs and ad-hoc React components with no shared state strategy — leading to stale UI after mutations and slow response times under EU-scale load.',
    solution:
      'Rebuilt the scheduling, attendance, and payroll notification modules as Spring Boot REST APIs backed by PostgreSQL and MySQL. RabbitMQ drives async payroll and approval event flows. On the frontend, replaced legacy state with Redux Toolkit and React Query for server-state sync. Optimised N+1 query patterns, reducing average load times by 30%.',
    images: [
      { src: '/images/project-hr-platform.webp', alt: 'Factorial managers dashboard' },
      { src: '/images/factorial-hr-core.webp', alt: 'Factorial HR core module' },
      { src: '/images/factorial-scheduling.png', alt: 'Factorial auto scheduling' },
      { src: '/images/factorial-automation.png', alt: 'Factorial admin automation' },
    ],
    metrics: [
      { value: '30%', label: 'Load time improvement' },
      { value: '10K+', label: 'Users across Europe' },
      { value: '25%', label: 'User retention increase' },
    ],
    tags: ['Spring Boot', 'PostgreSQL', 'MySQL', 'RabbitMQ', 'React', 'Redux Toolkit', 'React Query'],
    titleEs: 'Plataforma HR Escalable',
    titleEn: 'Scalable HR Platform',
    categoryEs: 'HR / Full Stack',
    categoryEn: 'HR / Full Stack',
  },
  {
    slug: 'holded-accounting',
    accent: '#0891B2',
    company: 'Holded',
    companyUrl: 'https://holded.com',
    period: 'Jul 2016 – Dec 2018',
    role: 'Junior Frontend Engineer',
    challenge:
      'Holded\'s SaaS accounting platform had a legacy jQuery frontend with inconsistent UI patterns, no component reuse, and slow data loading — resulting in poor usability scores and high churn.',
    solution:
      'Migrated key modules (invoicing, financial control, inventory) to React with a consistent component library. Integrated REST APIs via Axios with centralised error handling and optimistic updates. Refactored legacy code reducing the bug backlog by 25%. Introduced reusable design-system components that cut new feature UI development time across the team.',
    images: [
      { src: '/images/holded-hero.webp', alt: 'Holded business management hero' },
      { src: '/images/holded-home1.png', alt: 'Holded invoicing module' },
      { src: '/images/holded-home2.png', alt: 'Holded financial control' },
      { src: '/images/holded-home3.webp', alt: 'Holded team & payroll module' },
    ],
    metrics: [
      { value: '25%', label: 'Bug backlog reduced' },
      { value: '20%', label: 'Faster data loading' },
      { value: '4mo', label: 'Migration timeline' },
    ],
    tags: ['React', 'JavaScript', 'REST API', 'Axios', 'CSS3', 'Jest', 'Agile'],
    titleEs: 'Módulos de Contabilidad',
    titleEn: 'Accounting Modules',
    categoryEs: 'FinTech / Frontend',
    categoryEn: 'FinTech / Frontend',
  },
];
