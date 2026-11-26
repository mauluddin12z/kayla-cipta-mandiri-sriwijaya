'use server'

import { readRegistrationValues, validateRegistration, type FieldErrors } from './registration'

/**
 * Server Action: submitRegistration
 *
 * Mengirim data formulir pendaftaran ke Google Apps Script Web App,
 * yang kemudian menyimpannya ke Google Sheets.
 *
 * Setup:
 *  1. Buat Google Apps Script baru di https://script.google.com
 *  2. Paste kode Apps Script dari APPS_SCRIPT_CODE.md
 *  3. Deploy sebagai Web App (Execute as: Me, Access: Anyone)
 *  4. Salin URL deployment ke .env.local sebagai GOOGLE_SCRIPT_URL
 */

export type FormState =
  | { status: 'idle' }
  | { status: 'invalid'; errors: FieldErrors }
  | { status: 'success' | 'error'; message: string }

export async function submitRegistration(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = readRegistrationValues(formData)
  const errors = validateRegistration(values)
  if (Object.keys(errors).length) return { status: 'invalid', errors }

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL

  if (!scriptUrl) {
    console.error('GOOGLE_SCRIPT_URL is not set in environment variables.')
    return {
      status: 'error',
      message:
        'Pendaftaran melalui formulir sedang tidak tersedia. Silakan hubungi kami melalui WhatsApp.',
    }
  }

  const payload = {
    ...Object.fromEntries(Object.entries(values).map(([name, value]) => [name, value.trim()])),
    email: values.email.trim() || '-',
    pesan: values.pesan.trim() || '-',
    timestamp: new Date().toLocaleString('id-ID', {
      timeZone: 'Asia/Jakarta',
    }),
  }

  try {
    const res = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`)
    }

    // Google Apps Script selalu mengembalikan HTTP 200 bahkan saat error di script.
    // Cek JSON status secara eksplisit:
    const result: unknown = await res.json()
    if (typeof result !== 'object' || result === null || !('status' in result) || result.status !== 'ok') {
      throw new Error('Registration was not confirmed')
    }

    return {
      status: 'success',
      message:
        'Pendaftaran berhasil dikirim! Kami akan menghubungi Anda dalam 1×24 jam.',
    }
  } catch {
    console.error('Registration endpoint did not confirm the submission.')
    return {
      status: 'error',
      message:
        'Pendaftaran belum terkonfirmasi. Silakan coba lagi atau hubungi kami melalui WhatsApp.',
    }
  }
}

