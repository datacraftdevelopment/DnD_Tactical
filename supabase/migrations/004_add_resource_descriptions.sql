-- Add description field to resources table
ALTER TABLE resources
ADD COLUMN description TEXT;

COMMENT ON COLUMN resources.description IS 'Full rules description of the resource ability';
