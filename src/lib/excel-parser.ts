'use client'

import * as XLSX from 'xlsx'

export type ParsedRow = Record<string, string>

export function parseExcelFile(file: File): Promise<ParsedRow[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer)
        const workbook = XLSX.read(data, { type: 'array' })
        const sheetName = workbook.SheetNames[0]
        const worksheet = workbook.Sheets[sheetName]
        const json = XLSX.utils.sheet_to_json<Record<string, unknown>>(worksheet, { defval: '' })
        const rows: ParsedRow[] = json.map((row) => {
          const cleanRow: ParsedRow = {}
          for (const [key, value] of Object.entries(row)) cleanRow[key.trim()] = String(value ?? '').trim()
          return cleanRow
        })
        resolve(rows)
      } catch (err) {
        reject(new Error('Gagal membaca file Excel: ' + (err instanceof Error ? err.message : 'unknown')))
      }
    }
    reader.onerror = () => reject(new Error('Gagal membaca file'))
    reader.readAsArrayBuffer(file)
  })
}

export function downloadExcelTemplate(filename: string, headers: string[], sampleRow: string[]) {
  const ws = XLSX.utils.aoa_to_sheet([headers, sampleRow])
  ws['!cols'] = headers.map(() => ({ wch: 20 }))
  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Template')
  XLSX.writeFile(wb, filename)
}
