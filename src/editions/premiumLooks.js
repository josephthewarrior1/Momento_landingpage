import { ragamLooks } from './ragam.js';

// Shared by Momento's homepage, invitations and price resolver. The server
// always resolves the tier by design ID, never by a flag from a customer.
export const premiumLooks = [
    {
        id: 'mayura', name: 'Mayura', category: 'Alam', layout: 'riad', palette: 'olive-gold',
        face: 'italian', body: 'Lora', small: 'Marcellus', art: 'mayura', study: 'mayura',
        names: ['Rayyan', 'Salma'], day: '2027-10-23',
        shortDescription: 'Lengkung batu berukir menghadap taman merak, kolam teratai dan mawar putih.',
        keywords: 'tropis istana maroko zamrud hijau merak riad islami air mancur',
    },
    {
        id: 'pendar-jawa', name: 'Pendar Jawa', category: 'Adat', layout: 'joglo', palette: 'teak',
        face: 'pinyon', body: 'Lora', small: 'Cinzel', art: 'pendar-jawa', study: 'pendar-jawa',
        names: ['Banyu', 'Ratih'], day: '2027-11-06',
        shortDescription: 'Lentera di tangga pendopo menyala saat gerbang ukir Jawa terbuka.',
        keywords: 'joglo jawa solo jogja yogyakarta senja melati gebyok adat cokelat emas lampu',
    },
    {
        id: 'chateau-violette', name: 'Château Violette', category: 'Floral', layout: 'provence', palette: 'lavender',
        face: 'alex', body: 'Quicksand', small: 'Marcellus', art: 'chateau-violette', study: 'chateau-violette',
        names: ['Axel', 'Viola'], day: '2027-11-14',
        shortDescription: 'Bunga lavender, kastel di atas bukit dan kupu-kupu di taman Prancis.',
        keywords: 'istana fairy tale castle perancis chateau pastel lilac ungu taman bunga',
    },
    {
        id: 'bahtera-bintang', name: 'Bahtera Bintang', category: 'Ilustrasi', layout: 'voyage', palette: 'night-sea',
        face: 'infant', body: 'Cormorant Upright', small: 'Cormorant Unicase', art: 'bahtera-bintang', study: 'bahtera-bintang',
        names: ['Arka', 'Luna'], day: '2027-09-25',
        shortDescription: 'Kapal layar melintas di antara bintang emas dan awan dalam panggung kertas biru.',
        keywords: 'dongeng biru angkasa phinisi pinisi perahu kertas lautan bintang langit kapal',
    },
    {
        id: 'aurum-elegant', name: 'Aurum Elegant', category: 'Klasik', layout: 'aurum', palette: 'champagne',
        face: 'great', body: 'Montserrat', small: 'Cormorant Garamond', album: 'aurum-elegant',
        names: ['Andi', 'Sarah'], day: '2027-07-18',
        shortDescription: 'Potret pengantin berlatar gading, motif batik keemasan dan aksen mawar.',
        keywords: 'romantis beige champagne gold batik ivory floral dusty rose sage muslim hijab',
    },
    {
        id: 'linen-noir', name: 'Linen Noir', category: 'Editorial', layout: 'linen', palette: 'cotton',
        face: 'playfair', body: 'Jost', small: 'Cormorant Garamond', album: 'linen-noir',
        names: ['Nico', 'Elena'], day: '2027-08-15',
        shortDescription: 'Album foto hitam putih dengan lipatan kertas linen dan garis tinta tipis.',
        keywords: 'modern minimalis monokrom retro hitam putih klasik foto analog majalah',
    },
    ...ragamLooks,
].map(item => ({ ...item, group: 'premium', keywords: 'premium ' + item.keywords }));

const premiumIds = new Set(premiumLooks.map(look => look.id));
export const isPremiumDesign = templateId => premiumIds.has(templateId);
