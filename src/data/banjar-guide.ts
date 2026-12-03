import type { TravelGuide } from './travel-guides';

const operator = 'https://banjarhotspring.co.id';
const government = 'https://visitnorthbali.bulelengkab.go.id/informasi/detail?kode=34010101&slug=pemandian-air-panas-banjar';
const district = 'https://banjar.bulelengkab.go.id/informasi/detail/berita/air-panas-banjar-14';
const monastery = 'https://visitnorthbali.bulelengkab.go.id/konten/detail?slug=brahma-vihara-banjar';
const map = 'https://www.google.com/maps/search/?api=1&query=Banjar+Hot+Spring+Buleleng+Bali';

export const banjarGuide: TravelGuide = {
  displayHeading: 'Banjar Hot Springs: Plan a Visit from Lovina',
  subtitle: 'Tickets, pool access, what to pack, and how to fit Banjar into your day',
  focus: 'Banjar Hot Springs',
  updated: '2026-12-03',
  answer: 'Banjar Hot Springs (Air Panas Banjar) is a natural bathing complex in Banjar village, Buleleng, North Bali. The operator lists main-pool tickets at IDR 15,000 for domestic visitors and IDR 45,000 for international visitors. The published hours are 08:30 to 17:30 WITA, but the site gives conflicting information about Sundays. Confirm before travelling on a Sunday.',
  relatedSlug: 'a-slow-day-in-north-bali',
  relatedTitle: 'Plan a one-day North Bali itinerary from Lovina',
  sections: [
    { id: 'tickets-hours', title: 'How much does Banjar Hot Springs cost, and when is it open?', html: `
      <div class="comparison-scroll"><table><caption>Operator information checked 3 December 2026</caption><thead><tr><th scope="col">Item</th><th scope="col">What to check</th></tr></thead><tbody><tr><th scope="row">Main-pool ticket</th><td>IDR 15,000 domestic or IDR 45,000 international.</td></tr><tr><th scope="row">Opening hours</th><td>08:30 to 17:30 WITA. Confirm the day of your visit and last admission.</td></tr><tr><th scope="row">Extras</th><td>Ask separately about private pools, child rates, lockers, and parking.</td></tr></tbody></table></div>
      <p>The <a href="${operator}/pool/main-pool.html">operator's main-pool page</a> lists those ticket prices. The <a href="${operator}/id/contact-us.html">contact page</a> says the site opens daily, while the main-pool footer says Monday to Saturday. If you plan a Sunday or late-afternoon visit, confirm opening and last entry directly. For a family or mixed group, check the ticket category for each person, whether any child rate applies, and how to pay.</p>
      <p>Admission goes to the attraction. If you arrange a car with Bu Ayu, check transport, driver waiting time, and entrance fees separately when reviewing the quote.</p>` },
    { id: 'pools', title: 'What are the pools like?', html: `
      <p>The district describes three bathing areas at different levels. The upper area has dragon-shaped spouts. The main pool is the largest, and a separate pool receives water from overhead spouts. If you prefer a gentle soak, look at the pool access and depth before choosing where to enter.</p>
      <p><a href="${government}">Visit North Bali</a> reports depths of about 1 to 2 metres in the main pool. Read the signs at the water's edge and ask staff about the shallowest entry point. For children and anyone who is less confident in the water, decide which area suits them before getting in and keep children within reach.</p>` },
    { id: 'getting-there', title: 'How do you get there from Lovina?', html: `
      <p>Use <a href="${map}">Banjar Hot Spring, Jl. Raja Ida Made Rai, Buleleng</a> as your destination. From Lovina, head west along the Singaraja–Seririt road and follow the inland approach to Banjar village. Start navigation from your actual hotel or boat landing. A journey from Kalibukbuk will differ from one starting closer to Temukus, so check the time from your address.</p>
      <p>The <a href="${district}">district visitor description</a> places car parking by the ticket area, with a walk onward to the pools. If the group includes someone with limited mobility, ask about the drop-off point, the walk to the bathing area, steps, handrails, and access to the changing area before you set out. If booking a car, agree on where your driver will wait and when to meet again.</p>` },
    { id: 'packing', title: 'What should you bring, and which facilities are listed?', html: `
      <p>Pack swimwear, a towel, a dry change of clothes, and a bag for wet items. Grippy sandals are useful on wet surfaces. Keep essentials together and ask staff how to store valuables. The operator lists parking, rinse showers, a snack shop, and shaded rest areas. The district also describes changing rooms. Confirm locker availability and any fees at the site.</p>
      <p>The district asks visitors to wear swimwear and keep soap and shampoo out of the pools. Use the rinse area to wash up. If you are going on to Brahmavihara-Arama, bring dry clothes that cover your shoulders and knees and check the <a href="${monastery}">monastery visitor guidance</a> separately.</p>` },
    { id: 'route-options', title: 'What fits into one day with the hot springs?', html: `
      <p><strong>Hot springs only:</strong> Start at your Lovina accommodation. Allow time for the walk from parking, changing, bathing, rinsing, and returning to the car. Tell the driver the time you need to be back at your hotel so you can agree a departure time from Banjar.</p>
      <p><strong>Hot springs and Brahmavihara-Arama:</strong> The monastery and pools are separate stops in the Banjar area. Check both opening times, then choose the order around your group's needs. Visiting the monastery first can simplify clothing changes. If you soak first, leave time to rinse and change before the monastery.</p>
      <p><strong>After a Lovina dolphin tour:</strong> Treat breakfast and a place to change as part of the plan. Confirm your actual landing and pickup location before fixing the onward ride. If your morning runs long, keep one Banjar stop as the priority and leave the other optional.</p>
      <p>See the <a href="/blog/a-slow-day-in-north-bali/#banjar">one-day North Bali itinerary</a> for ways to plan around a fixed return time, or discuss a <a href="/tur-bali-utara/#banjar">Banjar route with Bu Ayu</a>.</p>` },
    { id: 'before-leaving', title: 'What should you confirm before leaving Lovina?', html: `
      <ul><li>Confirm the attraction's current hours, last entry, ticket category, and payment method.</li><li>Check whether your group needs help with the path between parking, changing rooms, and pools.</li><li>Send your actual pickup pin and latest return time if you are requesting a car.</li><li>Ask whether waiting, parking, and entrance tickets are part of your transport quote.</li></ul><p>To arrange the ride, use the <a href="/transportasi/sewa-mobil-singaraja/">Lovina and Singaraja private car with driver page</a>. Include the number of passengers and whether you want Banjar only or both stops.</p>` },
  ],
  sources: [
    { label: 'Banjar Hot Spring operator: main pool', url: operator + '/pool/main-pool.html', note: 'Published standard ticket categories and the footer opening schedule.' },
    { label: 'Banjar Hot Spring operator: visitor enquiries', url: operator + '/id/contact-us.html', note: 'Address, contact details and the daily schedule shown on the enquiry page.' },
    { label: 'Banjar Hot Spring operator: facilities', url: operator + '/id/index.html', note: 'Parking, showers, snack shop and rest areas.' },
    { label: 'Visit North Bali, Buleleng Regency', url: government, note: 'Location, pool layout and reported main-pool depth.' },
    { label: 'Banjar District', url: district, note: 'Approach from the ticket area, bathing rules and changing rooms.' },
  ],
};

