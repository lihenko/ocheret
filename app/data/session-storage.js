import { prisma } from "./prisma";

/**
 * grammY тримає стан розмов (conversations plugin) в сесії. Next.js API routes
 * не мають пам'яті між викликами (serverless), тому зберігаємо сесію в MySQL.
 */
export function prismaSessionStorage(prefix) {
  const withPrefix = (key) => `${prefix}:${key}`;

  return {
    async read(key) {
      const row = await prisma.botSession.findUnique({ where: { key: withPrefix(key) } });
      if (!row) return undefined;
      return JSON.parse(row.value);
    },
    async write(key, value) {
      const serialized = JSON.stringify(value);
      await prisma.botSession.upsert({
        where: { key: withPrefix(key) },
        create: { key: withPrefix(key), value: serialized },
        update: { value: serialized },
      });
    },
    async delete(key) {
      await prisma.botSession.delete({ where: { key: withPrefix(key) } }).catch(() => {
        // ключа могло не бути — це не помилка
      });
    },
  };
}
