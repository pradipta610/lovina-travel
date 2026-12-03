import type { LocalPage } from './indonesian';
import type { transportDetails, transportPages, TransportPageKey } from './transport';
import type { travelServices } from './travel-services';

const findSection = (page: LocalPage, id: string) => page.sections.find(section => section.id === id)!;

const transportCards = {
  hub: [
    ['Mobil pribadi dan keluarga', 'Perjalanan pribadi', 'Tanyakan Terios, Avanza, Xpander, atau Xenia. Sertakan penumpang dan bagasi agar unit bisa dicek.', 'Lihat pilihan mobil pribadi'],
    ['Hiace dan Elf', 'Perjalanan rombongan', 'Hiace hingga 15 penumpang dan Elf hingga 19, di luar sopir. Cek ruang bagasi dan unit saat booking.', 'Bandingkan kendaraan rombongan'],
  ],
  car: [
    ['Terios, Avanza, Xpander, dan Xenia', 'Mobil keluarga', 'Kirim jumlah penumpang, usia anak, dan bagasi untuk mengecek unit yang sesuai.', 'Siapkan rincian perjalanan'],
    ['Untuk rombongan lebih besar', 'Kapasitas tambahan', 'Tanyakan Hiace atau Elf jika jumlah peserta atau ukuran bagasi membutuhkan ruang lebih banyak.', 'Lihat Hiace dan Elf'],
  ],
  group: [
    ['Hiace', 'Hingga 15 penumpang + 1 sopir', 'Tanyakan susunan kursi dan bagasi untuk perjalanan keluarga atau rombongan.', 'Tanya tentang Hiace'],
    ['Elf', 'Hingga 19 penumpang + 1 sopir', 'Kirim jumlah peserta dan rincian barang besar agar unit dan ruang bagasi bisa dicek.', 'Tanya tentang Elf'],
  ],
} as const;

const transportSections = {
  hub: [
    ['Area layanan', 'Titik jemput dan tujuan', ['Layanan mencakup Lovina, Singaraja, Negara, dan Denpasar. Kirim alamat atau pin titik jemput dan tujuan, lalu sebutkan apakah perlu transfer satu arah, pulang-pergi, atau kunjungan dengan beberapa persinggahan.']],
    ['Antar jemput bandara', 'Jadwal penerbangan', 'airport'],
    ['Transportasi selama di Lovina', 'Sesuaikan dengan kegiatan', ['Kirim waktu tur perahu jika butuh kendaraan setelah dolphin tour. Penjemputan hotel untuk tur perahu dikenakan biaya tambahan sesuai lokasi. Bu Ayu juga membantu rekomendasi penginapan dan itinerary.']],
  ],
  car: [
    ['Sopir dan pemandu', 'Bantuan perjalanan', 'driver'],
    ['Rencanakan rute', 'Dari titik jemput ke tujuan', ['Kirim titik jemput dan tujuan di Lovina, Singaraja, Negara, atau Denpasar. Untuk bandara, sertakan nama bandara dan jadwal penerbangan. Urutkan persinggahan dan tanyakan biaya menunggu atau tambahan jam.']],
    ['Contoh dari hotel di Lovina ke Banjar', 'Contoh perjalanan', ['Jika berempat dari hotel di Lovina ke Air Panas Banjar dan vihara, sebutkan jam berangkat dan batas kembali. Minta penawaran mobil yang menunggu di kedua tempat. Cek parkir, waktu tunggu, dan biaya tambahan jam. Jika pindah hotel, sebutkan jumlah serta ukuran koper.']],
    ['Penumpang dan bagasi', 'Kapasitas kendaraan', 'options'],
  ],
  group: [
    ['Arisan, tirta yatra, dan meajar-ajar', 'Keperluan rombongan', 'journey-ideas'],
    ['Cek penumpang, bagasi, dan akses', 'Kapasitas kendaraan', 'options'],
    ['Sepakati rute dan jadwal pulang', 'Pengaturan rombongan', 'booking'],
  ],
} satisfies Record<TransportPageKey, [string, string, string | string[]][]>;

const linkLabels: Record<string, string> = {
  '/dolphin-tour-lovina/': 'Lihat dolphin tour Lovina',
  '/transportasi/': 'Lihat pilihan transportasi',
  '/transportasi/#airport': 'Lihat informasi antar jemput bandara',
  '/transportasi/sewa-mobil-singaraja/': 'Lihat mobil pribadi',
  '/transportasi/rombongan/': 'Bandingkan Hiace dan Elf',
  '/sewa-kendaraan-jangka-panjang/': 'Lihat sewa jangka panjang',
  '/tur-bali-utara/': 'Lihat pilihan rute tur Bali Utara',
  '/blog/a-slow-day-in-north-bali/': 'Baca itinerary satu hari dari Lovina',
  '/gallery/#family-transport': 'Lihat galeri transportasi keluarga',
  '/gallery/': 'Lihat galeri perjalanan',
};

