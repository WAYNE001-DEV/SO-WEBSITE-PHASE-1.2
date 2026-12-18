# Status against the blueprint (V1.1, including SO FARMING)

Built in this starter (Phase 1 + parts of 2 and 3):
- Public site: home, ecosystem, ventures, 9 venture pages, solutions, applications, about, contact, support/FAQ, legal templates
- Enquiry form wired to `POST /api/v1/enquiries`
- Accounts: register, login, `GET /me`, my enquiries
- SO Easy manual budgeting: budgets, categories, income/expenses, savings goals, summary (all scoped to the signed-in user)
- Admin API: list and update enquiry status (role ADMIN or VENTURE_MANAGER)

Not built yet (do these next, per the blueprint):
- Email verification, refresh tokens, forgot/reset password, MFA for privileged users
- Orders, payments, support tickets, notifications, audit-event writes, CMS/content endpoints
- Roles/user_roles tables with venture scoping (the starter uses a single `users.role` column)
- Redis rate limiting, private object storage for uploads, CSP header, pagination
- Admin dashboard UI, pre-rendering for SEO
- Real legal copy (POPIA privacy notice, terms), confirmed prices and company details

There is no seeded admin user. To create one in dev, register an account, then set its role
(H2 console is disabled by default; use PostgreSQL: `UPDATE users SET role='ADMIN' WHERE email='you@example.com';`).

## SO FARMING (blueprint V1.1, section 18)

Built (Stage A, plus the application/enquiry parts of Stages B and C):
- Landing page and sub-pages under `/ventures/so-farming` (products, eggs/dairy/meat/fresh, how-we-work, partner-network, retail, so-fresh, quality, contact) with a deep-green accent used only inside the farming module
- Database: all 13 farming tables (`V3__farming_schema.sql`) and a placeholder catalogue (`V4__seed_farming.sql`: 4 PLANNED, quote-priced entries with no origin, price or quality claims)
- API: `GET /farming/products`, `/products/{slug}`, `/categories`, `/delivery-areas` (empty until areas are confirmed), `GET /farming/batches/{code}/public-traceability` (public-safe fields only; held or unknown batches return 404), `POST /farming/partner-applications`, `GET /farming/partners/me`, `POST /farming/retail/applications`, `POST /farming/wholesale-enquiries`
- Partner portal at `/account/farming/partner` (apply and see status; sees only own record)

Not built (per the blueprint's rollout stages):
- Orders, basket, payments, deliveries (Stage D), consumer checkout
- Operations endpoints: batches, quality checks, temperature logs, batch holds (restricted roles)
- Produce offers, purchase orders, inventory, retailer portal catalogue/price lists
- Farming roles (farm partner, retail buyer, quality officer, driver, farming admin) with venture scoping. Partner endpoints currently rely on login plus own-record queries
- Photography: the hero uses a dark gradient placeholder. Add real, verified farm photos (never stock images implying SO ownership)
- Admin review UI for partner and retail applications
- Delivery areas, prices and product range, which are open decisions

Notes on the blueprint: section 3 lists `/crops`, `/poultry`, `/livestock` and `/agritech`, while section 18.3 specifies `/eggs`, `/dairy`, `/meat`, `/fresh`. This starter follows 18.3. Database migrations live in the backend's `db/migration` folder (Flyway reads from the classpath) rather than `database/migrations/farming/`.
