-- VALIS -- Datos Reales del Catalogo
-- Limpieza previa para garantizar estructura actualizada

DELETE FROM product_variants;
DELETE FROM products;
DELETE FROM categories;

-- CATEGORIAS
INSERT INTO categories (id, slug, name, subtitle, description) VALUES
(1, 'valijas', 'Valijas', 'Equipaje rigido para el viajero moderno.', 'Carry-on y equipaje rigido de alta resistencia con ruedas dobles 360 y cerradura TSA.'),
(2, 'mochilas', 'Mochilas', 'Funcionalidad tactica para cada trayecto.', 'Mochilas ejecutivas, de viaje y sport. Materiales premium, diseno funcional.'),
(3, 'bolsos', 'Bolsos', 'Diseno y elegancia sin concesiones.', 'Bolsos de viaje, totes y carteras premium disenados para cada estilo de vida.'),
(4, 'accesorios', 'Accesorios', 'Los complementos que hacen la diferencia.', 'Organizadores, neceseres y accesorios de viaje para maximizar tu comodidad.');

-- PRODUCTOS Valijas
INSERT INTO products (id, sku, name, subtitle, description, price, image_url, tag, active, category_id) VALUES
(1, '40637', 'Valija Tascani HARD', 'Carry-on rigida expandible', 'Equipaje rigido carry-on con cierre expandible y asa telescopica. Ofrece maxima movilidad gracias a sus ruedas dobles 360 y seguridad con cerradura TSA.', 97000.00, 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=800&q=80', 'CARRY-ON', TRUE, 1),
(2, 'VLS-WAN-001', 'Valija Wanderlust HARD', 'Carry-on rigida expandible', 'Equipaje rigido carry-on con cierre expandible y asa telescopica. Ofrece maxima movilidad gracias a sus ruedas dobles 360 y seguridad con cerradura TSA.', 97000.00, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80', 'CARRY-ON', TRUE, 1);

-- PRODUCTOS Bolsos
INSERT INTO products (id, sku, name, subtitle, description, price, dimensions, image_url, tag, active, category_id) VALUES
(3, '43390', 'Bolso de Viaje NOMAD', 'Bolso versatil con compartimento zapatero', 'Material de PU graneado con logo grabado. Compartimento zapatero independiente, amplio compartimento principal, correa desmontable.', 60500.00, NULL, 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80', 'BOLSO', TRUE, 3),
(4, '44117', 'Tote Max', 'Tote bag impermeable con porta notebook', 'Bolso de tela impermeable con porta notebook interno y elastico trasero ideal para sujetarlo al carro de tu valija. Con bolsillo trasero para trolley y cierres waterproof.', 62000.00, '42x32x12.5 cm', 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80', 'TOTE', TRUE, 3),
(5, '42008', 'Majorelle Baguette', 'Cartera baguette de diseno compacto', 'Diseno compacto con amplio compartimento. Destaca por su soga colgante decorativa y correas regulables y desmontables. Con logo estampado.', 28000.00, '26x18 cm', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80', 'CARTERA', TRUE, 3);

-- PRODUCTOS Mochilas
INSERT INTO products (id, sku, name, subtitle, description, price, dimensions, image_url, tag, active, category_id) VALUES
(6, '43389', 'Mochila Ejecutiva FOX', 'Mochila de viaje con puerto USB-C y cerradura TSA', 'Ideal para viajes, con capacidad expandible y cinta para sujetar al carry-on. Puerto USB-C integrado, porta notebook y cerradura TSA.', 80500.00, NULL, 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&q=80', 'EJECUTIVA', TRUE, 2),
(7, '43972', 'Active Limitless', 'Mochila de padel repelente al agua', 'Confeccionada en tela repelente al agua con cierres waterproof. Incluye compartimento especial para proteger tu raqueta.', 60500.00, '56x28x29 cm', 'https://images.unsplash.com/photo-1581974944026-5d6ed762f617?w=800&q=80', 'SPORT', TRUE, 2),
(8, '37520', 'Goodpak 17', 'Mochila escolar clasica reforzada', 'Diseno clasico con correas reforzadas y regulables, bolsillo lateral para botella y detalles de etiqueta tejida.', 16000.00, '43x33x15 cm', 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&q=80', 'ESCOLAR', TRUE, 2);

-- PRODUCTOS Accesorios
INSERT INTO products (id, sku, name, subtitle, description, price, material, dimensions, image_url, tag, active, category_id) VALUES
(9, 'VLS-NEC-001', 'Neceser Clasico', 'Organizador de viaje en poliester', 'Fabricado en 100% poliester con manija superior y varios compartimentos con cierre para una mejor organizacion.', 15000.00, '100% Poliester', '26x14x8.5 cm', 'https://images.unsplash.com/photo-1609709295948-17d77cb2a69b?w=800&q=80', 'NECESER', TRUE, 4),
(10, 'VLS-NEC-002', 'Neceser Premium Silicona', 'Organizador impermeable facil de limpiar', 'Modelo premium en 100% silicona, totalmente impermeable y facil de limpiar. Incluye practica correa de muneca.', 20000.00, '100% Silicona', '21x13x8 cm', 'https://images.unsplash.com/photo-1609709295948-17d77cb2a69b?w=800&q=80', 'PREMIUM', TRUE, 4),
(11, 'VLS-ORG-001', 'Wanderlust Pack Smart Travel', 'Set de organizadores x6 piezas', 'Practico set de 6 piezas de diferentes tamanos en negro/gris. Fabricados en 100% poliester con manijas superiores.', 20000.00, '100% Poliester', NULL, 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80', 'SET x6', TRUE, 4),
(12, 'VLS-ANT-001', 'Antifaz Premium', 'Antifaz ergonomico preformado para dormir', 'Diseno ergonomico preformado que evita la presion sobre los ojos. Incluye elastico de ajuste y packaging especial de viaje.', 6000.00, NULL, '24x9 cm', 'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=80', 'ACCESORIO', TRUE, 4);

-- VARIANTES
INSERT INTO product_variants (id, product_id, color_name, color_hex, stock) VALUES
(1, 1, 'Negro', '#1a1a1a', 10),
(2, 1, 'Gris', '#707070', 8),
(3, 2, 'Azul', '#3a5f7d', 6),
(4, 2, 'Verde', '#3d6b4f', 5),
(5, 3, 'Negro', '#1a1a1a', 12),
(6, 4, 'Negro', '#1a1a1a', 18),
(7, 5, 'Negro', '#1a1a1a', 20),
(8, 6, 'Negro', '#1a1a1a', 15),
(9, 6, 'Gris', '#707070', 10),
(10, 7, 'Negro', '#1a1a1a', 8),
(11, 8, 'Negra', '#1a1a1a', 20),
(12, 8, 'Gris', '#707070', 15),
(13, 9, 'Gris', '#707070', 25),
(14, 10, 'Negro', '#1a1a1a', 20),
(15, 11, 'Negro/Gris', '#4a4a4a', 30),
(16, 12, 'Negro', '#1a1a1a', 40);