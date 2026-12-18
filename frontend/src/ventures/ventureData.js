// Static venture content. Used for rendering and as an offline fallback when the API is unreachable.
// Service prices are intentionally absent: the blueprint lists exact prices as an open decision.
export const ventures = [
  { slug: 'so-tech', name: 'SO Tech', status: 'Live', tagline: 'Software, AI and security.',
    description: 'Web development, mobile applications, enterprise systems, AI integrations, cybersecurity services and technical consulting.',
    services: ['Website development', 'Mobile applications', 'Enterprise software', 'AI integrations', 'Cybersecurity services', 'Technical consulting'],
    extras: ['Service catalogue', 'Portfolio', 'Project enquiry', 'Support'], cta: 'Start a project enquiry' },
  { slug: 'so-easy', name: 'SO Easy', status: 'Beta', tagline: 'Budget first. Grow from there.',
    description: 'Budgeting-first money management: manual budgets, income and expense tracking, categories, savings goals, reminders and educational insights.',
    services: ['Budgets', 'Income and expenses', 'Categories', 'Savings goals', 'Reminders', 'Educational insights'],
    extras: ['Bank connections and investments are later-phase and subject to partner, legal and regulatory readiness.'], cta: 'Open your budget' },
  { slug: 'so-trade', name: 'SO Trade', status: 'Planned', tagline: 'Learn the markets. Respect the risk.',
    description: 'Trading education, market analysis tools, a journal and analytics. Education is kept separate from brokerage execution.',
    services: ['Trading education', 'Market analysis tools', 'Trading journal', 'Analytics'],
    extras: ['Trading involves risk of loss. SO Trade never promises returns and does not execute trades.'], cta: 'Ask about SO Trade' },
  { slug: 'so-faith', name: 'SO Faith & Worship', status: 'Live', tagline: 'Faith media and Bible learning.',
    description: 'Faith media, Bible learning resources, worship content, an episode library, multilingual content and companion-app links.',
    services: ['Faith media', 'Bible learning', 'Worship content', 'Episode library', 'Multilingual content', 'Companion apps'],
    extras: [], cta: 'Get in touch' },
  { slug: 'so-beautiful', name: 'SO Beautiful', status: 'Live', tagline: 'Hair and beauty, made personal.',
    description: 'Hair and beauty services, a product catalogue, appointment enquiries, service areas and a booking workflow.',
    services: ['Hair services', 'Beauty services', 'Product catalogue', 'Appointment enquiries'],
    extras: ['Service areas'], cta: 'Request an appointment' },
  { slug: 'so-fit', name: 'SO Fit', status: 'Live', tagline: 'Train. Move. Stay original.',
    description: 'Fitness programmes, membership enquiries, training resources, class schedules and wellness content.',
    services: ['Fitness programmes', 'Memberships', 'Training resources', 'Class schedules', 'Wellness content'],
    extras: [], cta: 'Ask about membership' },
  { slug: 'so-build', name: 'SO Build', status: 'Live', tagline: 'Construction and maintenance.',
    description: 'Construction and maintenance services, a project portfolio, quotation requests and project communications.',
    services: ['Construction', 'Maintenance', 'Project portfolio', 'Quotation requests'],
    extras: [], cta: 'Request a quotation' },
  { slug: 'so-logistics', name: 'SO Logistics', status: 'Live', tagline: 'Moving things that matter.',
    description: 'Transport, delivery and logistics, quote requests, shipment enquiries and customer support.',
    services: ['Transport', 'Delivery', 'Logistics', 'Shipment enquiries'],
    extras: [], cta: 'Request a quote' },
  { slug: 'so-clean', name: 'SO Clean', status: 'Live', tagline: 'Clean spaces. Pest-free.',
    description: 'Cleaning and pest-control service catalogue, coverage areas, quote requests and service booking.',
    services: ['Cleaning', 'Pest control', 'Coverage areas', 'Service booking'],
    extras: [], cta: 'Request a quote' },
  { slug: 'so-farming', name: 'SO Farming', status: 'Planned', tagline: 'Growing responsibly. Supplying reliably.',
    description: 'South African agriculture and fresh-food supply using SO-operated farms and verified partner farms: eggs, dairy, meat and fresh produce.',
    services: ['Eggs', 'Dairy', 'Meat', 'Fresh produce'], extras: [], cta: 'Enquire about SO Farming' },
];

export const findVenture = (slug) => ventures.find((v) => v.slug === slug);

export const solutions = [
  ['Website development', 'Fast, accessible, search-ready websites.'],
  ['Mobile apps', 'iOS and Android apps on shared back ends.'],
  ['Enterprise software', 'Line-of-business systems and integrations.'],
  ['AI integrations', 'Practical AI inside your existing workflows.'],
  ['Cybersecurity', 'Reviews, hardening and monitoring.'],
  ['Business technology', 'Architecture and delivery guidance.'],
];

// Status labels are placeholders: confirm real status per application before launch.
export const applications = [
  ['Study', 'Learning and revision companion.', 'Planned'],
  ['Memory / Storage', 'Private notes and file storage.', 'Planned'],
  ['AI Assistant', 'A helper across the SO ecosystem.', 'Waitlist'],
  ['SO Easy Finance', 'Budgeting-first money management.', 'Beta'],
];