export function localizeTransport(key: TransportPageKey, page: LocalPage, en: typeof transportPages[TransportPageKey], extra: typeof transportDetails[TransportPageKey]) {
  const options = findSection(page, 'options');
  const journeys = findSection(page, 'journey-ideas');
  const costs = findSection(page, 'costs');
  const booking = findSection(page, 'booking');
  const routes = key === 'group'
    ? [['Perjalanan keluarga', 'Lovina dan sekitarnya', 'Kirim tujuan, jam kembali, dan kebutuhan penumpang.'], ['Arisan atau acara', 'Titik kumpul dan lokasi acara', 'Sepakati waktu tunggu dan siapa yang mengoordinasikan peserta.'], ['Tirta yatra', 'Daftar pura yang dikunjungi', 'Sebutkan urutan kunjungan dan perlengkapan yang dibawa.']]
    : [['Singaraja', 'Pasar lokal, Sasana Budaya, kelenteng, dan Pura Beji', 'Pilih persinggahan sesuai waktu dan minat rombongan.'], ['Banjar', 'Air Panas Banjar dan vihara', 'Sepakati lokasi jemput, lama kunjungan, dan biaya yang dibayar di tempat.'], ['Aling-Aling, Munduk, dan Ulun Danu', 'Air terjun dan dataran tinggi', 'Cek urutan tujuan serta waktu yang tersedia sebelum menyepakati rute.']];
  return {
    content: {
      ...en,
      title: page.title, description: page.description, heading: page.heading, intro: page.description, label: page.focus, kicker: page.label, answer: page.answer, imageAlt: page.alt,
      sectionTitle: options.title, sectionIntro: options.paragraphs[0],
      cards: en.cards.map((card, index) => {
        const [title, label, text, anchor] = transportCards[key][index];
        const href = card.href.startsWith('https://wa.me/') ? `https://wa.me/6281999966044?text=${encodeURIComponent(`Halo Bu Ayu, saya ingin bertanya tentang transportasi ${title}. Tanggal: ... Jumlah penumpang dan bagasi: ...`)}` : card.href;
        return { ...card, title, label, text, anchor, href };
      }),
      sections: en.sections.map((section, index) => {
        const [title, kicker, source] = transportSections[key][index];
        const link = 'link' in section && section.link ? { href: section.link.href, text: linkLabels[section.link.href] } : undefined;
        return { id: section.id, title, kicker, paragraphs: typeof source === 'string' ? findSection(page, source).paragraphs : source, link };
      }),
      checklist: ['Tanggal dan jam perjalanan', 'Titik jemput, tujuan, dan persinggahan', 'Jumlah penumpang, usia anak, dan bagasi', 'Jam pulang dan kebutuhan sopir atau pemandu'],
      faqs: page.faqs ?? [],
    },
    extra: {
      ...extra,
      routeHeading: journeys.title, routeIntro: journeys.paragraphs[0],
      routes: routes.map(([title, places, planning], index) => ({ title, places, planning, tourHref: key === 'group' ? undefined : extra.routes[index]?.tourHref })),
      bookingIntro: booking.paragraphs[0],
      booking: [
        { title: 'Kirim detail perjalanan', text: 'Sebutkan tanggal, lokasi, dan jumlah peserta serta bagasi.' },
        { title: 'Cek unit dan penawaran', text: 'Konfirmasikan kendaraan, rute, waktu, dan biaya tambahan.' },
        { title: 'Sepakati cara booking', text: 'Tanyakan pembayaran, penyesuaian, atau pembatalan sebelum membayar.' },
        { title: 'Simpan detail jemput', text: 'Simpan jam, pin lokasi, dan kontak yang bisa dihubungi saat berangkat.' },
      ],
      scope: (costs.items ?? []).map((item, index) => ({ item: ['Kendaraan', 'Cakupan layanan', 'Rute dan waktu', 'Ketentuan'][index] ?? 'Rincian', detail: item })),
      faqs: [],
    },
  };
}

