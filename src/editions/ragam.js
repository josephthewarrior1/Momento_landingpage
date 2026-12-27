// Merchandising only. A saved invitation or purchase still resolves by its original ID.
export const hiddenDesignIds = [
    'taru', 'garis', 'elips', 'pijar', 'blok-m', 'pop-date', 'haluan', 'benang',
    'milieu', 'kelabu', 'montagne', 'bara', 'hortensia', 'carmine', 'sinema-kota', 'persik',
];

export const ragamLooks = [
    {
        id: 'gerbang-kencana', name: 'Gerbang Kencana', palette: 'wine',
        names: ['Arya', 'Laras'], day: '2027-05-23',
        shortDescription: 'Gunungan dan batik merah marun menyibak potret di pendopo Jawa.',
        keywords: 'jawa javanese jogja keraton gunungan batik pengantin emas',
    },
    {
        id: 'puri-senja', name: 'Puri Senja', palette: 'copper',
        names: ['Wira', 'Ayu'], day: '2027-06-12',
        shortDescription: 'Gerbang candi bentar terbuka ke arah laut saat matahari terbenam di Bali.',
        keywords: 'bali payas agung pawiwahan senja candi bentar pantai emas',
    },
    {
        id: 'puspa-parahyangan', name: 'Puspa Parahyangan', palette: 'sage',
        names: ['Raka', 'Naya'], day: '2027-09-18',
        shortDescription: 'Sampul gading terangkat di antara ronce melati dan perbukitan Parahyangan.',
        keywords: 'sunda bandung siger melati merak gading hijau pegunungan',
    },
    {
        id: 'janji-giok', name: 'Janji Giok', palette: 'emerald',
        names: ['Evan', 'Mei'], day: '2027-08-08',
        shortDescription: 'Segel naga dan phoenix berputar membuka gerbang bulan di tepi danau.',
        keywords: 'tionghoa chinese oriental lampion tea pai giok emerald merah emas',
    },
].map(item => ({
    ...item, category: 'Adat', layout: item.id, album: item.id, face: 'pinyon',
    body: 'Lora', small: 'Cormorant Garamond',
}));

export const ragamIds = ragamLooks.map(look => look.id);
export const isRagam = id => ragamIds.includes(id);
