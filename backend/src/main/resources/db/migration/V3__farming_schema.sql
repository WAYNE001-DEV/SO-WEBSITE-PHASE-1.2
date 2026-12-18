-- SO FARMING data model (blueprint V1.1, section 18.9).
-- Extensions beyond the blueprint column lists: farm_products.slug, farm_partners.application_details,
-- farm_retail_accounts.user_id, and created_at/updated_at on core tables.
-- Cross-module ids with no table yet (order_id, route_id, driver_id, location_id) are plain UUIDs without FKs.

CREATE TABLE farm_partners (
    id UUID PRIMARY KEY,
    user_id UUID NOT NULL REFERENCES users(id),
    business_name VARCHAR(200) NOT NULL,
    partner_type VARCHAR(40) NOT NULL,
    application_status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
    contract_status VARCHAR(30) NOT NULL DEFAULT 'NONE',
    application_details TEXT,
    approved_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_farm_partner_user UNIQUE (user_id)
);

CREATE TABLE farms (
    id UUID PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    farm_type VARCHAR(30) NOT NULL,            -- SO_OPERATED or PARTNER
    region VARCHAR(120),
    address_private TEXT,                      -- never exposed publicly
    verification_status VARCHAR(30) NOT NULL DEFAULT 'UNVERIFIED',
    owner_user_id UUID REFERENCES users(id),
    partner_id UUID REFERENCES farm_partners(id),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE farm_products (
    id UUID PRIMARY KEY,
    venture_id UUID NOT NULL REFERENCES ventures(id),
    slug VARCHAR(100) NOT NULL UNIQUE,
    category VARCHAR(30) NOT NULL,             -- eggs, dairy, meat, fresh
    name VARCHAR(200) NOT NULL,
    description TEXT,
    unit VARCHAR(30),
    pack_size VARCHAR(60),
    price_mode VARCHAR(20) NOT NULL DEFAULT 'QUOTE',   -- FIXED, VARIABLE, QUOTE
    status VARCHAR(30) NOT NULL DEFAULT 'PLANNED',     -- PLANNED, PILOT, LIVE, UNAVAILABLE, INACTIVE
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE farm_product_sources (
    id UUID PRIMARY KEY,
    product_id UUID NOT NULL REFERENCES farm_products(id),
    farm_id UUID NOT NULL REFERENCES farms(id),
    source_type VARCHAR(30) NOT NULL,          -- SO_FARM or PARTNER_FARM
    supplier_reference VARCHAR(120),
    active_from DATE,
    active_to DATE
);

CREATE TABLE farm_batches (
    id UUID PRIMARY KEY,
    product_id UUID NOT NULL REFERENCES farm_products(id),
    farm_id UUID REFERENCES farms(id),
    batch_code VARCHAR(60) NOT NULL UNIQUE,
    quantity DECIMAL(14,3),
    unit VARCHAR(30),
    production_date DATE,
    packed_at TIMESTAMP,
    expiry_or_best_before DATE,
    status VARCHAR(30) NOT NULL DEFAULT 'RECEIVED',   -- RECEIVED, RELEASED, HELD, DISPATCHED, DISPOSED
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE farm_production_records (
    id UUID PRIMARY KEY,
    farm_id UUID NOT NULL REFERENCES farms(id),
    product_id UUID REFERENCES farm_products(id),
    activity_type VARCHAR(60) NOT NULL,
    quantity DECIMAL(14,3),
    unit VARCHAR(30),
    recorded_at TIMESTAMP NOT NULL,
    notes TEXT
);

CREATE TABLE farm_purchase_orders (
    id UUID PRIMARY KEY,
    partner_id UUID NOT NULL REFERENCES farm_partners(id),
    status VARCHAR(30) NOT NULL DEFAULT 'DRAFT',
    expected_date DATE,
    total DECIMAL(14,2),
    currency VARCHAR(3) NOT NULL DEFAULT 'ZAR',
    payment_status VARCHAR(30) NOT NULL DEFAULT 'UNPAID',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE farm_purchase_order_items (
    id UUID PRIMARY KEY,
    purchase_order_id UUID NOT NULL REFERENCES farm_purchase_orders(id),
    product_id UUID NOT NULL REFERENCES farm_products(id),
    quantity DECIMAL(14,3) NOT NULL,
    unit VARCHAR(30),
    agreed_unit_price DECIMAL(14,2)
);

CREATE TABLE farm_quality_checks (
    id UUID PRIMARY KEY,
    batch_id UUID NOT NULL REFERENCES farm_batches(id),
    check_type VARCHAR(60) NOT NULL,
    result VARCHAR(30) NOT NULL,
    measured_value DECIMAL(14,3),
    unit VARCHAR(30),
    checked_by UUID REFERENCES users(id),
    checked_at TIMESTAMP NOT NULL,
    disposition VARCHAR(30)
);

CREATE TABLE farm_temperature_logs (
    id UUID PRIMARY KEY,
    batch_id UUID NOT NULL REFERENCES farm_batches(id),
    location_type VARCHAR(40) NOT NULL,        -- collection, storage, dispatch, delivery
    temperature DECIMAL(6,2) NOT NULL,
    unit VARCHAR(2) NOT NULL DEFAULT 'C',
    recorded_at TIMESTAMP NOT NULL,
    recorded_by UUID REFERENCES users(id),
    exception_status VARCHAR(30)
);

CREATE TABLE farm_inventory (
    id UUID PRIMARY KEY,
    product_id UUID NOT NULL REFERENCES farm_products(id),
    batch_id UUID REFERENCES farm_batches(id),
    location_id UUID,
    quantity_on_hand DECIMAL(14,3) NOT NULL DEFAULT 0,
    quantity_reserved DECIMAL(14,3) NOT NULL DEFAULT 0,
    unit VARCHAR(30)
);

CREATE TABLE farm_retail_accounts (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    business_name VARCHAR(200) NOT NULL,
    verification_status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
    payment_terms VARCHAR(120),
    delivery_profile TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE farm_deliveries (
    id UUID PRIMARY KEY,
    order_id UUID,
    route_id UUID,
    driver_id UUID,
    status VARCHAR(30) NOT NULL DEFAULT 'PLANNED',
    dispatched_at TIMESTAMP,
    delivered_at TIMESTAMP,
    proof_of_delivery_uri VARCHAR(500)
);

CREATE INDEX idx_farm_products_category ON farm_products(category);
CREATE INDEX idx_farm_batches_product ON farm_batches(product_id);
CREATE INDEX idx_farm_quality_batch ON farm_quality_checks(batch_id);
CREATE INDEX idx_farm_temp_batch ON farm_temperature_logs(batch_id, recorded_at);
CREATE INDEX idx_farm_inventory_product ON farm_inventory(product_id);
