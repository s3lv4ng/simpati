import { PrismaClient } from '@prisma/client'
const db = new PrismaClient()
async function main() {
  const users = await db.user.count()
  const tasks = await db.task.count()
  const bidangs = await db.bidang.count()
  const settings = await db.appSetting.count()
  const admins = await db.user.findMany({ where: { role: 'ADMINISTRATOR' }, select: { nip: true, name: true, isActive: true } })
  console.log(JSON.stringify({ users, tasks, bidangs, settings, admins }))
}
main().finally(() => db.$disconnect())
