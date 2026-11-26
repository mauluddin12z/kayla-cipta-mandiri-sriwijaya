export const EMPTY_REGISTRATION_VALUES = {
  nama: "",
  nik: "",
  whatsapp: "",
  email: "",
  jenisKelamin: "",
  usia: "",
  alamat: "",
  kota: "",
  pendidikan: "",
  pesan: "",
};

export type RegistrationValues = typeof EMPTY_REGISTRATION_VALUES;
export type RegistrationField = keyof RegistrationValues;
export type FieldErrors = Partial<Record<RegistrationField, string>>;

const fields = Object.keys(EMPTY_REGISTRATION_VALUES) as RegistrationField[];
export const REGISTRATION_AGE = { min: 18, max: 38 };
export const NIK_PATTERN = "[0-9]{16}";
const nikFormat = new RegExp(`^${NIK_PATTERN}$`);

// Equivalent to the HTML email input constraint.
const emailFormat = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

export function readRegistrationValues(formData: FormData): RegistrationValues {
  const values = { ...EMPTY_REGISTRATION_VALUES };
  for (const field of fields) {
    const value = formData.get(field);
    if (typeof value === "string") values[field] = value;
  }
  return values;
}

export function validateRegistration(values: RegistrationValues): FieldErrors {
  const errors: FieldErrors = {};
  const age = Number(values.usia);
  const email = values.email.trim();

  if (!values.nama.trim()) errors.nama = "Masukkan nama lengkap.";
  if (!nikFormat.test(values.nik)) errors.nik = "Masukkan NIK yang terdiri dari 16 digit angka.";
  if (!values.whatsapp.trim()) errors.whatsapp = "Masukkan nomor WhatsApp.";
  if (email && !emailFormat.test(email)) errors.email = "Masukkan alamat email yang valid.";
  if (!values.jenisKelamin.trim()) errors.jenisKelamin = "Pilih jenis kelamin.";
  if (!Number.isInteger(age) || age < REGISTRATION_AGE.min || age > REGISTRATION_AGE.max) {
    errors.usia = `Masukkan usia dalam angka bulat antara ${REGISTRATION_AGE.min} dan ${REGISTRATION_AGE.max} tahun.`;
  }
  if (!values.alamat.trim()) errors.alamat = "Masukkan alamat lengkap.";
  if (!values.kota.trim()) errors.kota = "Masukkan kota atau kabupaten asal.";
  if (!values.pendidikan.trim()) errors.pendidikan = "Pilih pendidikan terakhir.";

  return errors;
}
