import { ragamIds, isRagam } from './ragam.js';
import { premiumLooks } from './premiumLooks.js';

// Shared with the Momento storefront. Each look has a painted plate or a
// photographic album. Framed portraits can also carry a fixed background.
export const studioLooks = [
    {
        id: 'opera-rossa', name: 'Opera Rossa', category: 'Luxury', layout: 'curtain', group: 'frames',
        palette: 'wine', face: 'ballet', art: 'theatre', album: 'noir', names: ['Leon', 'Renata'], day: '2027-06-05',
        shortDescription: 'Tirai opera merah dan bingkai emas untuk foto hitam putih.', keywords: 'teater tirai beludru malam',
    },
    {
        id: 'millefleur', name: 'Millefleur', category: 'Floral', layout: 'cameo', group: 'frames',
        palette: 'sage', face: 'alex', art: 'rosewood', album: 'orchard', names: ['Daffa', 'Hana'], day: '2027-06-13',
        shortDescription: 'Potret oval di tengah mawar taman Prancis.', keywords: 'vintage lukisan bunga',
    },
    {
        id: 'tavola', name: 'Tavola', category: 'Ilustrasi', layout: 'ribbon', group: 'letters',
        palette: 'rosso', face: 'corinthia', art: 'tavola', study: 'dinner', names: ['Juno', 'Milla'], day: '2027-06-19',
        shortDescription: 'Sketsa makan malam untuk dua orang, dengan pita merah.', keywords: 'italia trattoria kucing kursi doodle',
    },
    {
        id: 'casa-rosa', name: 'Casa Rosa', category: 'Klasik', layout: 'fold', group: 'letters',
        palette: 'rose', face: 'italiana', album: 'riviera', names: ['Edwin', 'Jess'], day: '2027-06-27',
        shortDescription: 'Surat lipat bergaris dengan foto liburan berdua.', keywords: 'amplop italia retro pink',
    },
    {
        id: 'kanigara', name: 'Kanigara', category: 'Adat', layout: 'palace', group: 'frames',
        palette: 'copper', face: 'viaoda', art: 'wayang', album: 'keraton', names: ['Bayu', 'Diajeng'], day: '2027-07-03',
        shortDescription: 'Potret pengantin Jawa dalam bingkai ukiran emas.', keywords: 'adat jawa solo klasik wayang',
    },
    {
        id: 'jejak', name: 'Jejak', category: 'Alam', layout: 'prints', group: 'letters',
        palette: 'pine', face: 'pinyon', art: 'puncak', album: 'hills', names: ['Niko', 'Dara'], day: '2027-07-11',
        shortDescription: 'Dua foto perjalanan di antara pinus dan kabut.', keywords: 'gunung hijau polaroid alam',
    },
    {
        id: 'yue', name: 'Yuè', category: 'Adat', layout: 'lantern', group: 'castles',
        palette: 'lapis', face: 'cinzel', art: 'yue', study: 'crane', names: ['Evan', 'Meilin'], day: '2027-07-17',
        shortDescription: 'Dua bangau dan lentera di taman biru porselen.', keywords: 'chinese tionghoa oriental lampion',
    },
    {
        id: 'iris-sage', name: 'Iris Sage', category: 'Floral', layout: 'monogram', group: 'border',
        palette: 'iris', face: 'ballet', art: 'iris', study: 'lilac', names: ['Reno', 'Indira'], day: '2027-07-25',
        shortDescription: 'Monogram dan taman iris berwarna ungu muda.', keywords: 'ungu cat air nama kaligrafi',
    },
    {
        id: 'roselake', name: 'Roselake', category: 'Floral', layout: 'garden', group: 'scenes',
        palette: 'rose', face: 'great', art: 'rosewood', study: 'petal', names: ['Ray', 'Gita'], day: '2027-07-31',
        shortDescription: 'Jalan setapak menuju rumah kaca dan kebun mawar.', keywords: 'taman mawar vintage garden',
    },
    {
        id: 'telaga', name: 'Telaga', category: 'Alam', layout: 'landscape', group: 'scenes',
        palette: 'pine', face: 'alex', art: 'puncak', study: 'water', names: ['Fahri', 'Elok'], day: '2027-08-08',
        shortDescription: 'Danau pegunungan dengan hutan pinus yang berkabut.', keywords: 'pegunungan danau kabut hijau',
    },
    {
        id: 'jembatan', name: 'Jembatan', category: 'Alam', layout: 'bridge', group: 'scenes',
        palette: 'iris', face: 'wind', art: 'jembatan', study: 'water', names: ['Aga', 'Kinara'], day: '2027-08-14',
        shortDescription: 'Jembatan batu di antara willow dan delphinium.', keywords: 'sungai air taman cat ungu',
    },
    {
        id: 'lido', name: 'Lido', category: 'Editorial', layout: 'plein', group: 'posters',
        palette: 'sea', face: 'fraunces', album: 'riviera', alternateCover: true, names: ['Mario', 'Vina'], day: '2027-08-22',
        shortDescription: 'Foto pesisir memenuhi layar dengan judul majalah musim panas.', keywords: 'laut pantai biru italia',
    },
    {
        id: 'clover', name: 'Clover', category: 'Ilustrasi', layout: 'bunny', group: 'scenes',
        palette: 'sage', face: 'birth', art: 'clover', study: 'woodland', names: ['Nino', 'Karin'], day: '2027-08-28',
        shortDescription: 'Sepasang kelinci di kebun stroberi seperti buku cerita.', keywords: 'imut lucu dongeng bunga hewan',
    },
    {
        id: 'winterhall', name: 'Winterhall', category: 'Luxury', layout: 'vellum', group: 'border',
        palette: 'pine', face: 'prata', art: 'glasshouse', study: 'garden', names: ['Eli', 'Rena'], day: '2027-09-05',
        shortDescription: 'Lembar transparan di depan rumah kaca bergaya Victoria.', keywords: 'istana hijau taman elegan',
    },
    {
        id: 'lilac-gate', name: 'Lilac Gate', category: 'Floral', layout: 'portal', group: 'border',
        palette: 'lilac', face: 'great', art: 'lilac', study: 'lilac', names: ['Julian', 'Aruna'], day: '2027-09-11',
        shortDescription: 'Gerbang bunga lilac membuka jalan ke taman.', keywords: 'ungu wisteria vintage',
    },
    {
        id: 'maple', name: 'Maple', category: 'Floral', layout: 'arch', group: 'frames',
        palette: 'wine', face: 'allura', art: 'maple', album: 'maple', names: ['Elo', 'Mira'], day: '2027-09-19',
        shortDescription: 'Foto lengkung dalam dedaunan maple musim gugur.', keywords: 'merah coklat arch',
    },
    {
        id: 'neige', name: 'Neige', category: 'Alam', layout: 'snow', group: 'castles',
        palette: 'ice', face: 'pinyon', art: 'neige', study: 'porcelain', names: ['Tara', 'Yuki'], day: '2027-09-25',
        shortDescription: 'Salju lembut jatuh di atas pegunungan dan pohon cemara.', keywords: 'winter biru es salju',
    },
    {
        id: 'petal-room', name: 'Petal Room', category: 'Floral', layout: 'window', group: 'frames',
        palette: 'rose', face: 'ballet', art: 'lilac', album: 'maple', alternateCover: true, names: ['Elio', 'Yuna'], day: '2027-10-03',
        shortDescription: 'Foto dalam jendela tinggi yang dibuka seperti daun pintu.', keywords: 'ungu kupu jendela bunga',
    },
    {
        id: 'heliotrope', name: 'Heliotrope', category: 'Floral', layout: 'crest', group: 'border',
        palette: 'iris', face: 'viaoda', art: 'crest', study: 'lilac', names: ['Rian', 'Vanya'], day: '2027-10-09',
        shortDescription: 'Bunga iris membingkai nama dalam kartus berukir.', keywords: 'lilac ungu anggrek vintage',
    },
    {
        id: 'dalila', name: 'Dalila', category: 'Floral', layout: 'scallop', group: 'frames',
        palette: 'sun', face: 'fraunces', art: 'daisy', album: 'indigo', alternateCover: true, names: ['Bimo', 'Cici'], day: '2027-10-17',
        shortDescription: 'Foto bertepi renda dan bunga daisy kuning.', keywords: 'romantis ceria pastel',
    },
    {
        id: 'kencana', name: 'Kencana', category: 'Adat', layout: 'temple', group: 'scenes',
        palette: 'bronze', face: 'viaoda', art: 'kencana', study: 'heritage', names: ['Jati', 'Kemuning'], day: '2027-10-23',
        shortDescription: 'Fajar di pelataran candi, ukiran gunungan dan kawanan burung.', keywords: 'jawa prambanan batik kuno candi',
    },
    {
        id: 'solena', name: 'Solena', category: 'Floral', layout: 'medallion', group: 'frames',
        palette: 'sun', face: 'allura', art: 'daisy', album: 'riviera', alternateCover: true, names: ['Ivan', 'Kalya'], day: '2027-10-31',
        shortDescription: 'Bingkai perangko dengan bunga mentega dan cahaya pesisir.', keywords: 'kuning bunga retro perangko',
    },
    {
        id: 'blok-m', name: 'Blok M', category: 'Editorial', layout: 'grid', group: 'letters',
        palette: 'slate', face: 'gilda', album: 'city', names: ['Glen', 'Cia'], day: '2027-11-06',
        shortDescription: 'Potret hitam putih berbingkai kotak-kotak kertas milimeter.', keywords: 'kota jalan grafik modern monokrom',
    },
    {
        id: 'padma', name: 'Padma', category: 'Ilustrasi', layout: 'meadow', group: 'scenes',
        palette: 'rose', face: 'paris', art: 'meadow', study: 'petal', names: ['Arya', 'Sinta'], day: '2027-11-14',
        shortDescription: 'Kupu-kupu di atas padang kosmos dan rumput merah muda.', keywords: 'kupu pastel pink romantis bunga',
    },
    {
        id: 'montagne', name: 'Montagne', category: 'Alam', layout: 'summit', group: 'frames',
        palette: 'pine', face: 'prata', art: 'puncak', album: 'hills', alternateCover: true, names: ['Zaki', 'Kezia'], day: '2027-11-20',
        shortDescription: 'Lengkung puncak bersalju dengan potret di sela pinus.', keywords: 'pegunungan hijau kabut alam',
    },
    {
        id: 'pasir-putih', name: 'Pasir Putih', category: 'Alam', layout: 'island', group: 'scenes',
        palette: 'sea', face: 'corinthia', art: 'pantai', study: 'water', names: ['Rama', 'Karina'], day: '2027-11-28',
        shortDescription: 'Rumah kayu di atas air dangkal, palem dan pasir putih.', keywords: 'tropis laut pantai resort bali',
    },
    {
        id: 'rosita', name: 'Rosita', category: 'Floral', layout: 'wave', group: 'border',
        palette: 'rosso', face: 'carattere', art: 'pita', study: 'dinner', names: ['Oka', 'Mita'], day: '2027-12-04',
        shortDescription: 'Pita merah tua yang berliku di antara bunga peony.', keywords: 'renda bunga merah anggur',
    },
    {
        id: 'purwa', name: 'Purwa', category: 'Adat', layout: 'shadow', group: 'scenes',
        palette: 'bronze', face: 'viaoda', art: 'wayang', study: 'heritage', names: ['Bagas', 'Sekar'], day: '2027-06-06',
        shortDescription: 'Dua tokoh wayang menghadap lembah berkabut di tanah Jawa.', keywords: 'solo wayang gunungan batik jawa',
    },
    {
        id: 'astra', name: 'Astra', category: 'Luxury', layout: 'castle', group: 'castles',
        palette: 'navy', face: 'great', art: 'astra-cover', study: 'celestial', names: ['Rey', 'Alina'], day: '2027-06-12',
        shortDescription: 'Istana bercahaya dan dua angsa di bawah langit penuh bintang.', keywords: 'dongeng malam kerajaan biru putri',
    },
    {
        id: 'rosetta', name: 'Rosetta', category: 'Floral', layout: 'blossom', group: 'posters',
        palette: 'wine', face: 'cinzel', art: 'maple', album: 'chemise', alternateCover: true, names: ['Adri', 'Salsa'], day: '2027-06-20',
        shortDescription: 'Daun merah menyibak potret dengan inisial berlapis.', keywords: 'mawar merah romantis sinema',
    },
    {
        id: 'azure-toile', name: 'Azure Toile', category: 'Klasik', layout: 'toile', group: 'border',
        palette: 'china', face: 'petit', art: 'toile', study: 'porcelain', names: ['Leonard', 'Clara'], day: '2027-06-26',
        shortDescription: 'Lanskap tinta biru di atas kain linen bergaya toile de Jouy.', keywords: 'klasik eropa porselen biru putih sketsa',
    },
    {
        id: 'niskala', name: 'Niskala', category: 'Alam', layout: 'reef', group: 'castles',
        palette: 'teal', face: 'italiana', art: 'niskala', study: 'sea', names: ['Sam', 'Marsha'], day: '2027-07-04',
        shortDescription: 'Dua pari manta melintasi karang keemasan di laut biru.', keywords: 'bawah air laut aquarium ikan biru',
    },
    {
        id: 'rimba', name: 'Rimba', category: 'Ilustrasi', layout: 'forest', group: 'castles',
        palette: 'forest', face: 'alex', art: 'rimba', study: 'woodland', names: ['Dimas', 'Freya'], day: '2027-07-10',
        shortDescription: 'Lentera, kunang-kunang dan rusa di dekat aliran sungai.', keywords: 'hutan dongeng malam hijau kunang',
    },
    {
        id: 'briar', name: 'Briar', category: 'Ilustrasi', layout: 'cottage', group: 'scenes',
        palette: 'sage', face: 'birth', art: 'cottage', study: 'woodland', names: ['Yusuf', 'Kirana'], day: '2027-07-18',
        shortDescription: 'Jalan ke pondok beratap jerami di kebun bunga liar.', keywords: 'buku cerita pondok rumput cottage',
    },
    {
        id: 'veranda', name: 'Veranda', category: 'Floral', layout: 'trellis', group: 'border',
        palette: 'sage', face: 'gilda', art: 'trellis', study: 'garden', names: ['Ilyas', 'Felia'], day: '2027-07-24',
        shortDescription: 'Gerbang besi putih bermandikan melati yang sedang mekar.', keywords: 'taman gerbang melati hijau klasik',
    },
    {
        id: 'bioskop', name: 'Bioskop', category: 'Editorial', layout: 'credits', group: 'posters',
        palette: 'sepia', face: 'prata', album: 'cinema', alternateCover: true, names: ['Edo', 'Alma'], day: '2027-08-01',
        shortDescription: 'Poster film dengan judul bersusun dan semburat cahaya hangat.', keywords: 'film malam sinema coklat klasik',
    },
    {
        id: 'opalin', name: 'Opalin', category: 'Floral', layout: 'pearl', group: 'frames',
        palette: 'lilac', face: 'wind', art: 'pearl', album: 'paper', names: ['Arsa', 'Celine'], day: '2027-08-07',
        shortDescription: 'Kilau mutiara, anggrek pastel dan potret studio dalam oval.', keywords: 'mutiara hologram ungu pastel',
    },
    {
        id: 'edisi-satu', name: 'Edisi Satu', category: 'Editorial', layout: 'magazine', group: 'posters',
        palette: 'slate', face: 'bodoni', album: 'matte', names: ['Vincent', 'Lara'], day: '2027-08-15',
        shortDescription: 'Sampul majalah monokrom dengan judul besar dan tanggal di sisi.', keywords: 'majalah fashion hitam putih minimalis',
    },
    {
        id: 'folio-antik', name: 'Folio', category: 'Klasik', layout: 'book', group: 'letters',
        palette: 'sepia', face: 'lora', album: 'library', names: ['Erik', 'Helena'], day: '2027-08-21',
        shortDescription: 'Sampul buku kulit dengan jendela lengkung dan tinta emas.', keywords: 'perpustakaan coklat antik',
    },
    {
        id: 'melati-sore', name: 'Melati Sore', category: 'Adat', layout: 'garland', group: 'frames',
        palette: 'rose', face: 'great', art: 'rosewood', album: 'sunda', names: ['Rangga', 'Ratih'], day: '2027-08-29',
        shortDescription: 'Potret pernikahan Sunda dalam lingkar bunga merah muda.', keywords: 'sunda siger kebaya adat pink',
    },
    {
        id: 'zaitun', name: 'Zaitun', category: 'Klasik', layout: 'olive', group: 'frames',
        palette: 'sage', face: 'cinzel', art: 'trellis', album: 'hijab', names: ['Hakim', 'Safa'], day: '2027-09-04',
        shortDescription: 'Lengkung gading dan ranting zaitun mengiringi potret pengantin.', keywords: 'hijab muslim islam daun putih',
    },
    {
        id: 'garis', name: 'Garis', category: 'Minimalis', layout: 'mat', group: 'letters',
        palette: 'linen', face: 'italiana', album: 'studio', alternateCover: true, names: ['Umar', 'Shana'], day: '2027-09-12',
        shortDescription: 'Satu foto, sepasang garis dan ruang putih yang lapang.', keywords: 'modern simple putih bersih',
    },
    {
        id: 'carmine', name: 'Carmine', category: 'Luxury', layout: 'alcove', group: 'frames',
        palette: 'wine', face: 'ballet', art: 'pita', album: 'palace', names: ['Ario', 'Anya'], day: '2027-09-18',
        shortDescription: 'Relung merah anggur berukir dan potret istana.', keywords: 'mewah emas merah arch',
    },
    {
        id: 'ranah', name: 'Ranah', category: 'Adat', layout: 'gadang', group: 'scenes',
        palette: 'rosso', face: 'viaoda', art: 'minang', study: 'minang', names: ['Fadli', 'Aisyah'], day: '2027-09-26',
        shortDescription: 'Rumah gadang dan ukiran Minang dalam tinta merah bata.', keywords: 'minang sumatra padang tradisional',
    },
    {
        id: 'pijar', name: 'Pijar', category: 'Editorial', layout: 'prism', group: 'posters',
        palette: 'grape', face: 'fraunces', album: 'night', names: ['Rio', 'Nisa'], day: '2027-10-02',
        shortDescription: 'Bias ungu dan merah muda di atas potret kota malam.', keywords: 'prisma warna modern neon',
    },
    {
        id: 'colombe', name: 'Colombe', category: 'Floral', layout: 'dove', group: 'frames',
        palette: 'rose', face: 'pinyon', art: 'meadow', album: 'ivory', alternateCover: true, names: ['Liam', 'Diandra'], day: '2027-10-10',
        shortDescription: 'Potret oval ditemani merpati dan bunga kosmos.', keywords: 'burung pink pastel romantis',
    },
    {
        id: 'midnight-ball', name: 'Midnight Ball', category: 'Luxury', layout: 'deco', group: 'frames',
        palette: 'onyx', face: 'cinzel', art: 'onyx', album: 'chemise', names: ['Reza', 'Naomi'], day: '2027-10-16',
        shortDescription: 'Batu pualam hitam dan garis geometris emas membingkai foto.', keywords: 'art deco hitam emas pesta',
    },
    {
        id: 'aprikot', name: 'Aprikot', category: 'Floral', layout: 'daffodil', group: 'scenes',
        palette: 'peach', face: 'play', art: 'peach', study: 'petal', names: ['Nanda', 'Putri'], day: '2027-10-24',
        shortDescription: 'Daffodil, bunga persik dan sapuan cat air warna aprikot.', keywords: 'peach kuning oranye lembut',
    },
    {
        id: 'marina-oro', name: 'Marina Oro', category: 'Luxury', layout: 'fan', group: 'border',
        palette: 'china', face: 'prata', art: 'marble', study: 'porcelain', names: ['Yoga', 'Ivana'], day: '2027-10-30',
        shortDescription: 'Kipas emas geometris pada urat pualam putih dan biru.', keywords: 'art deco marmer biru emas',
    },
    {
        id: 'halaman', name: 'Halaman', category: 'Minimalis', layout: 'fade', group: 'letters',
        palette: 'linen', face: 'allura', album: 'silk', alternateCover: true, names: ['Ben', 'Irma'], day: '2027-11-07',
        shortDescription: 'Potret studio memudar perlahan ke kertas berwarna gading.', keywords: 'putih gradasi natural simple',
    },
    {
        id: 'potongan-hari', name: 'Potongan Hari', category: 'Editorial', layout: 'tear', group: 'letters',
        palette: 'linen', face: 'carattere', album: 'urban', names: ['Dito', 'Yola'], day: '2027-11-13',
        shortDescription: 'Kertas sobek bertumpuk dengan cap tanggal dan potret jalanan.', keywords: 'kolase kertas retro hitam putih',
    },
    {
        id: 'kelabu', name: 'Kelabu', category: 'Editorial', layout: 'grain', group: 'posters',
        palette: 'slate', face: 'wind', album: 'hills', alternateCover: true, names: ['Damar', 'Malika'], day: '2027-11-21',
        shortDescription: 'Tulisan tangan di atas film berbutir dengan bayang kelabu.', keywords: 'analog slate abu fotografi',
    },
    {
        id: 'serambi', name: 'Serambi', category: 'Luxury', layout: 'mihrab', group: 'frames',
        palette: 'sand', face: 'viaoda', art: 'arabesque', album: 'porch', names: ['Rafi', 'Alika'], day: '2027-11-27',
        shortDescription: 'Potret di bawah lengkung istana dengan pola bintang delapan.', keywords: 'muslim islami arab hijab krem akbar',
    },
    {
        id: 'sinar', name: 'Sinar', category: 'Alam', layout: 'flare', group: 'posters',
        palette: 'peach', face: 'birth', album: 'sunset', names: ['Jevan', 'Nadine'], day: '2027-12-05',
        shortDescription: 'Matahari senja dan potret pantai berwarna madu.', keywords: 'sunset laut jingga pantai sore',
    },
    {
        id: 'elips', name: 'Elips', category: 'Minimalis', layout: 'sketch', group: 'frames',
        palette: 'linen', face: 'alex', album: 'sitting', alternateCover: true, names: ['Kevin', 'Lia'], day: '2027-06-05',
        shortDescription: 'Garis oval yang digambar tangan di atas kertas putih.', keywords: 'sketsa tinta sederhana simple',
    },
    {
        id: 'falak', name: 'Falak', category: 'Luxury', layout: 'celestial', group: 'frames',
        palette: 'navy', face: 'cinzel', art: 'falak', album: 'porch', alternateCover: true, names: ['Ihsan', 'Humaira'], day: '2027-06-13',
        shortDescription: 'Sabit bulan dan sulur emas membingkai pasangan di langit biru malam.', keywords: 'islami hijab muslim bulan bintang',
    },
    {
        id: 'sahara', name: 'Sahara', category: 'Klasik', layout: 'sandstone', group: 'frames',
        palette: 'sand', face: 'gilda', album: 'palace', alternateCover: true, names: ['Hafiz', 'Tasya'], day: '2027-06-19',
        shortDescription: 'Sepasang lengkung berlapis dan foto berlatar batu pasir.', keywords: 'coklat pasir krem elegan klasik',
    },
    {
        id: 'beatrice', name: 'Beatrice', category: 'Klasik', layout: 'cameo-line', group: 'frames',
        palette: 'linen', face: 'bodoni', album: 'volga', names: ['Tio', 'Beata'], day: '2027-06-27',
        shortDescription: 'Oval ramping, untaian manik dan garis halus di atas gading.', keywords: 'putih oval klasik art deco',
    },
    {
        id: 'berdua', name: 'Berdua', category: 'Ilustrasi', layout: 'storybook', group: 'scenes',
        palette: 'rose', face: 'play', art: 'kartun', study: 'comic', names: ['Adit', 'Rara'], day: '2027-07-03',
        shortDescription: 'Pengantin bergandengan tangan dalam ilustrasi taman merah muda.', keywords: 'kartun lucu karakter pink',
    },
    {
        id: 'alba-oro', name: 'Alba Oro', category: 'Minimalis', layout: 'foil', group: 'border',
        palette: 'sand', face: 'ballet', art: 'ivory', study: 'garden', names: ['Zayn', 'Dinda'], day: '2027-07-11',
        shortDescription: 'Emas tipis di atas batu pualam dengan nama kaligrafi.', keywords: 'marmer emas putih minimal elegan',
    },
    {
        id: 'hanami', name: 'Hanami', category: 'Floral', layout: 'sakura', group: 'frames',
        palette: 'rose', face: 'paris', art: 'sakura', album: 'paper', alternateCover: true, names: ['Hiro', 'Nami'], day: '2027-07-17',
        shortDescription: 'Bunga sakura gugur di sekeliling foto dalam bingkai emas.', keywords: 'putri jepang pink musim semi',
    },
    {
        id: 'jam-biru', name: 'Jam Biru', category: 'Editorial', layout: 'indigo', group: 'letters',
        palette: 'navy', face: 'corinthia', album: 'night', alternateCover: true, names: ['Arga', 'Vivi'], day: '2027-07-25',
        shortDescription: 'Robekan kertas biru tua membingkai foto setelah matahari tenggelam.', keywords: 'malam indigo biru kolase',
    },
    {
        id: 'frame-35', name: 'Frame 35', category: 'Editorial', layout: 'film', group: 'letters',
        palette: 'onyx', face: 'lora', album: 'cinema', names: ['Fajar', 'Citra'], day: '2027-07-31',
        shortDescription: 'Dua adegan dari satu rol film dengan bingkai negatif.', keywords: 'analog film hitam bioskop',
    },
    {
        id: 'airmail', name: 'Airmail', category: 'Editorial', layout: 'letterpress', group: 'suite',
        palette: 'linen', face: 'upright', album: 'lagoon', names: ['Dirga', 'Aurelia'], day: '2027-07-04',
        shortDescription: 'Amplop gading dengan potret laut dan lipatan yang membuka.', keywords: 'surat amplop biru lipat foto',
    },
    {
        id: 'rossa-luce', name: 'Rossa Luce', category: 'Luxury', layout: 'rose-arch', group: 'court',
        palette: 'linen', face: 'moontime', art: 'ruby', album: 'vows', alternateCover: true, names: ['Dennis', 'Celine'], day: '2027-07-10',
        shortDescription: 'Mawar rubi, lengkung mutiara dan potret yang memudar ke putih.', keywords: 'putih merah mawar klasik',
    },
    {
        id: 'cabaret', name: 'Cabaret', category: 'Luxury', layout: 'rose-noir', group: 'court',
        palette: 'black', face: 'ballet', art: 'gala', album: 'ballroom', alternateCover: true, names: ['Andre', 'Clarissa'], day: '2027-07-18',
        shortDescription: 'Potret bergaya panggung dalam oval hitam dengan mawar merah.', keywords: 'hitam emas formal pesta',
    },
    {
        id: 'prameswari', name: 'Prameswari', category: 'Adat', layout: 'court', group: 'court',
        palette: 'bronze', face: 'garamond', art: 'pendopo', album: 'joglo', names: ['Satya', 'Ajeng'], day: '2027-07-24',
        shortDescription: 'Atap joglo dan ornamen biru membingkai foto adat Jawa.', keywords: 'surakarta solo pengantin jawa tradisi',
    },
    {
        id: 'eden', name: 'Eden', category: 'Floral', layout: 'florist', group: 'court',
        palette: 'sage', face: 'infant', art: 'botanica', album: 'garden', names: ['Rendi', 'Aura'], day: '2027-08-01',
        shortDescription: 'Oval pastel dan bunga taman di atas hijau botani.', keywords: 'hijau mawar garden',
    },
    {
        id: 'perla', name: 'Perla', category: 'Klasik', layout: 'beads', group: 'suite',
        palette: 'linen', face: 'moontime', art: 'pearl', album: 'ballroom', names: ['Oscar', 'Livy'], day: '2027-08-07',
        shortDescription: 'Rangkaian manik putih mengelilingi dua potret pesta.', keywords: 'mutiara putih pesta',
    },
    {
        id: 'berpapasan', name: 'Berpapasan', category: 'Editorial', layout: 'double', group: 'gallery',
        palette: 'slate', face: 'prata', album: 'vows', names: ['Reno', 'Aline'], day: '2027-08-15',
        shortDescription: 'Dua sudut pandang seperti potongan adegan film.', keywords: 'potongan foto layar sinematik',
    },
    {
        id: 'harian', name: 'Harian', category: 'Editorial', layout: 'daily', group: 'gallery',
        palette: 'sand', face: 'garamond', album: 'library', alternateCover: true, names: ['Omar', 'Sila'], day: '2027-08-21',
        shortDescription: 'Masthead ala koran, inisial besar dan kertas warna kopi.', keywords: 'berita koran majalah vintage',
    },
    {
        id: 'house-of-two', name: 'House of Two', category: 'Editorial', layout: 'runway', group: 'gallery',
        palette: 'black', face: 'bodoni', album: 'mode', names: ['Deon', 'Yeri'], day: '2027-08-29',
        shortDescription: 'Paduan hitam putih dan kacamata gelap bergaya runway.', keywords: 'fashion minimalis hitam putih',
    },
    {
        id: 'lembar-kota', name: 'Lembar Kota', category: 'Minimalis', layout: 'news', group: 'gallery',
        palette: 'linen', face: 'enca', album: 'city', alternateCover: true, names: ['Gilang', 'Anna'], day: '2027-09-04',
        shortDescription: 'Potret lebar dan cetakan tebal seperti halaman koran.', keywords: 'koran tipografi putih kota',
    },
    {
        id: 'giada', name: 'Giada', category: 'Floral', layout: 'jade', group: 'court',
        palette: 'emerald', face: 'infant', art: 'botanica', album: 'silk', names: ['Alwin', 'Nabila'], day: '2027-09-12',
        shortDescription: 'Putih melati dan hijau zamrud dengan inisial senada.', keywords: 'hijau bunga putih',
    },
    {
        id: 'semburat', name: 'Semburat', category: 'Minimalis', layout: 'mist', group: 'suite',
        palette: 'linen', face: 'carattere', album: 'sitting', names: ['Gibran', 'Dewi'], day: '2027-09-18',
        shortDescription: 'Foto di bangku taman dan kaligrafi tipis di antara bayangan lembut.', keywords: 'romantis terang duduk studio',
    },
    {
        id: 'pop-date', name: 'Pop Date', category: 'Editorial', layout: 'concert', group: 'gallery',
        palette: 'cobalt', face: 'outfit', album: 'pop', names: ['Igo', 'Kayla'], day: '2027-09-26',
        shortDescription: 'Merah dan biru dengan angka tanggal besar bergaya poster konser.', keywords: 'warna modern tebal konser',
    },
    {
        id: 'seruni-langit', name: 'Seruni Langit', category: 'Floral', layout: 'sky', group: 'court',
        palette: 'ice', face: 'estonia', art: 'sky', album: 'garden', alternateCover: true, names: ['David', 'Selvi'], day: '2027-10-02',
        shortDescription: 'Bingkai awan dan seruni biru di sekeliling foto taman.', keywords: 'bunga biru muda pastel',
    },
    {
        id: 'hortensia', name: 'Hortensia', category: 'Floral', layout: 'wreath', group: 'court',
        palette: 'sage', face: 'garamond', art: 'hydra', album: 'orchard', alternateCover: true, names: ['Rizal', 'Elma'], day: '2027-10-10',
        shortDescription: 'Karangan hydrangea mengitari potret kebun yang bundar.', keywords: 'hijau pastel bunga',
    },
    {
        id: 'aksen', name: 'Aksen', category: 'Minimalis', layout: 'black-type', group: 'suite',
        palette: 'linen', face: 'italiana', album: 'silk', alternateCover: true, names: ['Vito', 'Uma'], day: '2027-10-16',
        shortDescription: 'Inisial hitam bertumpuk di atas foto warna kapur.', keywords: 'modern monogram hitam',
    },
    {
        id: 'kontras', name: 'Kontras', category: 'Editorial', layout: 'white-type', group: 'suite',
        palette: 'black', face: 'italiana', album: 'chemise', alternateCover: true, names: ['Faris', 'Anet'], day: '2027-10-24',
        shortDescription: 'Inisial putih dengan cahaya lampu studio di atas hitam.', keywords: 'minimalis monogram fashion',
    },
    {
        id: 'haluan', name: 'Haluan', category: 'Klasik', layout: 'caption', group: 'suite',
        palette: 'slate', face: 'gilda', album: 'matte', alternateCover: true, names: ['Erwin', 'Della'], day: '2027-10-30',
        shortDescription: 'Keterangan kecil dan lambang nama di atas foto monokrom.', keywords: 'inisial putih hitam elegan',
    },
    {
        id: 'merak-langit', name: 'Merak Langit', category: 'Floral', layout: 'blue-bird', group: 'court',
        palette: 'china', face: 'infant', art: 'peacock', album: 'sumedang', names: ['Ramdan', 'Amira'], day: '2027-11-07',
        shortDescription: 'Merak biru dan taman cat air membingkai gerbang berinisial.', keywords: 'gerbang biru merak adat sunda',
    },
    {
        id: 'merak-senja', name: 'Merak Senja', category: 'Floral', layout: 'pink-bird', group: 'court',
        palette: 'rose', face: 'prata', art: 'dahlia', album: 'jasmine', names: ['Ravel', 'Tia'], day: '2027-11-13',
        shortDescription: 'Gerbang merah muda dan taman dahlia menemani foto.', keywords: 'merak pink gerbang bunga',
    },
    {
        id: 'veloce', name: 'Veloce', category: 'Editorial', layout: 'road', group: 'gallery',
        palette: 'onyx', face: 'viaoda', album: 'road', names: ['Ian', 'Ghea'], day: '2027-11-21',
        shortDescription: 'Mobil klasik beratap terbuka dan aksen merah bergaya poster perjalanan.', keywords: 'mobil merah otomotif roadtrip',
    },
    {
        id: 'agave', name: 'Agave', category: 'Alam', layout: 'jungle', group: 'court',
        palette: 'pine', face: 'gilda', art: 'palm', album: 'garden', alternateCover: true, names: ['Pandu', 'Asri'], day: '2027-11-27',
        shortDescription: 'Lengkung hijau gelap di antara anggrek dan palem.', keywords: 'tropis hijau tanaman minimal',
    },
    {
        id: 'hong-lan', name: 'Hóng Lán', category: 'Adat', layout: 'crimson', group: 'court',
        palette: 'scarlet', face: 'cinzel', art: 'lucky', album: 'red', names: ['Edric', 'Livia'], day: '2027-12-05',
        shortDescription: 'Lentera merah, awan emas dan foto bergaya Tionghoa.', keywords: 'lampion chinese sangjit tionghoa oriental',
    },
    {
        id: 'bara', name: 'Bara', category: 'Luxury', layout: 'emblem', group: 'court',
        palette: 'sepia', face: 'infant', art: 'gala', album: 'cinema', alternateCover: true, names: ['Iqbal', 'Anjani'], day: '2027-07-03',
        shortDescription: 'Ornamen emas dan potret bercahaya di atas latar warna kopi.', keywords: 'hitam emas gelap',
    },
    {
        id: 'kelana-daun', name: 'Kelana Daun', category: 'Alam', layout: 'cutout', group: 'court',
        palette: 'sage', face: 'petit', art: 'palm', album: 'indigo', names: ['Naufal', 'Raisa'], day: '2027-07-11',
        shortDescription: 'Lengkung daun zaitun dan pasangan berhijab di atas kertas gading.', keywords: 'islami muslim hijab daun hijau',
    },
    {
        id: 'purisari', name: 'Purisari', category: 'Adat', layout: 'balinese', group: 'court',
        palette: 'bronze', face: 'italiana', album: 'bali', names: ['Made', 'Ayu'], day: '2027-07-17',
        shortDescription: 'Upacara Bali dengan potret layar penuh di antara ukiran batu.', keywords: 'bali tradisional nusantara',
    },
    {
        id: 'biru-embun', name: 'Biru Embun', category: 'Floral', layout: 'corners', group: 'court',
        palette: 'ice', face: 'viaoda', art: 'sky', album: 'satin', alternateCover: true, names: ['Nadim', 'Aulia'], day: '2027-07-25',
        shortDescription: 'Biru dan perak di sudut kertas dengan judul asimetris.', keywords: 'bunga biru salju',
    },
    {
        id: 'cahaya-akhir', name: 'Cahaya Akhir', category: 'Editorial', layout: 'sunbeam', group: 'gallery',
        palette: 'sepia', face: 'prata', album: 'candle', names: ['Arka', 'Rosa'], day: '2027-07-31',
        shortDescription: 'Cahaya dari samping dan nama yang tersusun di tepi foto.', keywords: 'coklat gelap bayangan dramatis',
    },
    {
        id: 'taru', name: 'Taru', category: 'Klasik', layout: 'pastel', group: 'suite',
        palette: 'lilac', face: 'infant', art: 'abstract', album: 'sitting', alternateCover: true, names: ['Chandra', 'Rani'], day: '2027-08-08',
        shortDescription: 'Cetakan studio dalam bingkai persegi lembut warna lavender.', keywords: 'lilac pink ungu pastel',
    },
    {
        id: 'kembang-teh', name: 'Kembang Teh', category: 'Adat', layout: 'emerald', group: 'gallery',
        palette: 'forest', face: 'alex', album: 'batik', names: ['Agung', 'Citra'], day: '2027-08-14',
        shortDescription: 'Potret berkebaya dan batik dalam album hijau yang terbuka seperti lembar kontak.', keywords: 'batik jawa kebaya hijau foto',
    },
    {
        id: 'milieu', name: 'Milieu', category: 'Editorial', layout: 'quiet', group: 'gallery',
        palette: 'slate', face: 'moontime', album: 'urban', alternateCover: true, names: ['Johan', 'Feli'], day: '2027-08-22',
        shortDescription: 'Tulisan tangan putih dengan dua garis pada foto kota.', keywords: 'abu hitam modern',
    },
    {
        id: 'sinema-kota', name: 'Sinema Kota', category: 'Editorial', layout: 'strip', group: 'gallery',
        palette: 'onyx', face: 'alex', album: 'ballroom', alternateCover: true, names: ['Ryo', 'Lola'], day: '2027-08-28',
        shortDescription: 'Tiga bingkai film melintang di atas kertas gelap.', keywords: 'film analog hitam foto kolase',
    },
    {
        id: 'persik', name: 'Persik', category: 'Klasik', layout: 'soft-book', group: 'suite',
        palette: 'peach', face: 'carattere', album: 'studio', names: ['Dane', 'Rossa'], day: '2027-09-05',
        shortDescription: 'Buku foto warna persik dengan dua cetakan putih.', keywords: 'album pastel peach kolase',
    },
    {
        id: 'dusk', name: 'Dusk', category: 'Alam', layout: 'paper-sun', group: 'suite',
        palette: 'sand', face: 'garamond', album: 'dusk', names: ['Noel', 'Kania'], day: '2027-09-11',
        shortDescription: 'Pemandangan pantai pada kartu bersudut lengkung.', keywords: 'senja pasir sunset',
    },
    {
        id: 'pualam', name: 'Pualam', category: 'Minimalis', layout: 'stone', group: 'suite',
        palette: 'sand', face: 'italiana', art: 'ivory', album: 'satin', names: ['Ferdi', 'Karen'], day: '2027-09-19',
        shortDescription: 'Nama berinisial tipis dan potret pada lempeng pualam.', keywords: 'marmer putih emas',
    },
    {
        id: 'madera', name: 'Madera', category: 'Klasik', layout: 'botany', group: 'court',
        palette: 'sepia', face: 'corinthia', art: 'twigs', album: 'tea', alternateCover: true, names: ['Aris', 'Ria'], day: '2027-09-25',
        shortDescription: 'Daun kering dan lengkung cokelat tua untuk foto tradisional.', keywords: 'daun bumi hangat kayu',
    },
    {
        id: 'malam-laut', name: 'Malam Laut', category: 'Klasik', layout: 'twilight', group: 'court',
        palette: 'navy', face: 'pinyon', art: 'delft', album: 'palace', alternateCover: true, names: ['Aren', 'Louisa'], day: '2027-10-03',
        shortDescription: 'Tinta biru malam dengan ukiran putih dan potret berkubah.', keywords: 'navy sulur daun',
    },
    {
        id: 'juliet', name: 'Juliet', category: 'Floral', layout: 'rose-light', group: 'gallery',
        palette: 'wine', face: 'moontime', album: 'ruby', names: ['Marco', 'Julia'], day: '2027-10-09',
        shortDescription: 'Potret di bawah pepohonan dengan bingkai mawar dan kaligrafi putih.', keywords: 'merah roses romantis',
    },
    {
        id: 'sage-house', name: 'Sage House', category: 'Minimalis', layout: 'terrace', group: 'suite',
        palette: 'sage', face: 'prata', art: 'sprig', album: 'ivory', names: ['Aziz', 'Qiana'], day: '2027-10-17',
        shortDescription: 'Ranting sage di tepi lengkung putih dengan bingkai tipis.', keywords: 'hijab daun hijau minimal putih',
    },
    {
        id: 'pasir-senja', name: 'Pasir Senja', category: 'Alam', layout: 'quartz', group: 'suite',
        palette: 'peach', face: 'estonia', art: 'abstract', album: 'dusk', alternateCover: true, names: ['Mika', 'Anisa'], day: '2027-10-23',
        shortDescription: 'Potret senja di atas kertas dengan sapuan terakota.', keywords: 'coklat krem abstrak pastel',
    },
    {
        id: 'benang', name: 'Benang', category: 'Minimalis', layout: 'ribbon-strip', group: 'gallery',
        palette: 'linen', face: 'infant', album: 'studio', alternateCover: true, names: ['Arman', 'Stella'], day: '2027-10-31',
        shortDescription: 'Jajaran cetakan kecil di tepi foto berlatar putih.', keywords: 'kolase album bersih putih',
    },
    {
        id: 'embun-malam', name: 'Embun Malam', category: 'Luxury', layout: 'gallery', group: 'gallery',
        palette: 'onyx', face: 'cinzel', album: 'tea', names: ['Rendra', 'Vanessa'], day: '2027-11-06',
        shortDescription: 'Galeri gelap dengan potret utama dan monogram emas.', keywords: 'emas coklat gelap pesta',
    },
    {
        id: 'rosemilk', name: 'Rosemilk', category: 'Ilustrasi', layout: 'blush-note', group: 'type',
        palette: 'peach', face: 'carattere', art: 'blush', study: 'figures', names: ['Ardi', 'Marwa'], day: '2027-11-14',
        shortDescription: 'Tulisan tangan di atas sapuan mawar dan ilustrasi mempelai.', keywords: 'kartun hijab pink cat air',
    },
    {
        id: 'dua-huruf', name: 'Dua Huruf', category: 'Minimalis', layout: 'pure-mark', group: 'type',
        palette: 'black', face: 'italiana', art: 'noctis', study: 'moonlit', names: ['Felix', 'Wina'], day: '2027-11-20',
        shortDescription: 'Monogram perak dan sepasang pengantin di taman bermandikan cahaya bulan.', keywords: 'hitam putih inisial monogram modern dua kata bulan perak taman malam',
    },
    {
        id: 'lentera-emas', name: 'Lentera Emas', category: 'Luxury', layout: 'sable', group: 'type',
        palette: 'onyx', face: 'infant', art: 'ambre', study: 'gilt', names: ['Reihan', 'Salma'], day: '2027-11-28',
        shortDescription: 'Seberkas cahaya emas jatuh ke atas nama di ruangan gelap.', keywords: 'mewah emas hitam gelap elegan',
    },
    {
        id: 'kebun-kita', name: 'Kebun Kita', category: 'Ilustrasi', layout: 'sage-pair', group: 'drawing',
        palette: 'pine', face: 'garamond', art: 'sage-pair', study: 'sage', names: ['Ali', 'Syifa'], day: '2027-12-04',
        shortDescription: 'Pasangan berhijab di bawah ranting hijau dan daun kering.', keywords: 'muslim kartun islami hijab daun',
    },
    {
        id: 'embun-biru', name: 'Embun Biru', category: 'Floral', layout: 'hydrangea', group: 'type',
        palette: 'ice', face: 'viaoda', art: 'sky', study: 'porcelain', names: ['Benji', 'Sandra'], day: '2027-07-04',
        shortDescription: 'Judul rata kanan di dalam kelopak hydrangea biru.', keywords: 'biru pastel bunga minimal',
    },
    {
        id: 'taman-ungu', name: 'Taman Ungu', category: 'Ilustrasi', layout: 'lilac-pair', group: 'drawing',
        palette: 'lilac', face: 'infant', art: 'lilac-pair', study: 'figures', names: ['Rasyid', 'Salwa'], day: '2027-07-10',
        shortDescription: 'Ilustrasi pengantin di bawah lengkung bunga ungu muda.', keywords: 'kartun hijab lavender ungu',
    },
    {
        id: 'aurum', name: 'Aurum', category: 'Minimalis', layout: 'gilt-mark', group: 'type',
        palette: 'sand', face: 'cinzel', art: 'pearl-white', study: 'linework', names: ['Bian', 'Tiara'], day: '2027-07-18',
        shortDescription: 'Monogram emas dan dua bidang warna di atas kertas serat.', keywords: 'inisial monogram emas putih',
    },
    {
        id: 'kopi-susu', name: 'Kopi Susu', category: 'Ilustrasi', layout: 'warm-pair', group: 'drawing',
        palette: 'sepia', face: 'corinthia', art: 'warm-pair', study: 'dates', names: ['Danu', 'Kila'], day: '2027-07-24',
        shortDescription: 'Gambar pasangan di dalam jendela warna cokelat kopi.', keywords: 'kartun coklat daun hijab',
    },
    {
        id: 'langit-kita', name: 'Langit Kita', category: 'Ilustrasi', layout: 'blue-pair', group: 'drawing',
        palette: 'navy', face: 'pinyon', art: 'blue-pair', study: 'blue', names: ['Karim', 'Rahma'], day: '2027-08-01',
        shortDescription: 'Pasangan berbusana putih di bawah rasi bintang.', keywords: 'muslim kartun hijab biru',
    },
    {
        id: 'seikat', name: 'Seikat', category: 'Ilustrasi', layout: 'white-pair', group: 'drawing',
        palette: 'sage', face: 'great', art: 'white-pair', study: 'sage', names: ['Wahyu', 'Hani'], day: '2027-08-07',
        shortDescription: 'Sepasang pengantin dengan buket di lorong daun sage.', keywords: 'hijab kartun daun hijau putih',
    },
    ...premiumLooks,
];

