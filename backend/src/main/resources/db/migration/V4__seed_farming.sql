-- SO FARMING venture, enquiry pathways and a placeholder catalogue.
-- Products are PLANNED with quote-based pricing: no prices, stock, origin or quality claims are asserted.
-- Replace with the real catalogue once suppliers and compliance are confirmed.

INSERT INTO ventures (id, slug, name, tagline, description, status, display_order, created_at) VALUES
('00000000-0000-0000-0000-000000000010','so-farming','SO Farming','Growing responsibly. Supplying reliably. Connecting farms to people.','South African agriculture and fresh-food supply using SO-operated farms and verified partner farms. Launch categories: eggs, milk, meat and fresh produce.','PLANNED',10,CURRENT_TIMESTAMP);

INSERT INTO services (id, venture_id, name, slug, description, price_display, quote_required, status, created_at) VALUES
('10000000-0000-0000-0000-000000000012','00000000-0000-0000-0000-000000000010','Wholesale supply enquiry','wholesale-enquiry','Bulk supply for retail and hospitality.',NULL,TRUE,'ACTIVE',CURRENT_TIMESTAMP),
('10000000-0000-0000-0000-000000000013','00000000-0000-0000-0000-000000000010','Farm partner enquiry','partner-enquiry','Become a verified partner farm.',NULL,TRUE,'ACTIVE',CURRENT_TIMESTAMP);

INSERT INTO farm_products (id, venture_id, slug, category, name, description, unit, pack_size, price_mode, status) VALUES
('20000000-0000-0000-0000-000000000001','00000000-0000-0000-0000-000000000010','eggs','eggs','Eggs','Range to be confirmed.',NULL,NULL,'QUOTE','PLANNED'),
('20000000-0000-0000-0000-000000000002','00000000-0000-0000-0000-000000000010','milk','dairy','Milk and dairy','Range to be confirmed.',NULL,NULL,'QUOTE','PLANNED'),
('20000000-0000-0000-0000-000000000003','00000000-0000-0000-0000-000000000010','meat','meat','Meat','Range to be confirmed.',NULL,NULL,'QUOTE','PLANNED'),
('20000000-0000-0000-0000-000000000004','00000000-0000-0000-0000-000000000010','fresh-produce','fresh','Fresh produce','Range to be confirmed.',NULL,NULL,'QUOTE','PLANNED');
