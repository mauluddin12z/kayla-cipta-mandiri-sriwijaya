"use client";

import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { submitRegistration, type FormState } from "@/lib/actions";
import { SITE } from "@/lib/constants";
import {
  EMPTY_REGISTRATION_VALUES,
  NIK_PATTERN,
  REGISTRATION_AGE,
  readRegistrationValues,
  validateRegistration,
  type FieldErrors,
  type RegistrationField,
} from "@/lib/registration";
import Link from "next/link";
import { CheckmarkIcon } from "@/components/icons";
import Image from "next/image";

function SubmitButton({ pending }: Readonly<{ pending: boolean }>) {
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

type FieldControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

type FieldAttributes = {
  id: RegistrationField;
  name: RegistrationField;
  value: string;
  required: boolean;
  onChange: (event: ChangeEvent<FieldControl>) => void;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
  className: string;
};

function Field({
  name,
  label,
  hint,
  required = false,
  value,
  error,
  onChange,
  children,
}: Readonly<{
  name: RegistrationField;
  label: string;
  hint?: string;
  required?: boolean;
  value: string;
  error?: string;
  onChange: (name: RegistrationField, value: string) => void;
  children: (attributes: FieldAttributes) => ReactNode;
}>) {
  const descriptions = [hint && `${name}-hint`, error && `${name}-error`]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-bold text-brand-navy">
        {label}
        {required ? (
          <span aria-hidden="true" className="ml-1 text-red-700">*</span>
        ) : (
          <span className="font-medium text-brand-muted"> (opsional)</span>
        )}
      </label>
      {hint && <p id={`${name}-hint`} className="text-sm text-brand-muted">{hint}</p>}
      {children({
        id: name,
        name,
        value,
        required,
        onChange: (event) => onChange(name, event.currentTarget.value),
        "aria-describedby": descriptions || undefined,
        "aria-invalid": error ? true : undefined,
        className: inputCls,
      })}
      {error && <p id={`${name}-error`} className="text-sm font-semibold text-red-700">{error}</p>}
    </div>
  );
}

const inputCls =
  "w-full rounded-xl border border-brand-muted/60 bg-white px-4 py-3 text-base font-medium text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-blue focus:border-transparent aria-invalid:border-red-700 aria-invalid:focus:ring-red-700 transition";

const initialState: FormState = { status: "idle" };

function enableInlineValidation(form: HTMLFormElement | null) {
  // Keep the native constraints active until JavaScript attaches to the form.
  if (form) form.noValidate = true;
}

export default function DaftarPage() {
  const [state, formAction, pending] = useActionState(submitRegistration, initialState);
  const [values, setValues] = useState(EMPTY_REGISTRATION_VALUES);
  const [hasValidated, setHasValidated] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const errors: FieldErrors = hasValidated
    ? validateRegistration(values)
    : state.status === "invalid" ? state.errors : {};

  useEffect(() => {
    if (state.status === "invalid") {
      const firstInvalid = Object.keys(state.errors)[0];
      if (firstInvalid) document.getElementById(firstInvalid)?.focus();
    } else if (state.status === "error" || state.status === "success") {
      resultRef.current?.focus();
    }
  }, [state]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const submitted = readRegistrationValues(formData);
    const firstInvalid = Object.keys(validateRegistration(submitted))[0];
    setValues(submitted);

    if (firstInvalid) {
      setHasValidated(true);
      requestAnimationFrame(() => {
        const control = form.elements.namedItem(firstInvalid);
        if (control instanceof HTMLElement) control.focus();
      });
      return;
    }

    // Keep the current controls when the server responds with a failure.
    startTransition(() => formAction(formData));
  }

  function field(name: RegistrationField) {
    return {
      name,
      value: values[name],
      error: errors[name],
      onChange: (field: RegistrationField, value: string) => {
        setValues((current) => ({ ...current, [field]: value }));
      },
    };
  }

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
              <div ref={resultRef} role="status" tabIndex={-1} className="flex flex-col gap-2">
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
              ref={enableInlineValidation}
              action={formAction}
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl p-5 sm:p-10 flex flex-col gap-6 shadow-sm border border-brand-border"
            >
              {/* Error banner */}
              {state.status === "error" && (
                <div
                  ref={resultRef}
                  role="alert"
                  tabIndex={-1}
                  className="bg-red-50 border border-red-200 rounded-xl px-5 py-4 text-sm font-semibold text-red-700"
                >
                  {state.message}
                </div>
              )}

              <p className="text-sm text-brand-muted">Kolom bertanda <span className="font-bold text-red-700">*</span> wajib diisi.</p>

              {/* Section: Data Diri */}
              <div className="flex flex-col gap-5">
                <h2 className="m-0 text-lg font-extrabold text-brand-navy border-b border-brand-border pb-3">
                  Data Diri
                </h2>

                <Field {...field("nama")} label="Nama Lengkap" hint="Gunakan nama sesuai KTP." required>
                  {(attributes) => <input {...attributes} type="text" autoComplete="name" />}
                </Field>

                <Field {...field("nik")} label="NIK (Nomor Induk Kependudukan)" hint="Masukkan 16 digit NIK sesuai KTP." required>
                  {(attributes) => (
                    <input
                      {...attributes}
                      type="text"
                      pattern={NIK_PATTERN}
                      inputMode="numeric"
                      maxLength={16}
                      title="NIK harus berupa 16 digit angka"
                    />
                  )}
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field {...field("whatsapp")} label="Nomor WhatsApp" required>
                    {(attributes) => <input {...attributes} type="tel" autoComplete="tel" />}
                  </Field>
                  <Field {...field("email")} label="Email">
                    {(attributes) => <input {...attributes} type="email" autoComplete="email" />}
                  </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Field {...field("jenisKelamin")} label="Jenis Kelamin" required>
                    {(attributes) => (
                      <select {...attributes}>
                        <option value="">Pilih jenis kelamin</option>
                        <option value="Laki-laki">Laki-laki</option>
                        <option value="Perempuan">Perempuan</option>
                      </select>
                    )}
                  </Field>
                  <Field {...field("usia")} label="Usia (tahun)" required>
                    {(attributes) => <input {...attributes} type="number" {...REGISTRATION_AGE} />}
                  </Field>
                </div>

                <Field {...field("alamat")} label="Alamat Lengkap" hint="Gunakan alamat sesuai KTP atau tempat tinggal saat ini." required>
                  {(attributes) => <textarea {...attributes} rows={2} autoComplete="street-address" />}
                </Field>

                <Field {...field("kota")} label="Kota atau Kabupaten Asal" required>
                  {(attributes) => <input {...attributes} type="text" />}
                </Field>
              </div>

              {/* Section: Latar Belakang */}
              <div className="flex flex-col gap-5">
                <h2 className="m-0 text-lg font-extrabold text-brand-navy border-b border-brand-border pb-3">
                  Pendidikan &amp; Lainnya
                </h2>

                <Field {...field("pendidikan")} label="Pendidikan Terakhir" required>
                  {(attributes) => (
                    <select {...attributes}>
                      <option value="">Pilih pendidikan terakhir</option>
                      <option value="SMA/SMK">SMA / SMK</option>
                      <option value="D1/D2/D3">D1 / D2 / D3</option>
                      <option value="S1">S1</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  )}
                </Field>

                <Field {...field("pesan")} label="Pesan atau Pertanyaan Tambahan">
                  {(attributes) => <textarea {...attributes} rows={4} />}
                </Field>
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 pt-2">
                <SubmitButton pending={pending} />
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
