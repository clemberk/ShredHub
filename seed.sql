-- Tabelle für Benutzer
CREATE TABLE Users (
    ID SERIAL PRIMARY KEY,           -- Eindeutige Benutzer-ID
    Name VARCHAR(255) NOT NULL,      -- Name des Benutzers
    Avatar BYTEA                     -- Benutzeravatar als Blob
);

-- Tabelle für Spots
CREATE TABLE Spots (
    ID SERIAL PRIMARY KEY,                          -- Eindeutige Spot-ID
    Title VARCHAR(255) NOT NULL,                    -- Titel des Spots
    Description TEXT,                               -- Beschreibung des Spots
    RainProtected BOOLEAN,                          -- Regengeschützt Outdoor: Ja/Nein
    ParkOrStreet BOOLEAN,                           -- Park oder Street: Ja/Nein
    Rating FLOAT CHECK (Rating >= 0 AND Rating <= 5), -- Bewertung mit einer Validierung für den Bereich 0-5
    ImageLink TEXT,                                 -- Link zu Bildern (könnte auch ein Blob sein, wenn Bilder gespeichert werden sollen)
    Latitude DOUBLE PRECISION CHECK (Latitude >= -90 AND Latitude <= 90),  -- Breitengrad mit Validierung
    Longitude DOUBLE PRECISION CHECK (Longitude >= -180 AND Longitude <= 180), -- Längengrad mit Validierung
    Obstacles TEXT[],                               -- Array mit Hindernissen (Obstacles) als String-Array
    Comments INT[],                                 -- Array mit Kommentar-IDs (Verweis auf Kommentar-Tabelle)
    Adress VARCHAR(255)                             -- Adresse des Spots
);

-- Tabelle für Kommentare
CREATE TABLE Comments (
    ID SERIAL PRIMARY KEY,         -- Eindeutige Kommentar-ID
    Body TEXT NOT NULL,            -- Inhalt des Kommentars
    UserID INT REFERENCES Users(ID) -- Verweis auf den Benutzer, der den Kommentar erstellt hat
);

-- Beispiel-Daten einfügen
INSERT INTO Users (Name, Avatar) VALUES ('Max Mustermann', NULL);

INSERT INTO Spots (
    Title, Description, RainProtected, ParkOrStreet, Rating, ImageLink, Latitude, Longitude, Obstacles, Comments
) VALUES (
    'Skatepark XYZ', 
    'Ein großer Skatepark mit vielen verschiedenen Hindernissen.', 
    TRUE, 
    TRUE, 
    4.5, 
    'https://example.com/images/skatepark_xyz.jpg', 
    52.5200, 
    13.4050, 
    ARRAY['Halfpipe', 'Rails', 'Stairs'], 
    ARRAY[1]
);

INSERT INTO Comments (Body, UserID) VALUES ('Toller Park!', 1);

-- Enable row-level security
ALTER table storage.objects enable row level security;

CREATE POLICY objects_select_policy ON storage.objects FOR SELECT 
  USING (auth.role() = 'anon');

CREATE policy objects_insert_policy ON storage.objects FOR INSERT 
  WITH CHECK (auth.role() = 'anon');

CREATE policy objects_update_policy ON storage.objects FOR UPDATE 
  USING (auth.role() = 'anon');

CREATE policy objects_delete_policy ON storage.objects FOR DELETE 
  USING (auth.role() = 'anon');