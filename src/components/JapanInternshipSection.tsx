import { CheckmarkIcon } from "@/components/icons";

const selectionStages = [
  "Seleksi administrasi: Pemeriksaan kelengkapan dan keabsahan dokumen.",
  "Tes matematika dasar: Mengukur kemampuan berhitung dan ketelitian.",
  "Tes fisik: Pemeriksaan kondisi tubuh sesuai standar program.",
  "Tes ketahanan jasmani: Mengukur kemampuan fisik dan stamina.",
  "Wawancara: Menilai motivasi, pemahaman program, dan kesiapan peserta.",
  "Medical Check Up (MCU): Memastikan kondisi kesehatan sesuai persyaratan.",
  "Pelatihan bahasa Jepang: Mempersiapkan kemampuan komunikasi sebelum keberangkatan.",
] as const;

const requirements = [
  "Laki-laki untuk jalur rekrutmen reguler yang tercantum pada ketentuan tersebut.",
  "Pendidikan minimal SMA, SMK, atau sederajat.",
  "Usia 18–26 tahun untuk lulusan SMK teknis.",
  "Usia 18 tahun 6 bulan–26 tahun untuk lulusan SMA atau sederajat.",
  "Memenuhi persyaratan kesehatan dan kondisi fisik.",
] as const;

const documents = [
  "Kartu Tanda Penduduk (KTP).",
  "Kartu Keluarga (KK).",
  "Akta kelahiran.",
  "Ijazah pendidikan terakhir.",
  "Kartu AK1 atau kartu pencari kerja.",
  "Surat izin orang tua atau wali.",
  "Surat pernyataan sesuai ketentuan penyelenggara.",
  "Pas foto terbaru.",
  "Sertifikat pelatihan atau bukti pengalaman kerja apabila dipersyaratkan.",
] as const;

const tips = [
  ["Periksa batas usia", "Cari program yang sesuai dengan usia dan persyaratan penerimaan peserta."],
  ["Pelajari bahasa Jepang", "Mulailah mempelajari kosakata, tata bahasa, dan percakapan dasar untuk mempermudah proses pelatihan."],
  ["Persiapkan kondisi fisik", "Lakukan olahraga secara rutin agar tubuh terbiasa dengan aktivitas pekerjaan."],
  ["Lengkapi dokumen", "Siapkan ijazah, kartu identitas, paspor, dan dokumen lain yang dibutuhkan."],
  ["Pilih LPK terpercaya", "Pastikan lembaga memiliki legalitas dan jalur penempatan yang jelas."],
] as const;

export function JapanInternshipSection() {
  return (
    <section
      id="magang-jepang"
      tabIndex={-1}
      aria-labelledby="japan-internship-heading"
      className="bg-brand-subtle px-5 py-14 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-295 space-y-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-brand-blue-hover">
            Persiapan program
          </p>
          <h2 id="japan-internship-heading" className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
            Tahapan Seleksi Magang Jepang yang Perlu Dipersiapkan
          </h2>
          <p className="text-base leading-relaxed text-brand-muted sm:text-lg">
            Persaingan dalam bentuk program magang Jepang juga sudah membutuhkan adanya kesiapan akademis, fisik, dan mental. Beberapa tahapan seleksi pada skema sebelumnya meliputi:
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-[24px] bg-white p-5 shadow-sm sm:p-8">
            <h3 className="text-xl font-extrabold text-brand-navy sm:text-2xl">Tahapan seleksi</h3>
            <ol className="mt-5 space-y-4">
              {selectionStages.map((item, index) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-brand-navy sm:text-base">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-sm font-extrabold">{index + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </article>

          <article className="rounded-[24px] bg-brand-navy p-5 text-white shadow-sm sm:p-8">
            <h3 className="text-xl font-extrabold sm:text-2xl">Persyaratan peserta</h3>
            <ul className="mt-5 space-y-4">
              {requirements.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-brand-subtle sm:text-base">
                  <CheckmarkIcon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-yellow" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-[24px] bg-white p-5 shadow-sm sm:p-8">
            <h3 className="text-xl font-extrabold text-brand-navy sm:text-2xl">Persyaratan dokumen administrasi</h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">Calon peserta juga perlu untuk mempersiapkan adanya sejumlah dokumen administrasi, seperti:</p>
            <ul className="mt-5 list-disc space-y-3 pl-5 text-sm leading-relaxed text-brand-navy sm:text-base">
              {documents.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>

          <article className="rounded-[24px] border-2 border-brand-border bg-white p-5 shadow-sm sm:p-8">
            <h3 className="text-xl font-extrabold text-brand-navy sm:text-2xl">Tips mempersiapkan diri</h3>
            <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">Agar memiliki peluang lebih besar untuk lolos seleksi, calon peserta sebaiknya sudah melakukan adanya persiapan sejak dini.</p>
            <ul className="mt-5 space-y-4">
              {tips.map(([title, description]) => (
                <li key={title} className="text-sm leading-relaxed text-brand-navy sm:text-base">
                  <strong>{title}:</strong> {description}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
