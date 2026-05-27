-- CreateTable
CREATE TABLE "doacoes" (
    "id" SERIAL NOT NULL,
    "campanha_id" INTEGER NOT NULL,
    "payment_id" TEXT NOT NULL,
    "valor" DECIMAL(12,2) NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'pendente',
    "pago_em" TIMESTAMP(3),
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "doacoes_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "doacoes_payment_id_key" ON "doacoes"("payment_id");

-- AddForeignKey
ALTER TABLE "doacoes" ADD CONSTRAINT "doacoes_campanha_id_fkey" FOREIGN KEY ("campanha_id") REFERENCES "campanhas"("id") ON DELETE CASCADE ON UPDATE CASCADE;