const byId = new Map(studioLooks.map(look => [look.id, look]));
export const studioLook = id => byId.get(id);
export const studioHighlights = ['astra', 'mayura', 'airmail', 'opera-rossa', 'dua-huruf', 'pendar-jawa', 'kanigara', 'chateau-violette', 'aurum-elegant', 'linen-noir', 'tavola', 'bahtera-bintang', ...ragamIds];
export const twoPrints = look => ['prints', 'film', 'tear', 'letterpress', 'beads', 'double', 'soft-book', 'strip', 'ribbon-strip', 'gallery'].includes(look?.layout);

const palettes = {
    'olive-gold': ['#f8f3e7', '#303b28', '#7d5a23', '#213328'],
    teak: ['#30201b', '#fff1d7', '#edc077', '#241612'],
    lavender: ['#f9f2f8', '#493153', '#805981', '#45234b'],
    'night-sea': ['#07253b', '#fff2ce', '#f7c77a', '#041a2c'],
    champagne: ['#fffff0', '#3e2723', '#835c28', '#482921'],
    cotton: ['#f6f4ef', '#1b1b19', '#625348', '#181715'],
    black: ['#080808', '#fffefa', '#dfdfd8', '#0b0a09'],
    emerald: ['#073c2b', '#f7f1df', '#e3c993', '#153c2a'],
    cobalt: ['#101f83', '#fffaf2', '#ffdf7d', '#142473'],
    scarlet: ['#810e12', '#fff1ce', '#ffcd7e', '#790f14'],
    wine: ['#450f1e', '#fff0d4', '#efcc92', '#431021'],
    sage: ['#f4f1e5', '#304031', '#566338', '#394c34'],
    rosso: ['#fff1dc', '#701a22', '#922824', '#841d24'],
    rose: ['#fff1e7', '#5d2736', '#8b3e53', '#702c3c'],
    copper: ['#241810', '#fce9bd', '#eab779', '#302017'],
    pine: ['#f1f2e8', '#193e32', '#365f4a', '#233e30'],
    lapis: ['#101d35', '#ffebc2', '#eec38a', '#711c23'],
    iris: ['#f5f0f4', '#423456', '#684e79', '#493754'],
    sea: ['#f8f4e8', '#133c53', '#265f78', '#194460'],
    lilac: ['#f8f2f7', '#493357', '#704f80', '#593961'],
    ice: ['#eff6fe', '#293d5a', '#415d80', '#324964'],
    sun: ['#fff5d5', '#583d11', '#79500a', '#64501d'],
    bronze: ['#fbebcf', '#47270f', '#7f5123', '#4c2d1c'],
    slate: ['#f2f2ef', '#23242a', '#414451', '#202128'],
    navy: ['#0d1b32', '#fff2d0', '#f5cb8b', '#142744'],
    china: ['#f6f5ed', '#14376a', '#2f527c', '#193866'],
    teal: ['#053033', '#e7f8ef', '#f1cf89', '#073c46'],
    forest: ['#062f20', '#f9edcb', '#f5cf76', '#183c27'],
    sepia: ['#35211b', '#ffefda', '#edc793', '#3d2116'],
    linen: ['#fbf8f1', '#2d2925', '#695341', '#372b23'],
    grape: ['#24132b', '#fae6fc', '#ffb6cf', '#361432'],
    onyx: ['#191916', '#fff1db', '#e8c793', '#24211c'],
    peach: ['#fff1e6', '#5c2c23', '#8b4532', '#723424'],
    sand: ['#f7efdf', '#51361e', '#795329', '#533925'],
};
const lettering = {
    playfair: 'Playfair Display',
    italian: 'Italianno',
    infant: 'Cormorant Infant',
    garamond: 'Cormorant Garamond',
    outfit: 'Outfit',
    estonia: 'Estonia',
    moontime: 'Mrs Saint Delafield',
    enca: 'Encode Sans Condensed',
    upright: 'Cormorant Upright',
    ballet: 'Ballet',
    alex: 'Alex Brush',
    corinthia: 'Corinthia',
    viaoda: 'Viaoda Libre',
    cinzel: 'Cinzel',
    great: 'Great Vibes',
    wind: 'WindSong',
    birth: 'Birthstone',
    allura: 'Allura',
    prata: 'Prata',
    fraunces: 'Fraunces',
    paris: 'Parisienne',
    gilda: 'Gilda Display',
    petit: 'Petit Formal Script',
    lora: 'Lora',
    play: 'Playball',
    carattere: 'Carattere',
    pinyon: 'Pinyon Script',
    italiana: 'Italiana',
    bodoni: 'Bodoni Moda',
};
const scriptFaces = new Set(['italian', 'moontime', 'estonia', 'alex', 'allura', 'ballet', 'birth', 'carattere', 'corinthia', 'great', 'paris', 'petit', 'pinyon', 'play', 'wind']);

