-- latest meter state
CREATE TABLE IF NOT EXISTS meter_live (
  meter_id TEXT PRIMARY KEY,
  kwh_consumed_ac NUMERIC NOT NULL,
  voltage NUMERIC NOT NULL,
  timestamp TIMESTAMPTZ NOT NULL
);

-- latest vehicle state
CREATE TABLE IF NOT EXISTS vehicle_live (
  vehicle_id TEXT PRIMARY KEY,
  soc NUMERIC NOT NULL,
  kwh_delivered_dc NUMERIC NOT NULL,
  battery_temp NUMERIC NOT NULL,
  timestamp TIMESTAMPTZ NOT NULL
);

CREATE TABLE IF NOT EXISTS meter_history (
  id BIGSERIAL PRIMARY KEY,
  meter_id TEXT NOT NULL,
  kwh_consumed_ac NUMERIC NOT NULL,
  voltage NUMERIC NOT NULL,
  timestamp TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_meter_history_time
  ON meter_history (meter_id, timestamp);

CREATE TABLE IF NOT EXISTS vehicle_history (
  id BIGSERIAL PRIMARY KEY,
  vehicle_id TEXT NOT NULL,
  soc NUMERIC NOT NULL,
  kwh_delivered_dc NUMERIC NOT NULL,
  battery_temp NUMERIC NOT NULL,
  timestamp TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_vehicle_history_time
  ON vehicle_history (vehicle_id, timestamp);