export const banjarGuideId: TravelGuide = {
  displayHeading: 'Air Panas Banjar: Panduan Berkunjung dari Lovina',
  subtitle: 'Tiket, akses kolam, barang bawaan, dan pilihan rute dari Lovina',
  focus: 'air panas Banjar',
  updated: banjarGuide.updated,
  answer: 'Air Panas Banjar adalah pemandian air panas alami di Desa Banjar, Buleleng, Bali Utara. Pengelola mencantumkan tiket kolam utama Rp15.000 untuk wisatawan domestik dan Rp45.000 untuk wisatawan internasional. Jam yang tercantum 08.30 sampai 17.30 WITA, tetapi informasi hari Minggu berbeda antarhalaman resmi. Konfirmasikan sebelum berangkat jika berencana datang hari Minggu.',
  relatedSlug: banjarGuide.relatedSlug,
  relatedTitle: 'Susun itinerary Bali Utara satu hari dari Lovina',
  sections: [
    { id: 'tickets-hours', title: 'Berapa harga tiket Air Panas Banjar dan jam bukanya?', html: `
      <div class="comparison-scroll"><table><caption>Informasi pengelola diperiksa 3 Desember 2026</caption><thead><tr><th scope="col">Rincian</th><th scope="col">Yang perlu dicek</th></tr></thead><tbody><tr><th scope="row">Tiket kolam utama</th><td>Rp15.000 untuk wisatawan domestik atau Rp45.000 untuk wisatawan internasional.</td></tr><tr><th scope="row">Jam operasional</th><td>08.30 sampai 17.30 WITA. Konfirmasi hari kunjungan dan batas waktu masuk.</td></tr><tr><th scope="row">Biaya tambahan</th><td>Tanyakan tarif anak, kolam privat, loker, dan parkir secara terpisah.</td></tr></tbody></table></div>
      <p>Tarif di atas tercantum di <a href="${operator}/pool/main-pool.html">halaman kolam utama</a>. <a href="${operator}/id/contact-us.html">Halaman kontak pengelola</a> menyebut buka setiap hari, sedangkan footer halaman kolam menyebut Senin sampai Sabtu. Untuk hari Minggu atau kunjungan sore, hubungi pengelola untuk memastikan hari buka dan batas pembelian tiket. Jika membawa anak atau berangkat bersama rombongan, tanyakan kategori tiket yang berlaku dan cara pembayarannya.</p>
      <p>Tiket masuk adalah biaya kunjungan ke pemandian. Jika memesan mobil melalui Bu Ayu, minta rincian kendaraan, waktu tunggu, dan biaya masuk secara terpisah sebelum menyepakati harga.</p>` },
    { id: 'pools', title: 'Seperti apa kolam Air Panas Banjar?', html: `
      <p>Kecamatan Banjar menjelaskan tiga area berendam dengan posisi yang berbeda. Di bagian atas ada pancuran berbentuk naga. Kolam utama lebih luas, sementara kolam terpisah menerima aliran dari pancuran yang lebih tinggi. Jika hanya ingin berendam, cek kedalaman dan akses sebelum memilih tempat masuk.</p>
      <p><a href="${government}">Visit North Bali</a> melaporkan kedalaman kolam utama sekitar 1 hingga 2 meter. Baca penanda di tepi kolam dan tanyakan ke petugas sisi yang paling dangkal. Pilih area sesuai kemampuan peserta dan dampingi anak dalam jangkauan saat berada di air.</p>` },
    { id: 'getting-there', title: 'Bagaimana cara ke Air Panas Banjar dari Lovina?', html: `
      <p>Gunakan tujuan <a href="${map}">Banjar Hot Spring, Jl. Raja Ida Made Rai, Buleleng</a>. Dari Lovina, arahkan perjalanan ke barat lewat jalan Singaraja–Seririt, lalu masuk ke arah Desa Banjar. Hitung perjalanan dari pin hotel atau titik turun perahu Anda. Titik awal di Kalibukbuk dan Temukus menghasilkan perkiraan yang berbeda.</p>
      <p><a href="${district}">Keterangan Kecamatan Banjar</a> menempatkan parkir mobil di dekat loket, lalu pengunjung berjalan kaki ke pemandian. Jika ada peserta dengan keterbatasan mobilitas, tanyakan titik turun, jarak jalan kaki, tangga, pegangan, dan akses ruang ganti sebelum berangkat. Jika memakai mobil dengan sopir, sepakati lokasi menunggu dan jam bertemu kembali.</p>` },
    { id: 'packing', title: 'Apa yang perlu dibawa dan fasilitas apa yang tersedia?', html: `
      <p>Bawa pakaian renang, handuk, baju ganti kering, dan kantong untuk baju basah. Gunakan sandal yang tidak mudah selip di permukaan basah. Bawa barang seperlunya dan tanyakan tempat penyimpanan barang. Pengelola mencantumkan parkir, area bilas, warung, dan tempat beristirahat. Kecamatan juga menyebut ruang ganti. Cek penggunaan dan biaya loker di lokasi.</p>
      <p>Kecamatan meminta pengunjung memakai pakaian renang dan tidak menggunakan sabun atau sampo di kolam. Gunakan area bilas untuk membersihkan diri. Jika lanjut ke Brahmavihara-Arama, siapkan pakaian kering yang menutup bahu dan lutut, serta periksa <a href="${monastery}">panduan berkunjung ke vihara</a> secara terpisah.</p>` },
    { id: 'route-options', title: 'Lebih baik berendam saja, lanjut vihara, atau setelah dolphin tour?', html: `
      <p><strong>Air panas saja:</strong> Mulai dari penginapan di Lovina. Sisakan waktu untuk jalan kaki dari parkir, ganti baju, berendam, bilas, dan kembali ke kendaraan. Beri tahu sopir batas waktu tiba kembali agar jam meninggalkan Banjar bisa disepakati.</p>
      <p><strong>Air panas dan Brahmavihara-Arama:</strong> Pemandian dan vihara adalah dua persinggahan terpisah. Periksa jam buka keduanya. Berkunjung ke vihara dulu memudahkan urusan ganti baju. Jika berendam dulu, beri waktu untuk bilas dan berpakaian sebelum masuk vihara.</p>
      <p><strong>Setelah dolphin tour Lovina:</strong> Sisakan waktu untuk sarapan dan berganti pakaian. Konfirmasikan kapan dan di mana perahu kembali sebelum mengatur kendaraan berikutnya. Jika tur perahu molor, pertahankan satu tujuan utama di Banjar dan jadikan satunya opsi.</p>
      <p>Baca <a href="/id/blog/a-slow-day-in-north-bali/#banjar">itinerary satu hari dari Lovina</a> untuk menyusun jadwal dari batas jam pulang, atau bicarakan <a href="/id/tur-bali-utara/#banjar">pilihan rute Banjar dengan Bu Ayu</a>.</p>` },
    { id: 'before-leaving', title: 'Apa yang perlu dikonfirmasi sebelum berangkat?', html: `
      <ul><li>Cek jam buka, batas waktu masuk, kategori tiket, dan cara pembayaran.</li><li>Tanyakan akses dari parkir ke ruang ganti dan kolam jika ada peserta yang membutuhkan bantuan.</li><li>Kirim pin jemput dan batas jam pulang saat meminta kendaraan.</li><li>Cek apakah waktu tunggu, parkir, dan tiket masuk termasuk dalam penawaran.</li></ul><p>Untuk mengatur kendaraan, lihat <a href="/id/transportasi/sewa-mobil-singaraja/">sewa mobil dengan sopir di Singaraja dan Lovina</a>. Sebutkan jumlah peserta dan apakah ingin satu persinggahan atau sekalian ke vihara.</p>` },
  ],
  sources: [
    { label: 'Pengelola Banjar Hot Spring: kolam utama', url: operator + '/pool/main-pool.html', note: 'Kategori harga tiket dan jadwal di bagian footer.' },
    { label: 'Kontak pengelola Banjar Hot Spring', url: operator + '/id/contact-us.html', note: 'Alamat, kontak, dan jadwal harian yang tercantum pada halaman kontak.' },
    { label: 'Pengelola Banjar Hot Spring: fasilitas', url: operator + '/id/index.html', note: 'Parkir, area bilas, warung, dan tempat istirahat.' },
    { label: 'Visit North Bali, Pemerintah Kabupaten Buleleng', url: government, note: 'Lokasi, susunan kolam, dan kedalaman kolam utama yang dilaporkan.' },
    { label: 'Kecamatan Banjar', url: district, note: 'Akses dari loket, aturan kolam, dan ruang ganti.' },
  ],
};
