import { db } from '../src/lib/db'

async function main() {
  const result = await db.task.updateMany({ where: { isArchived: true }, data: { isArchived: false } })
  console.log(`Un-archived ${result.count} tasks`)
  await db.appSetting.deleteMany({ where: { key: { in: ['last_year_rollover', 'year_rollover_at', 'year_rollover_total'] } } })
  console.log('Reset rollover settings')
  const nonArchived = await db.task.count({ where: { isArchived: false } })
  console.log(`Non-archived tasks now: ${nonArchived}`)
  await db.$disconnect()
  console.log('Done.')
}

main().catch((e) => { console.error('Error:', e); process.exit(1) })
