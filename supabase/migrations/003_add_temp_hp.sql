-- Add temporary hit points to characters table
ALTER TABLE characters
ADD COLUMN hp_temp INTEGER DEFAULT 0 NOT NULL;

-- Add comment for clarity
COMMENT ON COLUMN characters.hp_temp IS 'Temporary hit points that absorb damage before regular HP';
