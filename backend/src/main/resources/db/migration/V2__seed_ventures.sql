-- Seed the SO ecosystem ventures and a starter service catalogue.
-- Fixed UUIDs keep seed data deterministic across environments.

INSERT INTO ventures (id, slug, name, tagline, description, status, display_order, created_at) VALUES
('00000000-0000-0000-0000-000000000001','so-tech','SO Tech','Software, AI and security.','Web development, mobile applications, enterprise systems, AI integrations, cybersecurity services and technical consulting.','ACTIVE',1,CURRENT_TIMESTAMP),
('00000000-0000-0000-0000-000000000002','so-easy','SO Easy','Budget first. Grow from there.','Budgeting-first money management: budgets, income and expenses, categories, savings goals and financial education.','BETA',2,CURRENT_TIMESTAMP),
('00000000-0000-0000-0000-000000000003','so-trade','SO Trade','Learn the markets. Respect the risk.','Trading education, market analysis tools, journal and analytics. Education only: no brokerage execution and no promised returns.','PLANNED',3,CURRENT_TIMESTAMP),
('00000000-0000-0000-0000-000000000004','so-faith','SO Faith & Worship','Faith media and Bible learning.','Faith media, Bible learning resources, worship content, an episode library, multilingual content and companion-app links.','ACTIVE',4,CURRENT_TIMESTAMP),
('00000000-0000-0000-0000-000000000005','so-beautiful','SO Beautiful','Hair and beauty, made personal.','Hair and beauty services, a product catalogue, appointment enquiries, service areas and a booking workflow.','ACTIVE',5,CURRENT_TIMESTAMP),
('00000000-0000-0000-0000-000000000006','so-fit','SO Fit','Train. Move. Stay original.','Fitness programmes, membership enquiries, training resources, class schedules and wellness content.','ACTIVE',6,CURRENT_TIMESTAMP),
('00000000-0000-0000-0000-000000000007','so-build','SO Build','Construction and maintenance.','Construction and maintenance services, a project portfolio, quotation requests and project communications.','ACTIVE',7,CURRENT_TIMESTAMP),
('00000000-0000-0000-0000-000000000008','so-logistics','SO Logistics','Moving things that matter.','Transport, delivery and logistics, quote requests, shipment enquiries and customer support.','ACTIVE',8,CURRENT_TIMESTAMP),
('00000000-0000-0000-0000-000000000009','so-clean','SO Clean','Clean spaces. Pest-free.','Cleaning and pest-control service catalogue, coverage areas, quote requests and service booking.','ACTIVE',9,CURRENT_TIMESTAMP);

INSERT INTO services (id, venture_id, name, slug, description, price_display, quote_required, status, created_at) VALUES
('10000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000001','Website development','website-development','Fast, accessible, search-ready websites.',NULL,TRUE,'ACTIVE',CURRENT_TIMESTAMP),
('10000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000001','Mobile applications','mobile-applications','iOS and Android apps built on shared back ends.',NULL,TRUE,'ACTIVE',CURRENT_TIMESTAMP),
('10000000-0000-0000-0000-000000000003','00000000-0000-0000-0000-000000000001','Enterprise software','enterprise-software','Line-of-business systems and integrations.',NULL,TRUE,'ACTIVE',CURRENT_TIMESTAMP),
('10000000-0000-0000-0000-000000000004','00000000-0000-0000-0000-000000000001','AI integrations','ai-integrations','Practical AI inside your existing workflows.',NULL,TRUE,'ACTIVE',CURRENT_TIMESTAMP),
('10000000-0000-0000-0000-000000000005','00000000-0000-0000-0000-000000000001','Cybersecurity services','cybersecurity','Reviews, hardening and monitoring.',NULL,TRUE,'ACTIVE',CURRENT_TIMESTAMP),
('10000000-0000-0000-0000-000000000006','00000000-0000-0000-0000-000000000001','Technical consulting','technical-consulting','Architecture and delivery guidance.',NULL,TRUE,'ACTIVE',CURRENT_TIMESTAMP),
('10000000-0000-0000-0000-000000000007','00000000-0000-0000-0000-000000000005','Hair and beauty appointment','appointment','Request an appointment.',NULL,TRUE,'ACTIVE',CURRENT_TIMESTAMP),
('10000000-0000-0000-0000-000000000008','00000000-0000-0000-0000-000000000006','Membership enquiry','membership','Ask about memberships and programmes.',NULL,TRUE,'ACTIVE',CURRENT_TIMESTAMP),
('10000000-0000-0000-0000-000000000009','00000000-0000-0000-0000-000000000007','Construction quotation','construction-quote','Request a quotation for a build or maintenance job.',NULL,TRUE,'ACTIVE',CURRENT_TIMESTAMP),
('10000000-0000-0000-0000-000000000010','00000000-0000-0000-0000-000000000008','Delivery quote','delivery-quote','Request a transport or delivery quote.',NULL,TRUE,'ACTIVE',CURRENT_TIMESTAMP),
('10000000-0000-0000-0000-000000000011','00000000-0000-0000-0000-000000000009','Cleaning and pest-control quote','cleaning-quote','Request a cleaning or pest-control quote.',NULL,TRUE,'ACTIVE',CURRENT_TIMESTAMP);
