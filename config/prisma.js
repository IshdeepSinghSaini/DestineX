let prisma = null;

function getPrisma() {
  if (!process.env.DATABASE_URL) {
    return null;
  }

  if (!prisma) {
    const { PrismaClient } = require('@prisma/client');
    prisma = new PrismaClient();
  }

  return prisma;
}

async function createPaymentLog(data) {
  try {
    const client = getPrisma();

    if (!client) {
      return;
    }

    await client.paymentLog.create({ data });
  } catch (error) {
    console.warn('PostgreSQL payment log skipped:', error.message);
  }
}

async function listPaymentLogs() {
  try {
    const client = getPrisma();

    if (!client) {
      return [];
    }

    return client.paymentLog.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50
    });
  } catch (error) {
    console.warn('PostgreSQL payment logs unavailable:', error.message);
    return [];
  }
}

async function deletePaymentLog(id) {
  try {
    const client = getPrisma();

    if (!client) {
      return;
    }

    await client.paymentLog.delete({
      where: { id: Number(id) }
    });
  } catch (error) {
    console.warn('PostgreSQL payment log delete skipped:', error.message);
  }
}

async function disconnectPrisma() {
  if (prisma) {
    await prisma.$disconnect();
  }
}

module.exports = {
  createPaymentLog,
  listPaymentLogs,
  deletePaymentLog,
  disconnectPrisma
};