export function studioColors(look) {
    const [paper, ink, accent, deep] = palettes[look.palette];
    return { paper, ink, accent, deep };
}

// CSS variables inherit in the cover, the desktop scene and the editable chapters.
// There is deliberately no URL or user-supplied CSS in the palette.
export function studioAttributes(id) {
    const look = studioLook(id);
    if (!look) return {};
    const { paper, ink, accent, deep } = studioColors(look);
    const { face, group, layout } = look;
    const type = scriptFaces.has(face) ? 'script' : 'serif';
    const body = look.body || {
        gallery: 'Outfit', suite: 'Cormorant Garamond', court: 'Cormorant Infant', type: 'Outfit', drawing: 'Lora',
        castles: 'Cambo', frames: 'Baskervville', letters: 'Lora',
        posters: 'Cambo', border: 'Baskervville', scenes: 'Cambo',
    }[group];
    return {
        'data-studio': layout, 'data-family': group, 'data-lettering': type, 'data-face': face,
        'data-palette': look.palette, 'data-illustrated': !look.album || undefined,
        style: {
            '--ed-paper': paper, '--ed-ink': ink, '--ed-accent': accent, '--ed-deep': deep,
            '--ed-text': "'ED " + body + "', Georgia, serif",
            '--ed-display': "'ED " + lettering[face] + "', Georgia, serif",
            '--ed-small': look.small ? "'ED " + look.small + "', Georgia, serif"
                : ['gallery', 'type'].includes(group) ? "'ED Outfit', Arial, sans-serif" : group === 'posters' ? "'ED Gilda Display', Georgia, serif" : "'ED Cambo', Georgia, serif",
        },
    };
}

// Only internal catalog IDs form file paths. Never derive filenames from a query.
export function studioFile(look, role) {
    if (role === 'art' || (role === 'cover' && !look.album)) return 'art/' + look.art;
    if (look.album) {
        // A session can share portraits while each design opens on its own photograph.
        const file = role === 'cover' && look.alternateCover ? 'cover-' + look.id : role;
        return 'albums/' + look.album + '/' + file;
    }
    if (role === 'scene') return 'views/' + look.art;
    return 'studies/' + look.study + '/' + role;
}

export function studioImage(look, role, root, small = false) {
    if (isRagam(look.id) && root === '/assets/try/studio') {
        return '/assets/try/' + look.id + (small ? '/cover.webp' : '/hero.webp');
    }
    return root + (small ? '/thumb/' : '/') + studioFile(look, role) + '.webp';
}
