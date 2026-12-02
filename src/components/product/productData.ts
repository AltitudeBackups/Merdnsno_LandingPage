export interface CoreCapability {
  id: string
  title: string
  description: string
  bullets: string[]
}

export interface WorkflowStep {
  step: string
  title: string
  description: string
  recordType: string
}

export interface ArchitectureLayer {
  layer: string
  title: string
  badge: 'IMPLEMENTED CORE' | 'PROPOSED / SHOWCASE ONLY'
  isProposed?: boolean
  description: string
  items: string[]
}

export interface NvidiaShowcaseItem {
  name: string
  subtitle: string
  role: string
}

export interface GovernanceItem {
  code: string
  title: string
  description: string
}

export interface RoadmapMilestone {
  number: string
  title: string
  status: 'PLANNED'
  description: string
}

export interface UseCaseItem {
  role: string
  audience: string
  description: string
}

export const HERO_PREFERENCES = [
  'Budget: Under $150',
  'Waterproof',
  'Size 9',
  'In Stock',
]

export const HERO_COMPARISON_ROWS = [
  {
    attribute: 'Price',
    left: '$118',
    right: '$149',
  },
  {
    attribute: 'Water Resistance',
    left: 'DWR Coated',
    right: 'Full Membrane',
  },
  {
    attribute: 'Weight',
    left: '285 g',
    right: '310 g',
  },
  {
    attribute: 'Availability',
    left: 'In Stock (Size 9)',
    right: 'In Stock (Size 9)',
  },
]

export const CORE_CAPABILITIES: CoreCapability[] = [
  {
    id: '01',
    title: 'Product Catalogue & Information Management',
    description:
      'Centralizes structured product records across retailers and brands in a single governed catalogue.',
    bullets: [
      'Manages product listings, categories, brands, technical specifications, pricing, images, and availability statuses.',
      'Supports structured attribute classification and preserved product update histories.',
    ],
  },
  {
    id: '02',
    title: 'Product Discovery & Search',
    description:
      'Enables fast, deterministic discovery across standardized product listings without noisy guesswork.',
    bullets: [
      'Provides keyword search and category-based catalogue browsing across standardized product records.',
      'Filters results by price range, brand, specifications, product attributes, and catalogue availability.',
    ],
  },
  {
    id: '03',
    title: 'Shopping Preferences & Personalization',
    description:
      'Captures shopper constraints once and carries them consistently across every discovery session.',
    bullets: [
      'Stores shopper budgets, preferred sizes, product interests, and required attributes in a persistent profile.',
      'Applies saved preference criteria during product discovery and list organization without manual re-entry.',
    ],
  },
  {
    id: '04',
    title: 'Side-by-Side Product Comparison',
    description:
      'Turns fragmented store descriptions into aligned, attribute-by-attribute product evaluations.',
    bullets: [
      'Aligns selected products across standardized specifications, pricing, features, and availability attributes.',
      'Eliminates cross-tab guesswork by normalizing inconsistent store product descriptions into structured comparison views.',
    ],
  },
  {
    id: '05',
    title: 'Shopping Lists & Recommendation Records',
    description:
      'Connects planned purchasing lists with traceable, preference-linked recommendation logs.',
    bullets: [
      'Organizes saved products into shareable shopping lists for planned purchasing decisions.',
      'Maintains structured recommendation records (rec#) linking suggested items to explicit preference matches and product attributes.',
    ],
  },
  {
    id: '06',
    title: 'Commerce Analytics & Reporting',
    description:
      'Surfaces clear catalogue and shopper engagement signals for merchandising and retail teams.',
    bullets: [
      'Aggregates product engagement summaries, popular category trends, comparison frequency, and catalogue completeness.',
      'Equips retailers and merchandising teams with structured performance reports across their catalogue.',
    ],
  },
]

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: 'Structure Catalogue Records',
    description:
      'Catalogue admins register products with standardized names, categories, specs, pricing, images, and availability status.',
    recordType: 'Catalogue & Spec Record',
  },
  {
    step: '02',
    title: 'Capture Shopper Preferences',
    description:
      'Customers define budget thresholds, size constraints, and attribute priorities once inside their workspace.',
    recordType: 'Preference Profile',
  },
  {
    step: '03',
    title: 'Search, Filter & Compare',
    description:
      'Shoppers query the unified catalogue, filter by saved constraints, and evaluate candidate products side by side.',
    recordType: 'Comparison Matrix',
  },
  {
    step: '04',
    title: 'Save, Record & Report',
    description:
      'Selected items are saved to shopping lists, preference-matched recommendation records are logged, and engagement metrics roll up into retailer dashboards.',
    recordType: 'rec# & Analytics Log',
  },
]

