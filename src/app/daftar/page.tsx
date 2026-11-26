"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitRegistration, type FormState } from "@/lib/actions";
import { SITE } from "@/lib/constants";
import Link from "next/link";
import { CheckmarkIcon } from "@/components/icons";
import Image from "next/image";

// ---------------------------------------------------------------------------
// Submit button – reads pending state from parent <form>
// ---------------------------------------------------------------------------
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full btn inline-flex items-center justify-center bg-brand-blue hover:bg-brand-blue-hover disabled:opacity-60 disabled:cursor-not-allowed text-white font-extrabold text-base px-8 py-4 rounded-full shadow-md transition-all"
    >
      {pending ? "Mengirim..." : "Kirim Pendaftaran"}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Reusable field wrapper
// ---------------------------------------------------------------------------
function Field({
  name,
  label,
  hint,
  required,
  children,
}: Readonly<{
  name: string;
  label: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-bold text-brand-navy">
        {label}
        {required && <span aria-hidden="true" className="text-red-700 ml-0.5">*</span>}
      </label>
      {hint && <p id={`${name}-hint`} className="text-sm text-brand-muted">{hint}</p>}
      {children}
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-brand-muted/60 bg-white px-4 py-3 text-base font-medium text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent transition";

// ---------------------------------------------------------------------------
// Main form component
// ---------------------------------------------------------------------------
const initialState: FormState = { status: "idle", message: "" };

export default function DaftarPage() {
  const [state, formAction] = useActionState(submitRegistration, initialState);

  return (
    <div className="min-h-screen bg-brand-subtle">
      {/* Top bar */}
      <header className="bg-brand-blue-hover px-4 py-4 sm:px-6">
        <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-white font-extrabold text-lg no-underline hover:text-brand-yellow transition-colors"
          >
            <div
              className="w-10 h-10 shrink-0 bg-brand-yellow aspect-square p-2 rounded-lg flex items-center justify-center"
            >
              <Image src="/logo.svg" alt="" width={100} height={100} />
            </div>
            <span className="text-sm sm:text-base">{SITE.name}</span>
          </Link>
          <a
            href={SITE.phoneHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-white underline underline-offset-4 hover:text-brand-yellow transition-colors"
          >
            Butuh bantuan? WhatsApp kami
          </a>
        </div>
      </header>

      <main className="px-4 py-8 sm:px-6 sm:py-12">
        <div className="max-w-3xl mx-auto flex flex-col gap-8">
          {/* Header */}
          <div className="flex flex-col gap-2">
            <h1 className="m-0 text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-navy leading-tight">
              Formulir Pendaftaran Pelatihan Kerja
            </h1>
            <p className="m-0 text-base text-brand-muted font-medium leading-relaxed mt-1">
              Isi formulir di bawah ini dengan lengkap dan benar. Kami akan
              menghubungi Anda dalam 1&times;24 jam setelah pendaftaran
              diterima.
            </p>
          </div>

          {/* Success state */}
          {state.status === "success" ? (
            <div className="bg-white rounded-3xl p-5 sm:p-10 flex flex-col items-center gap-5 text-center shadow-sm border border-brand-border">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                <CheckmarkIcon
                  className="w-8 h-8 text-green-600"
                  strokeWidth={3}
                />
              </div>
              <div role="status" className="flex flex-col gap-2">
                <h2 className="m-0 text-2xl font-extrabold text-brand-navy">
                  Pendaftaran Terkirim!
                </h2>
                <p className="m-0 text-brand-muted font-medium leading-relaxed max-w-md">
                  {state.message}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 justify-center mt-2">
                <Link
                  href="/"
                  className="btn inline-flex items-center justify-center bg-brand-blue hover:bg-brand-blue-hover text-white font-bold text-sm px-6 py-3 rounded-full shadow-sm"
                >
                  Kembali ke Beranda
                </Link>
                <a
                  href={SITE.phoneHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn inline-flex items-center justify-center bg-transparent border-2 border-brand-navy text-brand-navy hover:bg-brand-navy/5 font-bold text-sm px-6 py-3 rounded-full"
                >
                  Chat WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <form
              action={formAction}
              className="bg-white rounded-3xl p-5 sm:p-10 flex flex-col gap-6 shadow-sm border border-brand-border"
            >
              {/* Error banner */}
              {state.status === "error" && (
                <div
                  role="alert"
                  className="bg-red-50 border border-red-200 rounded-xl px-5 py-4 text-sm font-semibold text-red-700"
                >
                  {state.message}
                </div>
              )}

              {/* Section: Data Diri */}
              <div className="flex flex-col gap-5">
                <h2 className="m-0 text-lg font-extrabold text-brand-navy border-b border-brand-border pb-3">
                  Data Diri
                </h2>

                <Field name="nama" label="Nama Lengkap" hint="Gunakan nama sesuai KTP." required>
                  <input
                    id="nama"
                    type="text"
                    name="nama"
                    autoComplete="name"
                    aria-describedby="nama-hint"
                    required
                    className={inputCls}
                  />
                </Field>

                <Field name="nik" label="NIK (Nomor Induk Kependudukan)" hint="Masukkan 16 digit NIK sesuai KTP." required>
                  <input
                    id="nik"
                    type="text"
                    name="nik"
                    aria-describedby="nik-hint"
                    pattern="[0-9]{16}"
                    inputMode="numeric"
                    maxLength={16}
                    title="NIK harus berupa 16 digit angka"
                    required
                    className={inputCls}
                  />
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field name="whatsapp" label="Nomor WhatsApp" required>
                    <input
                      id="whatsapp"
                      type="tel"
                      name="whatsapp"
                      autoComplete="tel"
                      required
                      className={inputCls}
                    />
                  </Field>
                  <Field name="email" label="Email (opsional)">
                    <input
                      id="email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      className={inputCls}
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field name="jenisKelamin" label="Jenis Kelamin" required>
                    <select id="jenisKelamin" name="jenisKelamin" required className={inputCls}>
                      <option value="">Pilih jenis kelamin</option>
                      <option value="Laki-laki">Laki-laki</option>
                      <option value="Perempuan">Perempuan</option>
                    </select>
                  </Field>
                  <Field name="usia" label="Usia (tahun)" required>
                    <input
                      id="usia"
                      type="number"
                      name="usia"
                      min={18}
                      max={38}
                      required
                      className={inputCls}
                    />
                  </Field>
                </div>

                <Field name="alamat" label="Alamat Lengkap" hint="Gunakan alamat sesuai KTP atau tempat tinggal saat ini." required>
                  <textarea
                    id="alamat"
                    name="alamat"
                    rows={2}
                    autoComplete="street-address"
                    aria-describedby="alamat-hint"
                    required
                    className={inputCls}
                  />
                </Field>

                <Field name="kota" label="Kota atau Kabupaten Asal" required>
                  <input
                    id="kota"
                    type="text"
                    name="kota"
                    required
                    className={inputCls}
                  />
                </Field>
              </div>

              {/* Section: Latar Belakang */}
              <div className="flex flex-col gap-5">
                <h2 className="m-0 text-lg font-extrabold text-brand-navy border-b border-brand-border pb-3">
                  Pendidikan &amp; Lainnya
                </h2>

                <Field name="pendidikan" label="Pendidikan Terakhir" required>
                  <select id="pendidikan" name="pendidikan" required className={inputCls}>
                    <option value="">Pilih pendidikan terakhir</option>
                    <option value="SMA/SMK">SMA / SMK</option>
                    <option value="D1/D2/D3">D1 / D2 / D3</option>
                    <option value="S1">S1</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </Field>

                <Field name="pesan" label="Pesan atau Pertanyaan Tambahan (opsional)">
                  <textarea
                    id="pesan"
                    name="pesan"
                    rows={4}
                    className={inputCls}
                  />
                </Field>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 pt-2">
                <SubmitButton />
                <a
                  href={SITE.phoneHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn w-full inline-flex items-center justify-center gap-2 bg-transparent border-2 border-brand-border hover:border-brand-navy text-brand-muted hover:text-brand-navy font-bold text-sm px-8 py-3.5 rounded-full transition-all"
                >
                  Atau daftar via WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
