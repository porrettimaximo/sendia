-- Particionamiento temporal nativo en PostgreSQL para la tabla Measurement.
-- Se aplica sobre la base cuando se inicialicen las migraciones en PostgreSQL.

CREATE TABLE IF NOT EXISTS "Measurement_partitioned" (
  "id" UUID NOT NULL,
  "monitoringSessionId" UUID NOT NULL,
  "parameter" TEXT NOT NULL,
  "value" DECIMAL(10, 3) NOT NULL,
  "unit" TEXT NOT NULL,
  "measuredAt" TIMESTAMPTZ NOT NULL,
  PRIMARY KEY ("id", "measuredAt")
) PARTITION BY RANGE ("measuredAt");

CREATE INDEX IF NOT EXISTS "idx_measurement_part_session_time"
  ON "Measurement_partitioned" ("monitoringSessionId", "measuredAt");

-- Ejemplo de particiones mensuales iniciales:
CREATE TABLE IF NOT EXISTS "Measurement_2026_12"
  PARTITION OF "Measurement_partitioned"
  FOR VALUES FROM ('2026-12-01T00:00:00Z') TO ('2027-01-01T00:00:00Z');

CREATE TABLE IF NOT EXISTS "Measurement_2027_01"
  PARTITION OF "Measurement_partitioned"
  FOR VALUES FROM ('2027-01-01T00:00:00Z') TO ('2027-02-01T00:00:00Z');
