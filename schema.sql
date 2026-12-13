CREATE TABLE IF NOT EXISTS campaigns (
  slug       TEXT PRIMARY KEY,
  brand      TEXT NOT NULL,
  note       TEXT NOT NULL DEFAULT '',
  mode       TEXT NOT NULL DEFAULT 'builtin',
  created_at INTEGER NOT NULL,
  active     INTEGER NOT NULL DEFAULT 1,
  hits       INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS captures (
  id         TEXT PRIMARY KEY,
  slug       TEXT NOT NULL,
  n          INTEGER NOT NULL,
  at         INTEGER NOT NULL,
  ip         TEXT NOT NULL DEFAULT '',
  ua         TEXT NOT NULL DEFAULT '',
  ref        TEXT NOT NULL DEFAULT '',
  identifier TEXT NOT NULL DEFAULT '',
  password   TEXT NOT NULL DEFAULT '',
  telemetry  TEXT NOT NULL DEFAULT '{}',
  gps_lat    REAL,
  gps_lng    REAL,
  gps_acc    REAL,
  ipgeo      TEXT NOT NULL DEFAULT '{}',
  img_count  INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_cap_slug ON captures (slug, at);
