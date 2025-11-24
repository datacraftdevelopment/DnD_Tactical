-- Add locked flags to prevent reimports from overwriting manual changes
-- When locked = true, the import script will skip updating that record

-- Add locked flag to characters table
ALTER TABLE characters ADD COLUMN locked BOOLEAN DEFAULT FALSE;

-- Add locked flag to ability_scores table
ALTER TABLE ability_scores ADD COLUMN locked BOOLEAN DEFAULT FALSE;

-- Add locked flag to skills table
ALTER TABLE skills ADD COLUMN locked BOOLEAN DEFAULT FALSE;

-- Add locked flag to saving_throws table
ALTER TABLE saving_throws ADD COLUMN locked BOOLEAN DEFAULT FALSE;

-- Add locked flag to resources table
ALTER TABLE resources ADD COLUMN locked BOOLEAN DEFAULT FALSE;

-- Add locked flag to attacks table
ALTER TABLE attacks ADD COLUMN locked BOOLEAN DEFAULT FALSE;

-- Add locked flag to spells table
ALTER TABLE spells ADD COLUMN locked BOOLEAN DEFAULT FALSE;

-- Add comments explaining the locked flag
COMMENT ON COLUMN characters.locked IS 'When true, prevents reimport from overwriting this record';
COMMENT ON COLUMN ability_scores.locked IS 'When true, prevents reimport from overwriting this record';
COMMENT ON COLUMN skills.locked IS 'When true, prevents reimport from overwriting this record';
COMMENT ON COLUMN saving_throws.locked IS 'When true, prevents reimport from overwriting this record';
COMMENT ON COLUMN resources.locked IS 'When true, prevents reimport from overwriting this record';
COMMENT ON COLUMN attacks.locked IS 'When true, prevents reimport from overwriting this record';
COMMENT ON COLUMN spells.locked IS 'When true, prevents reimport from overwriting this record';
