import type { Lang } from './site';
type T = Record<Lang, string>;
const all = (s: string): T => ({ tr: s, en: s, de: s });
const kapsul = all('Kapsül Teknoloji Platformu');

/** Tarih, yer ve konuşmacılar etkinlik afişlerinden alındı. work: galerideki afiş grubu, img: gösterilen afiş. */
export const events: { from: string; to?: string; t: T; d: T; place: T; work: string; img: string }[] = [
  { from: '2025-09-19', to: '2025-09-21', work: 'teknofest-gezi', img: 'teknofest-gezi-1', place: all('İstanbul'),
    t: { tr: 'TEKNOFEST gezisi', en: 'TEKNOFEST trip', de: 'Fahrt zum TEKNOFEST' },
    d: { tr: 'Konya’dan gece otobüsüyle çıkılan, festivalde tam gün geçirilen gezi.', en: 'A night bus from Konya and a full day at the festival.', de: 'Mit dem Nachtbus ab Konya und ein ganzer Tag auf dem Festival.' } },
  { from: '2025-10-01', to: '2025-10-02', work: 'unifest', img: 'unifest-1', place: { tr: 'NEÜ Köyceğiz Yerleşkesi', en: 'NEÜ Köyceğiz Campus', de: 'NEÜ, Campus Köyceğiz' },
    t: all('Üni 101 Fest'),
    d: { tr: 'Üniversitenin hoş geldiniz etkinliğinde yeni öğrencilerle InnoMIS standında buluşma.', en: 'Meeting new students at the InnoMIS stand during the university’s welcome event.', de: 'Begegnung mit neuen Studierenden am InnoMIS-Stand beim Willkommensfest der Universität.' } },
  { from: '2025-12-04', work: 'google-cloud', img: 'google-cloud-2', place: { tr: 'NEÜ Mimarlık Fakültesi', en: 'NEÜ Faculty of Architecture', de: 'NEÜ, Fakultät für Architektur' },
    t: { tr: 'Google’da kariyer ve yapay zekâ', en: 'Careers at Google and AI', de: 'Karriere bei Google und KI' },
    d: { tr: 'Google Cloud İsviçre’den veri mühendisi Emrah Uysal ile söyleşi.', en: 'A talk with Emrah Uysal, data engineer at Google Cloud Switzerland.', de: 'Gespräch mit Emrah Uysal, Data Engineer bei Google Cloud Schweiz.' } },
  { from: '2025-12-19', work: 'tubitak-gezi', img: 'tubitak-gezi-2', place: all('Ankara'),
    t: { tr: 'TÜBİTAK teknik gezisi', en: 'TÜBİTAK field trip', de: 'Exkursion zu TÜBİTAK' },
    d: { tr: 'TÜBİTAK BİLGEM Yazılım Teknolojileri Araştırma Enstitüsü ziyareti.', en: 'A visit to the TÜBİTAK BİLGEM Software Technologies Research Institute.', de: 'Besuch des Forschungsinstituts für Softwaretechnologien von TÜBİTAK BİLGEM.' } },
  { from: '2025-12-21', work: 'oyun-egitimi', img: 'oyun-egitimi-2', place: kapsul,
    t: { tr: 'Oyun Geliştirme Temelleri', en: 'Game Development Basics', de: 'Grundlagen der Spieleentwicklung' },
    d: { tr: 'Plan B Animation and Game Studio’dan Nihat Baran Menteş ile iki oturumluk eğitim.', en: 'A two-session course with Nihat Baran Menteş of Plan B Animation and Game Studio.', de: 'Kurs in zwei Teilen mit Nihat Baran Menteş vom Plan B Animation and Game Studio.' } },
  { from: '2025-12-24', work: 'innopark-gezi', img: 'innopark-gezi-2', place: all('InnoPark, Konya'),
    t: { tr: 'InnoPark teknik gezisi', en: 'InnoPark field trip', de: 'Exkursion zum InnoPark' },
    d: { tr: 'Teknoloji ve girişimcilik firmalarını yerinde inceleme.', en: 'Seeing technology companies and start-ups at work.', de: 'Technologiefirmen und Start-ups vor Ort erleben.' } },
  { from: '2026-05-17', work: 'vibe-coding', img: 'vibe-coding-1', place: kapsul,
    t: all('Vibe Coding Workshop'),
    d: { tr: 'Google Antigravity ile sıfırdan, uygulamalı proje geliştirme atölyesi.', en: 'A hands-on workshop on building a project from scratch with Google Antigravity.', de: 'Praxisworkshop: ein Projekt von Grund auf mit Google Antigravity entwickeln.' } },
];
export const webinars: { on: string; img: string; who: string; t: T }[] = [
  { on: '2026-01-23', img: 'webinarlar-6', who: 'Emin Başbayan', t: { tr: 'JavaScript ile full-stack geliştirme', en: 'Full-stack development with JavaScript', de: 'Full-Stack-Entwicklung mit JavaScript' } },
  { on: '2026-01-29', img: 'webinarlar-14', who: 'Fatih Mehmet Arslan', t: { tr: 'Bir girişim nasıl batırılır?', en: 'How do you sink a start-up?', de: 'Wie versenkt man ein Start-up?' } },
  { on: '2026-02-06', img: 'webinarlar-26', who: 'Tayfun Yılmaz', t: { tr: 'Oyun geliştirme kariyerinde yol haritası', en: 'A roadmap for a career in game development', de: 'Karrierewege in der Spieleentwicklung' } },
  { on: '2026-02-12', img: 'webinarlar-10', who: 'Fatih Durmaz', t: { tr: '2026 yılında iOS developer olmak', en: 'Being an iOS developer in 2026', de: 'iOS-Entwicklung im Jahr 2026' } },
  { on: '2026-02-26', img: 'webinarlar-22', who: 'Kağan Ayten', t: { tr: 'Oyun sektöründe girişimcilik', en: 'Entrepreneurship in the games industry', de: 'Gründen in der Spielebranche' } },
  { on: '2026-03-05', img: 'webinarlar-18', who: 'Hamza Uraş', t: { tr: 'Yazılım ve yapay zekâ', en: 'Software and AI', de: 'Software und KI' } },
  { on: '2026-03-10', img: 'webinarlar-2', who: 'Caner Şekerci', t: { tr: 'Silikon Vadisi’nden NASA’ya yapay zekâ kariyeri', en: 'An AI career from Silicon Valley to NASA', de: 'Eine KI-Karriere vom Silicon Valley zur NASA' } },
];
/** "19 – 21 Eylül 2025" gibi, dile göre yazılmış tarih. */
export const day = (lang: Lang, from: string, to?: string) => {
  const f = new Intl.DateTimeFormat({ tr: 'tr-TR', en: 'en-GB', de: 'de-DE' }[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  return to ? f.formatRange(new Date(from), new Date(to)) : f.format(new Date(from));
};
