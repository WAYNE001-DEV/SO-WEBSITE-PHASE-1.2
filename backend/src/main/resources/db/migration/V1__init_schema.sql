-- SO platform schema (works on PostgreSQL and H2 in PostgreSQL mode)

CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(40) NOT NULL DEFAULT 'CUSTOMER',
    status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE',
    email_verified_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP NOT NULL
);

CREATE TABLE user_profiles (
    user_id UUID PRIMARY KEY REFERENCES users(id),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone VARCHAR(40),
    locale VARCHAR(20),
    timezone VARCHAR(60),
    marketing_consent_at TIMESTAMP
);

CREATE TABLE ventures (
    id UUID PRIMARY KEY,
    slug VARCHAR(60) NOT NULL UNIQUE,
    name VARCHAR(120) NOT NULL,
    tagline VARCHAR(255),
    description TEXT,
    status VARCHAR(30) NOT NULL,
    display_order INT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE services (
    id UUID PRIMARY KEY,
    venture_id UUID NOT NULL REFERENCES ventures(id),
    name VARCHAR(160) NOT NULL,
    slug VARCHAR(80) NOT NULL,
    description TEXT,
    price_display VARCHAR(120),
    quote_required BOOLEAN NOT NULL DEFAULT TRUE,
    status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE',
    metadata TEXT,
    created_at TIMESTAMP NOT NULL,
    CONSTRAINT uq_service_slug UNIQUE (venture_id, slug)
);

CREATE TABLE enquiries (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    venture_id UUID NOT NULL REFERENCES ventures(id),
    service_id UUID REFERENCES services(id),
    contact_name VARCHAR(160) NOT NULL,
    contact_email VARCHAR(255) NOT NULL,
    contact_phone VARCHAR(40),
    message TEXT NOT NULL,
    status VARCHAR(30) NOT NULL,
    assigned_to UUID REFERENCES users(id),
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE budgets (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id),
    name VARCHAR(160) NOT NULL,
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    currency VARCHAR(3) NOT NULL DEFAULT 'ZAR'
);

CREATE TABLE budget_categories (
    id UUID PRIMARY KEY,
    budget_id UUID NOT NULL REFERENCES budgets(id),
    name VARCHAR(120) NOT NULL,
    planned_amount DECIMAL(14,2) NOT NULL
);

CREATE TABLE transactions (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id),
    budget_id UUID NOT NULL REFERENCES budgets(id),
    category_id UUID REFERENCES budget_categories(id),
    amount DECIMAL(14,2) NOT NULL,
    type VARCHAR(10) NOT NULL,
    description VARCHAR(255),
    occurred_at DATE NOT NULL
);

CREATE TABLE savings_goals (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id),
    name VARCHAR(160) NOT NULL,
    target_amount DECIMAL(14,2) NOT NULL,
    current_amount DECIMAL(14,2) NOT NULL DEFAULT 0,
    target_date DATE,
    status VARCHAR(30) NOT NULL DEFAULT 'ACTIVE'
);

CREATE TABLE support_tickets (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id),
    subject VARCHAR(200) NOT NULL,
    body TEXT,
    status VARCHAR(30) NOT NULL,
    priority VARCHAR(20) NOT NULL,
    assigned_to UUID REFERENCES users(id),
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE audit_events (
    id UUID PRIMARY KEY,
    actor_id UUID,
    action VARCHAR(120) NOT NULL,
    entity_type VARCHAR(80),
    entity_id VARCHAR(80),
    occurred_at TIMESTAMP NOT NULL,
    metadata TEXT
);

CREATE INDEX idx_enquiries_venture ON enquiries(venture_id);
CREATE INDEX idx_transactions_user ON transactions(user_id, occurred_at);
CREATE INDEX idx_budgets_user ON budgets(user_id);
