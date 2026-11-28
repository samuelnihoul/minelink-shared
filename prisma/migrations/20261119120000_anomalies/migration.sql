-- CreateTable
CREATE TABLE "Anomaly" (
    "id" TEXT NOT NULL,
    "entityType" TEXT NOT NULL,
    "entityId" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "fingerprint" TEXT NOT NULL,
    "detail" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'OPEN',
    "active" BOOLEAN NOT NULL DEFAULT true,
    "detectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resolvedAt" TIMESTAMP(3),
    "resolvedById" TEXT,
    "resolutionNote" TEXT,

    CONSTRAINT "Anomaly_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Anomaly_fingerprint_key" ON "Anomaly"("fingerprint");

-- CreateIndex
CREATE INDEX "Anomaly_status_active_detectedAt_idx" ON "Anomaly"("status", "active", "detectedAt");

-- CreateIndex
CREATE INDEX "Anomaly_entityType_entityId_idx" ON "Anomaly"("entityType", "entityId");