export const DATA_LINEAGE_NODES = [
  'Product Record + Price History',
  'Shopper Preference Profile',
  'Normalized Comparison View',
  'Shopping List + rec# Log',
  'Retailer Engagement Rollup',
]

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    layer: 'Layer 01',
    title: 'Presentation Layer',
    badge: 'IMPLEMENTED CORE',
    description:
      'Responsive web application interfaces for searchable product catalogues, shopping assistant workflows, side-by-side comparison views, shopping lists, and retailer analytics dashboards.',
    items: [
      'Searchable Catalogue & Attribute Filters',
      'Shopping Assistant & Preference Workspace',
      'Side-by-Side Comparison Views',
      'Shopping Lists & Retailer Analytics Dashboards',
    ],
  },
  {
    layer: 'Layer 02',
    title: 'Application & Business Logic Layer',
    badge: 'IMPLEMENTED CORE',
    description:
      'PHP / Laravel backend managing authentication, role-based access control, catalogue validation, search and filtering operations, preference management, comparison workflows, and commerce reporting.',
    items: [
      'PHP / Laravel Domain Services',
      'Authentication & Role-Based Access Control',
      'Catalogue Validation & Attribute Normalization',
      'Preference, Comparison & Reporting Workflows',
    ],
  },
  {
    layer: 'Layer 03',
    title: 'Data & Media Storage Layer',
    badge: 'IMPLEMENTED CORE',
    description:
      'SQL Relational Database storing users, roles, retailer accounts, stores, categories, brands, product records, specifications, preferences, shopping lists, comparison records, recommendation records, and audit logs, paired with Object / File Storage for product images and catalogue media.',
    items: [
      'SQL Relational Database (Core Entities & Audit Logs)',
      'Preserved Price & Catalogue Change Histories',
      'Recommendation & Comparison Record Tables',
      'Object / File Storage for Product Media',
    ],
  },
]

export const PROPOSED_LAYER: ArchitectureLayer = {
  layer: 'Layer 04',
  title: 'Proposed AI & Analytics Ecosystem',
  badge: 'PROPOSED / SHOWCASE ONLY',
  isProposed: true,
  description:
    'Separate presentation boundary illustrating where NVIDIA technologies (Merlin, NeMo, NIM & Triton, RAPIDS) map conceptually to future recommendation, conversational assistance, inference serving, and large-scale commerce analytics workloads.',
  items: [
    'NVIDIA Merlin — Candidate Retrieval & Ranking Concept',
    'NVIDIA NeMo — Conversational Discovery Concept',
    'NVIDIA NIM & Triton — Decoupled Inference Boundary',
    'NVIDIA RAPIDS — GPU-Accelerated Engagement Analytics',
  ],
}

export const NVIDIA_SHOWCASE_ITEMS: NvidiaShowcaseItem[] = [
  {
    name: 'NVIDIA Merlin',
    subtitle: 'Large-Scale Recommender Systems Ecosystem',
    role: 'Open-source framework ecosystem for building deep-learning recommender workflows, conceptually aligned with multi-stage candidate retrieval, filtering, and preference-aware product ranking for digital commerce catalogues.',
  },
  {
    name: 'NVIDIA NeMo',
    subtitle: 'Generative & Conversational AI Framework',
    role: 'End-to-end framework for customizing and aligning generative and conversational AI models, illustrating future natural-language shopping assistant interactions and guided product discovery workflows.',
  },
  {
    name: 'NVIDIA NIM & Triton Inference Server',
    subtitle: 'Packaged Microservices & Model Serving',
    role: 'NVIDIA NIM provides containerized, API-ready AI inference microservices while Triton Inference Server enables multi-model serving and dynamic batching across GPU/CPU infrastructure behind a decoupled service boundary.',
  },
  {
    name: 'NVIDIA RAPIDS (CUDA-X Data Science)',
    subtitle: 'GPU-Accelerated Commerce Analytics',
    role: 'GPU-accelerated data science and dataframe processing libraries within NVIDIA’s CUDA-X ecosystem, aligned with high-volume historical catalogue engagement, comparison trend aggregation, and retail intelligence workloads.',
  },
]

