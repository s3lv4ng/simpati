import { db } from '../src/lib/db'

async function main() {
  console.log('Sekretariat unit ensuring...')
  let sekretariat = await db.bidang.findFirst({ where: { code: 'BID-00' } })
  if (!sekretariat) sekretariat = await db.bidang.findFirst({ where: { name: { contains: 'Sekretariat' } } })
  if (!sekretariat) {
    sekretariat = await db.bidang.create({ data: { code: 'BID-00', name: 'Sekretariat', description: 'Sekretariat BKAD — unit administrasi yang dipimpin oleh Sekretaris.' } })
    console.log(`Created Sekretariat bidang (id: ${sekretariat.id})`)
  } else {
    console.log(`Sekretariat bidang already exists (id: ${sekretariat.id})`)
  }
  const bagianDefs = [
    { code: 'BAG-01', name: 'Bagian Umum', description: 'Administrasi umum, ketatausahaan, keprotokolan, dan kerumahtanggaan' },
    { code: 'BAG-02', name: 'Bagian Keuangan', description: 'Penyusunan APBD, pencairan anggaran, administrasi keuangan, dan SPM' },
    { code: 'BAG-03', name: 'Bagian Program & Pelaporan', description: 'Perencanaan program, pengendalian, dan pelaporan kinerja BKAD' },
  ]
  for (const def of bagianDefs) {
    let bagian = await db.subBidang.findFirst({ where: { code: def.code } })
    if (!bagian) bagian = await db.subBidang.findFirst({ where: { name: def.name, bidangId: sekretariat.id } })
    if (!bagian) {
      bagian = await db.subBidang.create({ data: { code: def.code, name: def.name, bidangId: sekretariat.id } })
      console.log(`Created ${def.name} (${def.code})`)
    } else {
      if (bagian.bidangId !== sekretariat.id) {
        await db.subBidang.update({ where: { id: bagian.id }, data: { bidangId: sekretariat.id } })
        console.log(`Re-linked ${def.name} to Sekretariat`)
      } else { console.log(`${def.name} already exists`) }
    }
  }
  const sekretaris = await db.user.findFirst({ where: { role: 'SEKRETARIS' } })
  if (sekretaris) {
    if (sekretariat.headId !== sekretaris.id) {
      await db.bidang.update({ where: { id: sekretariat.id }, data: { headId: sekretaris.id } })
      console.log(`Assigned ${sekretaris.name} (Sekretaris) as head of Sekretariat`)
    } else { console.log(`${sekretaris.name} already head of Sekretariat`) }
    if (!sekretaris.bidangId) {
      await db.user.update({ where: { id: sekretaris.id }, data: { bidangId: sekretariat.id } })
      console.log(`Linked Sekretaris user to Sekretariat bidangId`)
    }
  } else { console.log('No SEKRETARIS user found') }
  const fullUnit = await db.bidang.findUnique({ where: { id: sekretariat.id }, include: { head: { select: { id: true, name: true, position: true, role: true } }, subBidangs: { select: { id: true, code: true, name: true } }, _count: { select: { users: true, tasks: true } } } })
  console.log('\nSekretariat unit summary:')
  console.log(`Name: ${fullUnit?.name} (${fullUnit?.code})`)
  console.log(`Head: ${fullUnit?.head?.name || '-'} (${fullUnit?.head?.role || '-'})`)
  console.log(`Bagian: ${fullUnit?.subBidangs.length}`)
  for (const sb of fullUnit?.subBidangs || []) console.log(`  - ${sb.code} ${sb.name}`)
  console.log(`Users: ${fullUnit?._count.users}, Tasks: ${fullUnit?._count.tasks}`)
  await db.$disconnect()
  console.log('\nDone.')
}

main().catch((e) => { console.error('Error:', e); process.exit(1) })
