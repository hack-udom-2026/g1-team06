CREATE TABLE IF NOT EXISTS homework (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL UNIQUE
);

INSERT OR IGNORE INTO homework (title) VALUES
  ('การบ้านวิชาประวัติศาสตร์'),
  ('การบ้านวิชาภูมิศาสตร์'),
  ('การบ้านวิชาศิลปะ');
