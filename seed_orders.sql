-- Update projects to have a realistic 'display_order' sequence.
-- IDs are taken from your provided data.
-- We assign higher numbers to what look like more recent/complex projects so they appear first.

-- 1. Wipers Now (id: 32) -> Order 100
UPDATE projects SET display_order = 100 WHERE id = 32;

-- 2. Trust (id: 33) -> Order 95
UPDATE projects SET display_order = 95 WHERE id = 33;

-- 3. Selma Mediterranean (id: 31) -> Order 90
UPDATE projects SET display_order = 90 WHERE id = 31;

-- 4. RedByte Labs (id: 30) -> Order 85
UPDATE projects SET display_order = 85 WHERE id = 30;

-- 5. Kokita Brushes (id: 29) -> Order 80
UPDATE projects SET display_order = 80 WHERE id = 29;

-- 6. Saden (id: 28) -> Order 75
UPDATE projects SET display_order = 75 WHERE id = 28;

-- 7. Qutchly (id: 27) -> Order 70
UPDATE projects SET display_order = 70 WHERE id = 27;

-- 8. Seeny (id: 26) -> Order 65
UPDATE projects SET display_order = 65 WHERE id = 26;

-- 9. Voyapex (id: 25) -> Order 60
UPDATE projects SET display_order = 60 WHERE id = 25;

-- 10. Maqar (id: 24) -> Order 55
UPDATE projects SET display_order = 55 WHERE id = 24;

-- 11. Off-Plan (id: 23) -> Order 50
UPDATE projects SET display_order = 50 WHERE id = 23;

-- 12. GoWork (id: 22) -> Order 45
UPDATE projects SET display_order = 45 WHERE id = 22;

-- 13. Godzilla Fitness (id: 21) -> Order 40
UPDATE projects SET display_order = 40 WHERE id = 21;

-- 14. Genius LMS (id: 19) -> Order 35
UPDATE projects SET display_order = 35 WHERE id = 19;

-- 15. Archelora E-commerce (id: 10) -> Order 30
UPDATE projects SET display_order = 30 WHERE id = 10;

-- 16. Arcelora Branding (id: 9) -> Order 25
UPDATE projects SET display_order = 25 WHERE id = 9;

-- 17. Prime AI Tools (id: 8) -> Order 20
UPDATE projects SET display_order = 20 WHERE id = 8;

-- 18. Fitness Website (id: 6) -> Order 15
UPDATE projects SET display_order = 15 WHERE id = 6;

-- 19. EESC (id: 5) -> Order 10
UPDATE projects SET display_order = 10 WHERE id = 5;

-- 20. Amadoo (id: 4) -> Order 5
UPDATE projects SET display_order = 5 WHERE id = 4;

-- 21. Others (catch all)
UPDATE projects SET display_order = 1 WHERE display_order = 0 OR display_order IS NULL;