const tripDetails = [
  ['itinerary', 'Susun urutan kunjungan', 'Mulai dari rute', ['Kirim lokasi awal, tujuan utama, dan batas jam pulang. Minta urutan kunjungan, perkiraan waktu perjalanan dan kunjungan, jeda, dan titik akhir.']],
  ['transport-guide', 'Kendaraan, sopir, dan pemandu', 'Kebutuhan perjalanan', ['Kirim jumlah penumpang, usia anak, dan bagasi. Tanyakan mobil keluarga, Hiace, atau Elf serta apakah pemandu perlu diatur terpisah.']],
  ['dolphin-combination', 'Jika ingin menambah dolphin tour', 'Pagi di laut', ['Keberangkatan perahu sekitar pukul 06.00 WITA dan perkiraan kembali pukul 08.00 hingga 09.00 WITA sesuai paket. Sepakati kendaraan dan beri jeda sebelum kunjungan darat.']],
  ['visit-needs', 'Sesuaikan dengan rombongan', 'Akses dan waktu', ['Sebutkan kebutuhan berjalan kaki, akses, dan waktu istirahat. Cek kondisi jalur dan perlengkapan sebelum memilih kegiatan air terjun.']],
] as const;
const rentalDetails = [
  ['rental-period', 'Tentukan masa sewa', 'Lama penggunaan', ['Kirim tanggal mulai dan akhir. Tanyakan durasi minimum, cara menghitung harga, dan biaya jika memperpanjang atau mengembalikan lebih awal.']],
  ['rental-location', 'Lokasi dan serah terima', 'Tempat pengambilan', ['Sebutkan penginapan atau lokasi serah terima serta area penggunaan kendaraan. Sepakati biaya antar, jam, titik pengembalian, dan kontak.']],
  ['requirements', 'Persyaratan kendaraan dan pengemudi', 'Dokumen dan perlengkapan', ['Sebutkan apakah membutuhkan sopir atau ingin mengemudi sendiri. Konfirmasikan kelayakan, dokumen, unit, helm, dan perlengkapan yang disepakati.']],
  ['handover', 'Saat menerima dan mengembalikan kendaraan', 'Kondisi kendaraan', ['Cek kondisi, bahan bakar, perlengkapan, dan waktu pengembalian. Tanyakan kontak jika kendaraan bermasalah dan siapa yang menanggung biaya sesuai kesepakatan.']],
] as const;

export function localizeTravelService(key: keyof typeof travelServices, page: LocalPage, en: (typeof travelServices)[typeof key]) {
  const rental = key === 'rentals';
  const costs = findSection(page, 'costs');
  const booking = findSection(page, 'booking');
  return {
    ...en, title: page.title, description: page.description, heading: page.heading, intro: page.description, service: page.focus, kicker: page.label, answer: page.answer, imageAlt: page.alt,
    imageNote: 'Foto menggambarkan jenis perjalanan. Konfirmasikan detail layanan dengan Bu Ayu.',
    optionsTitle: rental ? 'Mobil atau motor untuk tinggal lebih lama?' : 'Pilih tujuan di Bali Utara.',
    optionsIntro: rental ? 'Cek unit, masa sewa, lokasi, dan syarat sesuai kebutuhan Anda.' : 'Mulai dari lokasi jemput, waktu yang tersedia, dan kunjungan yang paling penting.',
    cards: en.cards.map(card => {
      const id = findSection(page, card.id);
      return { ...card, label: rental ? 'Pilihan sewa' : 'Pilihan rute', title: id.title, text: id.paragraphs[0], points: id.paragraphs.slice(1), cta: rental ? 'Tanyakan pilihan sewa' : 'Diskusikan rute ini', enquiry: id.title };
    }),
    sections: (rental ? rentalDetails : tripDetails).map(([id, title, kicker, paragraphs], index) => {
      const link = en.sections[index].link;
      return { id, title, kicker, paragraphs, link: link && { href: link.href, text: linkLabels[link.href] } };
    }),
    scope: (costs.items ?? costs.paragraphs).map((text, index) => ({ title: ['Cakupan', 'Biaya', 'Persyaratan', 'Ketentuan'][index] ?? 'Rincian', text })),
    steps: (booking.items ?? booking.paragraphs).map((text, index) => ({ title: ['Kirim rencana', 'Konfirmasikan rincian', 'Sepakati booking', 'Simpan informasi final'][index], text })),
    enquiryItems: rental ? ['Tanggal mulai dan akhir', 'Jenis kendaraan dan rencana penggunaan', 'Lokasi pengambilan dan pengembalian'] : ['Tanggal, jumlah peserta, dan penginapan', 'Tujuan utama dan batas waktu kembali', 'Kebutuhan kendaraan, sopir, atau pemandu'],
    faqs: page.faqs ?? [],
    related: en.related.map(link => {
      const title = linkLabels[link.href] ?? 'Lihat panduan terkait';
      return { href: link.href, text: title, detail: 'Informasi untuk menyusun perjalanan dari Lovina.' };
    }),
  };
}
