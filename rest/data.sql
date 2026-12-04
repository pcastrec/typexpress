INSERT INTO profile (firstname, lastname, birthdate) VALUES
('pierre', 'castrec', '1989-06-05'),
('bulle', 'utonium', '1989-06-05'),
('belle', 'utonium', '1989-06-05'),
('rebelle', 'utonium', '1989-06-05');

INSERT INTO account (email, password, "profileId") VALUES
('p.castrec@aol.com', ':ok_hand:', 1),
('bulle@aol.com', ':ok_hand:', 2),
('belle@aol.com', ':ok_hand:', 3),
('rebelle@aol.com', ':ok_hand:', 4);

INSERT INTO preference ("minAge", "maxAge", distance, "profileId") VALUES
(25, 40, 100, 1), (20, 40, 100, 2), (20, 40, 100, 3), (20, 40, 100, 4);