export const GOVERNANCE_ITEMS: GovernanceItem[] = [
  {
    code: 'GOV-01',
    title: 'Customer Data Governance',
    description:
      'Customer preferences, saved products, and shopping records are scoped to authorized users with controlled visibility across shopper and retailer contexts.',
  },
  {
    code: 'GOV-02',
    title: 'Catalogue Accuracy & Traceability',
    description:
      'Product specifications, pricing updates, availability statuses, and catalogue edits preserve historical records rather than silent overwrites.',
  },
  {
    code: 'GOV-03',
    title: 'Role-Based Access Control (RBAC)',
    description:
      'Distinct permission boundaries separate Shoppers, Retailers, Catalogue Administrators, and Platform Administrators across workspace operations.',
  },
  {
    code: 'GOV-04',
    title: 'Activity & Operational Audit Logs',
    description:
      'Critical account actions, catalogue updates, saved items, and administrative changes are recorded in structured activity histories for operational review.',
  },
]

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    number: '01',
    title: 'Core PHP/Laravel & SQL Commerce Foundation',
    status: 'PLANNED',
    description:
      'Establish normalized SQL schemas and Laravel domain services for product catalogues, categories, brands, specifications, customer preferences, and shopping lists.',
  },
  {
    number: '02',
    title: 'Role-Based Access Control & Catalogue Audit Trail',
    status: 'PLANNED',
    description:
      'Implement granular permission boundaries for shoppers, retailers, catalogue admins, and platform admins alongside immutable activity and price-change logs.',
  },
  {
    number: '03',
    title: 'Standardized Comparison & Recommendation Record Engine',
    status: 'PLANNED',
    description:
      'Build multi-attribute product comparison normalization and structured recommendation record tracking linked to explicit shopper preference rules.',
  },
  {
    number: '04',
    title: 'Retailer Commerce Intelligence & Engagement Dashboards',
    status: 'PLANNED',
    description:
      'Deliver structured reporting views summarizing product engagement, top-compared items, category demand trends, and incomplete listing alerts.',
  },
  {
    number: '05',
    title: 'Decoupled Inference Boundary Evaluation (NIM & Triton)',
    status: 'PLANNED',
    description:
      'Evaluate stateless REST service boundaries between Laravel and containerized NVIDIA NIM / Triton inference endpoints for future AI-assisted discovery.',
  },
  {
    number: '06',
    title: 'Recommender & Analytics Feasibility Assessment (Merlin, NeMo & RAPIDS)',
    status: 'PLANNED',
    description:
      'Assess offline recommendation workflows with NVIDIA Merlin, conversational query handling with NeMo, and GPU-accelerated engagement aggregation with RAPIDS.',
  },
]

export const USE_CASES: UseCaseItem[] = [
  {
    role: '01 · Shopper Workflow',
    audience: 'Individual Online Shoppers',
    description:
      'Save budget, size, and feature preferences once to filter clutter, compare up to four products side by side, and maintain organized shopping lists.',
  },
  {
    role: '02 · Retailer Operations',
    audience: 'E-Commerce Retailers & Store Operators',
    description:
      'Centralize scattered product specs, prices, images, and availability statuses in one structured catalogue workspace.',
  },
  {
    role: '03 · Merchandising',
    audience: 'Digital Merchandising Teams',
    description:
      'Track product price and availability history, identify missing catalogue attributes, and monitor which items shoppers compare most frequently.',
  },
  {
    role: '04 · Retail Intelligence',
    audience: 'Retail Managers & Commerce Analysts',
    description:
      'Review category engagement trends, preference-match patterns, and catalogue performance reports to guide inventory planning.',
  },
]
