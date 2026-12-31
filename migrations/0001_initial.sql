CREATE TABLE IF NOT EXISTS bookings (
  id TEXT PRIMARY KEY,
  event_date TEXT NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  event_type TEXT NOT NULL,
  location TEXT NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT,
  notes TEXT,
  status TEXT NOT NULL CHECK(status IN ('pending','confirmed','rejected')),
  created_at TEXT NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS one_active_booking_per_date
ON bookings(event_date) WHERE status IN ('pending','confirmed');
CREATE INDEX IF NOT EXISTS bookings_status_date ON bookings(status,event_date);
CREATE TABLE IF NOT EXISTS blocked_dates (
  event_date TEXT PRIMARY KEY,
  reason TEXT,
  created_at TEXT NOT NULL
);


-- Enforce that a manually blocked date and an active booking cannot coexist,
-- even if two requests arrive at nearly the same time.
CREATE TRIGGER IF NOT EXISTS prevent_booking_on_blocked_date
BEFORE INSERT ON bookings
WHEN EXISTS (SELECT 1 FROM blocked_dates WHERE event_date = NEW.event_date)
BEGIN
  SELECT RAISE(ABORT, 'DATE_BLOCKED');
END;

CREATE TRIGGER IF NOT EXISTS prevent_blocking_active_booking
BEFORE INSERT ON blocked_dates
WHEN EXISTS (
  SELECT 1 FROM bookings
  WHERE event_date = NEW.event_date AND status IN ('pending','confirmed')
)
BEGIN
  SELECT RAISE(ABORT, 'DATE_HAS_ACTIVE_BOOKING');
END;
