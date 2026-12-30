// Sitedeki tüm içerik burada. Yeni proje, deneyim veya sertifika eklemek için bu dosyayı düzenle.
import legacy from './legacy.json';
import worksRaw from './works.json';

export type Lang = 'tr' | 'en' | 'de';
export const langs: Lang[] = ['tr', 'en', 'de'];
type T = Record<Lang, string>;
const same = (x: string): T => ({ tr: x, en: x, de: x });

export const langPaths = () => langs.map((l) => ({ params: { lang: l === 'tr' ? undefined : l } }));
export const toLang = (p?: string): Lang => (p === 'en' || p === 'de' ? p : 'tr');
export const url = (lang: Lang, path = '') => `${lang === 'tr' ? '' : '/' + lang}/${path}`;

export const contact = {
  email: 'info@yavuzselimyigit.com',
  others: ['yavuzselimyigit@gmail.com', 'yavuzselimyigit@viperadev.com', 'yavuzselimyigit@innomis.tr'],
  phone: '+90 535 596 10 46',
  linkedin: 'https://linkedin.com/in/yavuz-selim-yigit',
  github: 'https://github.com/yselimygt',
  cv: { tr: '/yavuz-selim-yigit-cv.pdf', en: '/yavuz-selim-yigit-cv-en.pdf', de: '/yavuz-selim-yigit-cv-en.pdf' } as T,
};

const locale = { tr: 'tr-TR', en: 'en-GB', de: 'de-DE' };
const ongoing: T = { tr: 'sürüyor', en: 'present', de: 'heute' };
const month = (lang: Lang, ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return new Intl.DateTimeFormat(locale[lang], { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(Date.UTC(y, m - 1, 1));
};
export const period = (lang: Lang, from: string, to?: string) =>
  !from ? to! : from === to ? month(lang, from) : `${month(lang, from)} – ${to ? month(lang, to) : ongoing[lang]}`;

/* ---------- Projeler ---------- */
export const projects = [
  {
    id: 'skillraf', side: 'dev', from: '', to: '2026', org: '', glow: '#0e8f7d',
    name: same('SkillRaf'),
    kind: { tr: 'Açık kaynak agent skill kütüphanesi', en: 'Open-source agent skill library', de: 'Open-Source-Bibliothek für Agent-Skills' },
    tech: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'], website: 'https://www.skillraf.com/', github: 'https://github.com/yselimygt/skillraf-skills',
    shots: ['skillraf', 'skillraf-liste'], clip: 'skillraf', phone: 'skillraf-mobil',
  },
  {
    id: 'mis-connect-web', side: 'dev', from: '2026-04', to: '2026-04', org: 'InnoMIS Community', glow: '#b5431a',
    name: same("MIS CONNECT'26"),
    kind: { tr: 'Etkinlik yönetim platformu', en: 'Event management platform', de: 'Event-Management-Plattform' },
    tech: ['PHP', 'MySQL', 'JavaScript'], website: 'https://misconnect.innomis.tr/26',
    shots: ['mis', 'mis-program'], clip: 'mis', phone: 'mis-mobil',
  },
  {
    id: 'takimplus', side: 'dev', from: '', to: '2026', org: '', glow: '#1f5fe0',
    name: same('Takım Plus'),
    kind: { tr: 'Kampüs için takım ve proje ağı', en: 'Team and project network for campus', de: 'Team- und Projektnetzwerk für den Campus' },
    tech: ['HTML', 'CSS', 'JavaScript'],
    shots: ['takimplus'], clip: 'takimplus', phone: 'takimplus-mobil',
  },
  {
    id: 'innomis-form', side: 'dev', from: '2026-09', to: '2026-10', org: 'InnoMIS Community', glow: '#a5371c',
    name: { tr: "InnoMIS Formlar", en: "InnoMIS Forms", de: "InnoMIS Formulare" },
    kind: { tr: "Başvuru ve geri bildirim platformu", en: "Application and feedback platform", de: "Bewerbungs- und Feedback-Plattform" },
    tech: ['PHP 8.2', 'MySQL', 'JavaScript'], website: 'https://form.innomis.tr',
    shots: ['form'], clip: 'form', phone: 'form-mobil',
  },
  {
    id: 'teknofest-ida', side: 'dev', from: '2025-02', to: '2025-06', org: 'Gökturan Robotik', glow: '#33507d',
    name: { tr: 'İnsansız Deniz Aracı', en: 'Unmanned Surface Vehicle', de: 'Unbemanntes Wasserfahrzeug' },
    kind: { tr: 'TEKNOFEST yer istasyonu arayüzü', en: 'TEKNOFEST ground station interface', de: 'TEKNOFEST-Bodenstation' },
    tech: ['Python', 'C++', 'PyQt'], github: 'https://github.com/yselimygt/Gokturan-Robotik-IDA-Kontrol-Istasyonu',
    shots: ['ida'], photos: [['ida-iha', 800, 360]],
  },
  {
    id: 'depo-stok', side: 'dev', from: '2026-04', to: '2026-05', org: 'InnoMIS Community', glow: '#7d7768',
    name: { tr: 'Depo Stok', en: 'Depo Stok', de: 'Depo Stok' },
    kind: { tr: 'Depo ve raf stok takip sistemi', en: 'Warehouse and shelf inventory system', de: 'Lager- und Regalbestandssystem' },
    tech: ['PHP', 'MySQL', 'JavaScript', 'RBAC'], github: 'https://github.com/yselimygt/depo-stok-yonetim',
    shots: ['depo', 'depo-dolap'],
  },
  {
    id: 'innomis-platform', side: 'dev', from: '', to: '', org: 'InnoMIS Community',
    name: same('InnoMIS Community Platform'),
    kind: { tr: "Topluluk yönetim platformu", en: "Community management platform", de: "Plattform zur Community-Verwaltung" },
    tech: ['PHP 8', 'MySQL'],
  },
  {
    id: 'ev-sunucusu', side: 'dev', from: '', to: '', org: '',
    name: { tr: "Ev Sunucusu ve Yerel LLM", en: "Home Server and Local LLM", de: "Heimserver und lokale LLMs" },
    kind: { tr: "NAS, yerel dil modelleri ve otomasyon", en: "NAS, local language models and automation", de: "NAS, lokale Sprachmodelle und Automatisierung" },
    tech: ['Raspberry Pi', 'Docker', 'n8n'], photos: [['raspi', 1600, 1067]], render: true,
  },
  {
    id: 'ortam-takip', side: 'dev', from: '', to: '', org: '',
    name: { tr: "Ortam Takip Sistemi", en: "Environmental Monitor", de: "Umgebungsüberwachung" },
    kind: { tr: "Sıcaklık ve nem ölçümü", en: "Temperature and humidity sensing", de: "Messung von Temperatur und Feuchte" },
    tech: ['ESP32'], photos: [['esp32', 1600, 1067]], render: true,
  },
  {
    id: 'soul-of-mask', side: 'dev', from: '2026-02', to: '2026-02', org: 'Global Game Jam, InnoPark',
    name: same('Soul of the Mask'),
    kind: { tr: 'Aksiyon oyunu, Global Game Jam ikincisi', en: 'Action game, 2nd at Global Game Jam', de: 'Actionspiel, 2. Platz beim Global Game Jam' },
    tech: ['Unity', 'C#'], photos: [['oyun-heykel', 800, 440], ['oyun-kale', 800, 449], ['oyun-menu', 796, 389]],
  },
  {
    id: 'vipodeck', side: 'dev', from: '2025-08', to: '2026-02', org: '',
    name: same('VipoDeck'),
    kind: { tr: "Stream Deck benzeri kontrol cihazı", en: "Stream Deck-style control device", de: "Steuergerät im Stil des Stream Deck" },
    tech: ['C++', 'Python'], photos: [['vipodeck', 1600, 1067], ['vipodeck-koyu', 495, 326], ['vipodeck-acik', 497, 327]], render: true,
  },
  {
    id: 'teknofest-iha', side: 'dev', from: '2025-05', to: '2025-08', org: 'Gökturan Robotik',
    name: { tr: 'Savaşan İHA', en: 'Fighting UAV', de: 'Kampf-UAV' },
    kind: { tr: 'TEKNOFEST uçuş yer istasyonu', en: 'TEKNOFEST flight ground station', de: 'TEKNOFEST-Flugbodenstation' },
    tech: ['Python', 'C++', 'PyQt'], photos: [['iha', 800, 800], ['ida-iha', 800, 360]],
  },
  {
    id: 'mis-connect-design', side: 'design', from: '2025-09', to: '2026-04', org: 'InnoMIS Community',
    name: { tr: "MIS CONNECT'26 kimliği", en: "MIS CONNECT'26 identity", de: "MIS CONNECT'26 Identität" },
    kind: { tr: 'Marka kimliği ve etkinlik tasarımı', en: 'Brand identity and event design', de: 'Markenidentität und Eventdesign' },
    tech: ['Figma', 'Illustrator', 'Canva'], website: 'https://misconnect.innomis.tr/26',
    works: ['mis-duyuru-2', 'mis-duyuru-5', 'mis-konusmacilar-42', 'mis-baski-1', 'mis-duyuru-9', 'mis-baski-3'],
  },
] as {
  id: string; side: 'dev' | 'design'; from: string; to: string; org: string; name: T; kind: T; glow?: string;
  tech: string[]; website?: string; github?: string; shots?: string[]; phone?: string; works?: string[];
  /** clip: public/video içindeki kısa video. photos: public/foto içindeki görseller. render: ilk görsel fotoğraf değil, 3B çizim. */
  clip?: string; photos?: [string, number, number][]; render?: boolean;
}[];
/** GitHub'da duran, kendi sayfası olmayan işler. */
export const moreRepos: [string, string, T][] = [
  ['Sendify', 'https://github.com/yselimygt/Sendify_WhatsApp_Toplu_Mesaj_Otomasyonu', { tr: 'Excel listesinden kişiselleştirilmiş WhatsApp mesajı gönderen masaüstü aracı', en: 'Desktop tool that sends personalised WhatsApp messages from an Excel list', de: 'Desktop-Tool für personalisierte WhatsApp-Nachrichten aus einer Excel-Liste' }],
  ['Prompthane', 'https://github.com/yselimygt/prompthane', { tr: 'Görsel üretim promptları için kütüphane ve yönetim paneli', en: 'Library and admin panel for image generation prompts', de: 'Bibliothek und Admin-Panel für Bild-Prompts' }],
  ['Öğrenci Takip', 'https://github.com/yselimygt/sinif-takip-main', { tr: 'Müdür, öğretmen ve öğrenci panelli yoklama ve ödev sistemi', en: 'Attendance and homework system with head, teacher and student panels', de: 'Anwesenheits- und Aufgabensystem mit Panels für Leitung, Lehrkräfte und Lernende' }],
];
/** Sitenin üç bölümü: geliştirici, tasarım, organizasyonlar. */
export type Side = 'dev' | 'design' | 'org';
export type Project = (typeof projects)[number];

const extra: Record<string, T> = {
  'innomis-form': {
    tr: `InnoMIS’in etkinlik ve ekip başvurularını yönetmek için Google Forms mantığıyla çalışan, özel soru kalıpları ve başvuru kuralları sunan bir web platformu geliştirdim. Her başvuru, doldurulduğu form sürümüne bağlı kalır; sorular sonradan değişse bile eski yanıtlar anlamını korur.
**Form oluşturma**
- Soruları ve bölümleri sürükleyerek sıralama
- Yanıta göre farklı bölüme yönlendirme
- Üniversite, fakülte, bölüm ve sınıf için birbirine bağlı seçimler
- Taslak ve yayın sürümleri
**Başvuru yönetimi**
- Takvim, kontenjan ve mükerrer başvuru kontrolü
- Filtreleme, toplu durum güncelleme ve Excel’e aktarma
- Bağlantı ve QR kodla paylaşım
- Öneri, istek ve şikâyetler için sorumlu atama, iç not ve işlem geçmişi
**Güvenlik**
- Rol ve işlem bazlı yetkilendirme
- Sunucu tarafında doğrulama, CSRF koruması ve istek sınırlaması
- Yedekleme, geri yükleme ve çöp kutusu`,
    en: `I built a web platform to manage InnoMIS event and team applications. It works along the lines of Google Forms, with custom question types and application rules. Each application stays tied to the form version it was filled in on, so earlier answers keep their meaning even if the questions change.
**Building forms**
- Drag-and-drop ordering of questions and sections
- Branching to different sections based on answers
- Linked choices for university, faculty, department and year
- Draft and published versions
**Managing applications**
- Schedules, quotas and duplicate checks
- Filtering, bulk status updates and Excel export
- Sharing by link and QR code
- Assignees, internal notes and history for suggestions, requests and complaints
**Security**
- Permissions by role and action
- Server-side validation, CSRF protection and rate limiting
- Backup, restore and a recycle bin`,
    de: `Für die Event- und Teambewerbungen von InnoMIS habe ich eine Webplattform entwickelt, die ähnlich wie Google Forms funktioniert und eigene Fragetypen und Bewerbungsregeln bietet. Jede Bewerbung bleibt mit der ausgefüllten Formularversion verknüpft, sodass frühere Antworten auch nach Änderungen verständlich bleiben.
**Formulare erstellen**
- Fragen und Abschnitte per Drag-and-drop ordnen
- Weiterleitung zu Abschnitten je nach Antwort
- Verknüpfte Auswahl für Universität, Fakultät, Studiengang und Jahrgang
- Entwurfs- und veröffentlichte Versionen
**Bewerbungen verwalten**
- Zeitraum, Kontingent und Prüfung auf Doppelbewerbungen
- Filter, Statusänderung im Stapel und Excel-Export
- Teilen per Link und QR-Code
- Zuständigkeiten, interne Notizen und Verlauf für Vorschläge, Anfragen und Beschwerden
**Sicherheit**
- Rechte nach Rolle und Aktion
- Serverseitige Prüfung, CSRF-Schutz und Anfragebegrenzung
- Sicherung, Wiederherstellung und Papierkorb`,
  },
  "innomis-platform": {
    tr: `InnoMIS Community’nin operasyonlarını tek yerde toplayan platform. Tek başıma tasarladım ve sekizden fazla modül geliştirdim.
**Modüllerden bazıları**
- Üye yönetimi
- Kanban
- Dinamik formlar
- Finans
- Etkinlik yönetimi
- CRM
**Güvenlik**
- Rol tabanlı yetkilendirme (RBAC)
- Denetim kayıtları`,
    en: `A platform that brings InnoMIS Community’s operations into one place. I designed it on my own and developed more than eight modules.
**Some of the modules**
- Member management
- Kanban
- Dynamic forms
- Finance
- Event management
- CRM
**Security**
- Role-based access control (RBAC)
- Audit logs`,
    de: `Eine Plattform, die die Abläufe der InnoMIS Community an einem Ort bündelt. Ich habe sie allein entworfen und mehr als acht Module entwickelt.
**Einige Module**
- Mitgliederverwaltung
- Kanban
- Dynamische Formulare
- Finanzen
- Eventverwaltung
- CRM
**Sicherheit**
- Rollenbasierte Zugriffskontrolle (RBAC)
- Audit-Protokolle`,
  },
  "ev-sunucusu": {
    tr: `Raspberry Pi üzerinde, ağdan dosya depolama ve erişim sağlayan bir NAS sunucusu kurdum. Ayrı bir bilgisayarda da Docker içinde yerel büyük dil modelleri ve n8n otomasyonları çalıştırıyorum.`,
    en: `I set up a NAS server on a Raspberry Pi for storing and accessing files over the network. On a separate computer I run local large language models and n8n automations in Docker.`,
    de: `Auf einem Raspberry Pi habe ich einen NAS-Server eingerichtet, der Dateien im Netzwerk speichert und bereitstellt. Auf einem separaten Rechner betreibe ich lokale große Sprachmodelle und n8n-Automatisierungen in Docker.`,
  },
  "ortam-takip": {
    tr: `ESP32 tabanlı bu sistem sıcaklık ve nemi ölçerek ortam koşullarının izlenmesini sağlıyor.`,
    en: `This ESP32-based system measures temperature and humidity so that environmental conditions can be monitored.`,
    de: `Dieses ESP32-basierte System misst Temperatur und Luftfeuchtigkeit, um die Umgebungsbedingungen zu überwachen.`,
  },
  "vipodeck": {
    tr: `VipoDeck, sık kullanılan uygulamalara, web sitelerine ve kısayollara tek tuşla erişim sağlayan, Stream Deck benzeri özelleştirilebilir bir kontrol cihazı.
**Windows yazılımı**
- Cihazı ve tuş atamalarını yönetiyor
- C++ ve Python ile geliştirildi`,
    en: `VipoDeck is a customisable, Stream Deck-style control device that opens frequently used applications, websites and shortcuts with one touch.
**Windows software**
- Manages the device and its button assignments
- Developed in C++ and Python`,
    de: `VipoDeck ist ein anpassbares Steuergerät im Stil des Stream Deck, das häufig genutzte Programme, Websites und Kurzbefehle per Tastendruck öffnet.
**Windows-Software**
- Verwaltet das Gerät und die Tastenbelegung
- In C++ und Python entwickelt`,
  },
  "teknofest-iha": {
    tr: `TEKNOFEST 2025 Savaşan İHA takımı için Python, C++ ve PyQt ile yer istasyonu arayüzü geliştirdim. Gerçek zamanlı uçuş verisini, telemetriyi ve kontrol ekranlarını tek arayüzde birleştirerek operatörün işini kolaylaştırdım.`,
    en: `I developed a ground station interface for the TEKNOFEST 2025 Fighting UAV team using Python, C++ and PyQt. It brings real-time flight data, telemetry and control screens into a single interface to make the operator’s job easier.`,
    de: `Für das Fighting-UAV-Team bei TEKNOFEST 2025 habe ich mit Python, C++ und PyQt eine Bodenstation entwickelt. Sie vereint Echtzeit-Flugdaten, Telemetrie und Steuerung in einer Oberfläche und erleichtert so die Bedienung.`,
  },
  "teknofest-ida": {
    tr: `TEKNOFEST 2025 İnsansız Deniz Aracı için konum takibini, görev yönetimini ve sensör verilerini birleştiren yer istasyonu arayüzünü geliştirdim.`,
    en: `I developed the ground station interface for a TEKNOFEST 2025 unmanned surface vehicle. It combines position tracking, mission management and sensor data.`,
    de: `Für ein unbemanntes Wasserfahrzeug bei TEKNOFEST 2025 habe ich die Bodenstation entwickelt. Sie verbindet Positionsverfolgung, Missionsverwaltung und Sensordaten.`,
  },
  skillraf: {
    tr: `SkillRaf, yapay zekâ agent’ları için hazırlanmış 2.313 açık kaynak skill’i tek katalogda toplar. Aradığını yazarsın; paketin açıklamasını ve dosyalarını inceler, kurulum komutunu kopyalar ya da ZIP olarak indirirsin.
**Öne çıkanlar**
- Claude Code, Codex, Cursor, Gemini CLI ve GitHub Copilot’a kurulabilir
- Ücretsiz, üyelik gerekmez
- Kategorilere ayrılmış, aranabilir katalog
- Türkçe, İngilizce ve Almanca arayüz
- Agent’ın içinden katalogda arama yapan skill-bul
- Her paket için kaynak ve lisans bilgisi`,
    en: `SkillRaf gathers 2,313 open-source skills for AI agents in one catalogue. Type what you need, read the description and files of a package, then copy the install command or download a ZIP.
**Highlights**
- Installs into Claude Code, Codex, Cursor, Gemini CLI and GitHub Copilot
- Free, no account needed
- Searchable catalogue split into categories
- Interface in Turkish, English and German
- skill-bul, a skill that searches the catalogue from inside your agent
- Source and licence details for every package`,
    de: `SkillRaf sammelt 2.313 Open-Source-Skills für KI-Agents in einem Katalog. Suchbegriff eingeben, Beschreibung und Dateien eines Pakets ansehen, dann den Installationsbefehl kopieren oder ein ZIP laden.
**Im Überblick**
- Installierbar in Claude Code, Codex, Cursor, Gemini CLI und GitHub Copilot
- Kostenlos und ohne Konto
- Durchsuchbarer Katalog mit Kategorien
- Oberfläche auf Türkisch, Englisch und Deutsch
- skill-bul durchsucht den Katalog direkt aus dem Agent
- Quellen- und Lizenzangaben zu jedem Paket`,
  },
  takimplus: {
    tr: `Takım Plus, Necmettin Erbakan Üniversitesi öğrencilerinin proje ve yarışma takımı kurması için tasarlanmış bir kampüs ağı. Şu an mobil öncelikli, örnek verilerle çalışan bir ön yüz MVP’si.
**Neler yapılabiliyor**
- İlan açma, projeleri keşfetme ve takımlara başvurma
- Başvuru değerlendirme, davet gönderme ve takım yönetimi
- Mentorlardan destek isteme
- Öğrenci, takım sahibi, mentor, moderatör ve yönetici için ayrı akışlar
**Yapısı**
- Framework ve derleme adımı olmadan saf HTML, CSS ve JavaScript`,
    en: `Takım Plus is a campus network that helps Necmettin Erbakan University students form project and competition teams. It is currently a mobile-first front-end MVP running on sample data.
**What it covers**
- Posting openings, exploring projects and applying to teams
- Reviewing applications, sending invites and managing a team
- Asking mentors for support
- Separate flows for students, team owners, mentors, moderators and admins
**How it is built**
- Plain HTML, CSS and JavaScript, with no framework or build step`,
    de: `Takım Plus ist ein Campus-Netzwerk, in dem Studierende der Necmettin-Erbakan-Universität Projekt- und Wettbewerbsteams bilden. Derzeit ist es ein Mobile-first-Frontend-MVP mit Beispieldaten.
**Funktionen**
- Gesuche veröffentlichen, Projekte entdecken und sich bewerben
- Bewerbungen prüfen, einladen und Teams verwalten
- Mentorinnen und Mentoren um Hilfe bitten
- Eigene Abläufe für Studierende, Teamleitung, Mentoring, Moderation und Verwaltung
**Aufbau**
- Reines HTML, CSS und JavaScript ohne Framework oder Build-Schritt`,
  },
};
export type Block = { h?: string; p: string[]; li: string[] };
/** Proje metnini başlık, paragraf ve madde bloklarına ayırır. */
export function projectText(id: string, lang: Lang): Block[] {
  const raw = (extra[id]?.[lang] ?? (legacy as any)[lang].projects[id].description).replaceAll('Şavaşan', 'Savaşan') as string;
  const out: Block[] = [{ p: [], li: [] }];
  for (const line of raw.split('\n').map((s) => s.trim()).filter(Boolean)) {
    const head = line.match(/^[^\p{L}*]*\*\*(.+?)\*\*$/u);
    const cur = out[out.length - 1];
    if (head) out.push({ h: head[1].replace(/^-\s*/, '').replace(/:$/, ''), p: [], li: [] });
    else if (line.startsWith('- ')) cur.li.push(line.slice(2));
    else cur.p.push(line);
  }
  return out.filter((b) => b.p.length || b.li.length);
}

/* ---------- Tasarımlar ---------- */
export type Img = { n: string; w: number; h: number };
const workMeta: Record<string, { t: T; cover?: number }> = {
  'mis-konusmacilar': { cover: 42, t: { tr: 'Konuşmacı afişleri', en: 'Speaker posters', de: 'Speaker-Plakate' } },
  'mis-duyuru': { cover: 2, t: { tr: 'Duyuru, program ve harita', en: 'Announcement, programme and map', de: 'Ankündigung, Programm und Karte' } },
  'mis-logo': { cover: 18, t: { tr: 'Logo ailesi', en: 'Logo family', de: 'Logofamilie' } },
  'mis-baski': { cover: 1, t: { tr: 'Flama, roll-up ve sertifika', en: 'Pennant, roll-up and certificate', de: 'Fahne, Roll-up und Zertifikat' } },
  'mis-sosyal': { cover: 4, t: { tr: 'Instagram ve profil seti', en: 'Instagram and profile set', de: 'Instagram- und Profil-Set' } },
  'mis-sponsor': { t: { tr: 'Sponsor ve destekçi kartları', en: 'Sponsor and supporter cards', de: 'Sponsoren- und Partnerkarten' } },
  'mis-sunu': { t: { tr: 'Sahne ekranları', en: 'Stage screens', de: 'Bühnenbildschirme' } },
  'innox-cikartma': { cover: 2, t: { tr: 'Innox çıkartmaları', en: 'Innox stickers', de: 'Innox-Sticker' } },
  'arge-kimlik': { t: { tr: 'AR-GE ve Teknoloji birimi logosu', en: 'R&D and Technology unit logo', de: 'Logo der F&E- und Technologieeinheit' } },
  'innomis-kurumsal': { t: { tr: 'Sertifika ve YouTube kapağı', en: 'Certificate and YouTube banner', de: 'Zertifikat und YouTube-Banner' } },
  webinarlar: { cover: 10, t: { tr: 'Webinar afişleri', en: 'Webinar posters', de: 'Webinar-Plakate' } },
  'vibe-coding': { t: { tr: 'Vibe Coding Workshop', en: 'Vibe Coding Workshop', de: 'Vibe Coding Workshop' } },
  'oyun-egitimi': { t: { tr: 'Oyun Geliştirme Temelleri Eğitimi', en: 'Game development basics course', de: 'Grundkurs Spieleentwicklung' } },
  'google-cloud': { t: { tr: 'Google Cloud buluşması', en: 'Google Cloud talk', de: 'Google-Cloud-Vortrag' } },
  'tubitak-gezi': { cover: 2, t: { tr: 'Ankara TÜBİTAK teknik gezisi', en: 'TÜBİTAK field trip, Ankara', de: 'TÜBİTAK-Exkursion, Ankara' } },
  'innopark-gezi': { t: { tr: 'InnoPark teknik gezisi', en: 'InnoPark field trip', de: 'InnoPark-Exkursion' } },
  'teknofest-gezi': { t: { tr: 'TEKNOFEST İstanbul gezisi', en: 'TEKNOFEST Istanbul trip', de: 'TEKNOFEST-Reise nach Istanbul' } },
  unifest: { t: { tr: 'Üni 101 Fest', en: 'Üni 101 Fest', de: 'Üni 101 Fest' } },
  'innoxa-sor': { cover: 5, t: { tr: "Teknolojiyi Innox'a Sor", en: 'Ask Innox about technology', de: 'Frag Innox nach Technik' } },
  'bir-mantik-bes-dil': { t: { tr: 'Bir Mantık Beş Dil', en: 'One Logic, Five Languages', de: 'Eine Logik, fünf Sprachen' } },
  python101: { t: { tr: 'Python 101', en: 'Python 101', de: 'Python 101' } },
  techtalk: { t: { tr: 'InnoMIS TechTalk', en: 'InnoMIS TechTalk', de: 'InnoMIS TechTalk' } },
  'sektorden-haberler': { t: { tr: 'Sektörden Haberler', en: 'Industry news', de: 'Branchennews' } },
  pikselli: { cover: 10, t: { tr: 'Pikselliden kaliteliye', en: 'From pixelated to sharp', de: 'Von verpixelt zu scharf' } },
  'ogrenci-eposta': { t: { tr: 'Öğrenci e-postasıyla ücretsiz araçlar', en: 'Free tools with a student email', de: 'Gratis-Tools mit Studierenden-Mail' } },
  'anthropic-kurs': { t: { tr: 'Anthropic ücretsiz AI kursları', en: "Anthropic's free AI courses", de: 'Kostenlose KI-Kurse von Anthropic' } },
  microsoft: { t: { tr: 'Microsoft öğrenci fırsatı', en: 'Microsoft student offer', de: 'Microsoft-Angebot für Studierende' } },
  mtkb: { t: { tr: 'TÜBİTAK MTKB kabulü', en: 'TÜBİTAK MTKB acceptance', de: 'Aufnahme bei TÜBİTAK MTKB' } },
  temsilci: { t: { tr: 'Kampüs temsilcisi ilanı', en: 'Campus representative call', de: 'Aufruf: Campus-Vertretung' } },
  'topluluk-odulleri': { cover: 6, t: { tr: 'Topluluk Ödülleri kampanyası', en: 'Community Awards campaign', de: 'Kampagne Community Awards' } },
  'ozel-gunler': { cover: 5, t: { tr: 'Özel günler ve bayramlar', en: 'Holidays and commemorations', de: 'Feier- und Gedenktage' } },
};
const order = ['mis-konusmacilar', 'innoxa-sor', 'webinarlar', 'mis-baski', 'innox-cikartma', 'mis-duyuru', 'vibe-coding', 'ozel-gunler', 'mis-logo', 'python101', 'ogrenci-eposta', 'bir-mantik-bes-dil', 'arge-kimlik', 'techtalk', 'oyun-egitimi', 'mis-sosyal', 'anthropic-kurs', 'mis-sponsor'];
const rank = (id: string) => (order.indexOf(id) + 1 || 99);
export const works = (worksRaw as { id: string; cat: string; images: Img[] }[])
  .map((w) => {
    const m = workMeta[w.id];
    return { ...w, title: m.t, cover: w.images[(m.cover ?? 1) - 1] };
  })
  .sort((a, b) => rank(a.id) - rank(b.id));
/** Tasarım galerisinin başındaki seçki */
export const picks = ['innoxa-sor-5', 'mis-konusmacilar-42', 'webinarlar-2', 'ozel-gunler-5', 'vibe-coding-1', 'innoxa-sor-9', 'python101-1', 'webinarlar-11', 'mis-duyuru-9', 'anthropic-kurs-1', 'oyun-egitimi-1', 'mis-duyuru-6'];
export const imageCount = works.reduce((n, w) => n + w.images.length, 0);
export const misCount = works.filter((w) => w.cat === 'misconnect').reduce((n, w) => n + w.images.length, 0);
export const image = (n: string) => {
  const w = works.find((x) => x.images.some((i) => i.n === n));
  if (!w) throw new Error(`Görsel bulunamadı: ${n}`);
  return { ...w.images.find((i) => i.n === n)!, work: w };
};
export const cats: Record<string, T> = {
  misconnect: { tr: "MIS CONNECT'26", en: "MIS CONNECT'26", de: "MIS CONNECT'26" },
  events: { tr: 'Etkinlikler', en: 'Events', de: 'Events' },
  series: { tr: 'İçerik serileri', en: 'Content series', de: 'Content-Serien' },
  identity: { tr: 'Kurumsal kimlik', en: 'Identity', de: 'Identität' },
  announcements: { tr: 'Duyurular', en: 'Announcements', de: 'Ankündigungen' },
  days: { tr: 'Özel günler', en: 'Holidays', de: 'Feiertage' },
};
// Ana sayfadaki afiş sırası
export const wall = ['webinarlar-2', 'innoxa-sor-5', 'mis-duyuru-9', 'ozel-gunler-5', 'innox-cikartma-2', 'vibe-coding-1', 'mis-konusmacilar-42', 'webinarlar-11', 'anthropic-kurs-1', 'mis-duyuru-6', 'innoxa-sor-9', 'python101-1', 'oyun-egitimi-1', 'webinarlar-14', 'mis-baski-2', 'innox-cikartma-4', 'ogrenci-eposta-1', 'webinarlar-23', 'innopark-gezi-2', 'ozel-gunler-1'];

/* ---------- Deneyim ve eğitim ---------- */
export const experience = [
  { k: 'kapsul', side: 'dev', org: 'Kapsül Teknoloji Platformu', logo: 'kapsul', url: 'https://www.kapsul.org.tr/', from: '2026-09' },
  { k: 'ankara', side: 'dev', org: 'Ankara Teknolojik Bilgi Sistemleri', logo: 'ankara', url: 'https://www.ankarateknolojik.com/', from: '2026-08', to: '2026-09' },
  { k: 'kale', side: 'dev', org: 'Kale Büro Makinaları', logo: 'kale', url: 'https://www.kaleburomakinalari.com/', from: '2026-07', to: '2026-08' },
  { k: 'exp3', side: 'dev', org: 'InnoMIS Community', logo: 'innomis', url: 'https://innomis.tr/', from: '2025-11' },
  { k: 'exp4', side: 'design', org: 'InnoMIS Community', logo: 'innomis', url: 'https://innomis.tr/', from: '2025-08' },
  { k: 'exp6', side: 'both', org: 'Gökturan Robotik', from: '2025-03', to: '2025-12' },
  { k: 'penah', side: 'dev', org: 'Penâh', from: '2024-11', to: '2025-05' },
  { k: 'exp5', side: 'dev', org: 'ViperaDev', logo: 'viperadev', url: 'https://viperadev.com/', from: '2024-07' },
] as { k: string; side: 'dev' | 'design' | 'both'; org: string; logo?: string; url?: string; from: string; to?: string }[];
/** CV'deki güncel metinler; burada olmayanlar legacy.json'dan gelir. */
const expNew: Record<string, { t: T; d: T }> = {
  kapsul: {
    t: { tr: "Proje Asistanı", en: "Project Assistant", de: "Projektassistenz" },
    d: { tr: "NextLevel programının kurulmasından yönetilmesine kadar her aşamada görev alıyorum: başvuru ve jüri süreçleri, desteklenen projelerin teknik gereksinimleri, malzeme ve kaynak planlaması. NextLevel Portal için kullanıcı ihtiyaçlarını ve yazılım gereksinimlerini belirleyip yazılım ekibiyle çalışıyorum. Tadımlık Atölyeler’in planlamasını yürütüyor, ASELSAN Konya iş birliğiyle yapılan EngineerHub’ın koordinasyonuna katılıyor ve Marka ve Medya ekibine grafik tasarım desteği veriyorum.", en: "I take part in every stage of the NextLevel programme, from setting it up to running it: applications and jury evaluations, technical requirements of supported projects, and equipment and resource planning. For the NextLevel Portal I define user needs and software requirements and work with the software team. I manage the planning of Tadımlık Atölyeler, help coordinate EngineerHub, run in collaboration with ASELSAN Konya, and support the Brand and Media team with graphic design.", de: "Ich wirke an allen Phasen des Programms NextLevel mit, vom Aufbau bis zur Durchführung: Bewerbungen und Jurybewertung, technische Anforderungen der geförderten Projekte sowie Material- und Ressourcenplanung. Für das NextLevel-Portal ermittle ich Nutzerbedürfnisse und Softwareanforderungen und arbeite mit dem Softwareteam zusammen. Ich plane die Tadımlık Atölyeler, wirke an der Koordination von EngineerHub mit, einem Programm in Zusammenarbeit mit ASELSAN Konya, und unterstütze das Marken- und Medienteam mit Grafikdesign." },
  },
  exp4: {
    t: { tr: "Sosyal Medya İçerik Üreticisi", en: "Social Media Content Creator", de: "Social-Media-Content" },
    d: { tr: "InnoMIS’in sosyal medya içeriklerini ve etkinlik duyurularını hazırlıyorum. MIS CONNECT’26 için logo, sekiz konuşmacıya özel tanıtım kartları, afişler ve yaka kartları tasarladım.", en: "I prepare InnoMIS’s social media content and event announcements. For MIS CONNECT’26 I designed the logo, individual cards for eight speakers, posters and name badges.", de: "Ich erstelle die Social-Media-Inhalte und Eventankündigungen von InnoMIS. Für MIS CONNECT’26 habe ich das Logo, individuelle Karten für acht Vortragende, Plakate und Namensschilder gestaltet." },
  },
  exp6: {
    t: { tr: "Yazılım ve UI/UX Geliştiricisi", en: "Software and UI/UX Developer", de: "Software- und UI/UX-Entwicklung" },
    d: { tr: "Robotik sistemler için Figma ve Adobe XD ile kullanıcı arayüzleri ve etkileşimli prototipler tasarladım. Yazılım ekibiyle arayüz gereksinimlerini analiz ettim ve tasarımların uygulamaya aktarılmasına katkı sağladım.", en: "I designed user interfaces and interactive prototypes for robotic systems in Figma and Adobe XD. I analysed interface requirements with the software team and helped bring the designs into the application.", de: "Für Robotiksysteme habe ich mit Figma und Adobe XD Oberflächen und interaktive Prototypen gestaltet. Mit dem Softwareteam habe ich die Anforderungen analysiert und an der Umsetzung der Entwürfe mitgewirkt." },
  },
  penah: {
    t: { tr: "Elektronik Sistem Geliştiricisi", en: "Electronic Systems Developer", de: "Entwicklung elektronischer Systeme" },
    d: { tr: "Gömülü sistemler ve elektronik sistemler üzerine çalıştım.", en: "I worked on embedded and electronic systems.", de: "Ich habe an eingebetteten und elektronischen Systemen gearbeitet." },
  },
  ankara: {
    t: { tr: "Stajyer Mühendis", en: "Engineering Intern", de: "Ingenieurpraktikum" },
    d: { tr: "Masaüstü ve dizüstü bilgisayarların donanım kontrolünü, iç temizliğini ve bakımını yaptım; arıza tespiti ve temel onarıma katkı sağladım.", en: "Performed hardware inspections, internal cleaning and maintenance on desktop and laptop computers, supporting fault diagnosis and basic repairs.", de: "Hardwareprüfung, Innenreinigung und Wartung von Desktop-Rechnern und Laptops sowie Mitarbeit bei Fehlerdiagnose und einfachen Reparaturen." },
  },
  kale: {
    t: { tr: "Stajyer Mühendis", en: "Engineering Intern", de: "Ingenieurpraktikum" },
    d: { tr: "Yazıcı ve diğer büro makinelerinin bakım, arıza tespiti ve onarım çalışmalarında görev aldım.", en: "Supported the maintenance, troubleshooting and repair of printers and other office equipment.", de: "Mitarbeit bei Wartung, Fehlersuche und Reparatur von Druckern und anderen Bürogeräten." },
  },
  exp3: {
    t: { tr: "AR-GE Direktörü", en: "R&D Director", de: "F&E-Leitung" },
    d: { tr: "Üç kişilik teknik ekibi, topluluğun dijital altyapısını ve AR-GE projelerini yönetiyorum. Kurumsal web sitesini, etkinlik platformlarını ve form sistemlerini geliştiriyor, ekibe teknik eğitim veriyorum. Topluluğun yönetim kurulundayım.", en: "I coordinate a three-person technical team and manage the community’s digital infrastructure and R&D projects. I develop the official website, event platforms and form systems, and give the team technical training. I also sit on the community’s board.", de: "Ich koordiniere ein dreiköpfiges Technikteam und verantworte die digitale Infrastruktur und die F&E-Projekte der Community. Ich entwickle Website, Eventplattformen und Formularsysteme und schule das Team. Außerdem gehöre ich dem Vorstand der Community an." },
  },
};
export const expText = (lang: Lang, k: string) => {
  if (expNew[k]) return { title: expNew[k].t[lang], desc: expNew[k].d[lang] };
  const e = (legacy as any)[lang].exp;
  return { title: (e[`${k}_title`] as string).replace('Founder', lang === 'tr' ? 'Kurucu' : 'Founder').replace(' - ', ' ve ').replace(' ve ', lang === 'tr' ? ' ve ' : lang === 'en' ? ' and ' : ' und '), desc: e[`${k}_desc`] as string };
};
export const education = [
  { school: 'Necmettin Erbakan Üniversitesi', url: 'https://www.erbakan.edu.tr/', from: 2024, t: { tr: 'Elektrik-Elektronik Mühendisliği', en: 'Electrical and Electronics Engineering', de: 'Elektrotechnik und Elektronik' } },
  { school: 'İstanbul Üniversitesi', url: 'https://www.istanbul.edu.tr/', from: 2025, t: { tr: 'Yönetim Bilişim Sistemleri', en: 'Management Information Systems', de: 'Wirtschaftsinformatik' } },
];
export const ongoingWord = ongoing;

export const tools: Record<'dev' | 'design', { t: T; items: string[] }[]> = {
  dev: [
    { t: { tr: 'Diller', en: 'Languages', de: 'Sprachen' }, items: ['JavaScript', 'PHP', 'Python', 'C', 'C++', 'C#'] },
    { t: { tr: 'Web', en: 'Web', de: 'Web' }, items: ['HTML', 'CSS', 'MySQL', 'React', 'Vite', 'Tailwind CSS', 'REST API'] },
    { t: { tr: 'Yapay zekâ', en: 'AI', de: 'KI' }, items: ['MCP', 'Agent Skills', 'Prompt Engineering', 'ComfyUI', 'Antigravity', 'Claude'] },
    { t: { tr: 'Elektronik ve gömülü', en: 'Electronics and embedded', de: 'Elektronik und Embedded' }, items: ['ESP32', 'Raspberry Pi', 'Embedded C', 'Altium', 'LTspice', 'Proteus', 'MATLAB', 'AutoCAD'] },
    { t: { tr: 'Diğer', en: 'Other', de: 'Weitere' }, items: ['Qt/PyQt', 'Docker', 'n8n', 'Unity', 'Git', 'GitHub', 'Jira'] },
  ],
  design: [
    { t: { tr: 'Arayüz', en: 'Interface', de: 'Interface' }, items: ['Figma', 'Adobe XD'] },
    { t: { tr: 'Grafik', en: 'Graphics', de: 'Grafik' }, items: ['Illustrator', 'Photoshop', 'Affinity', 'Canva'] },
    { t: { tr: 'Video', en: 'Video', de: 'Video' }, items: ['CapCut'] },
  ],
};
export const certs: Record<'dev' | 'design', [string, string][]> = {
  dev: [['Build with AI: Türkiye', 'Google Developer Communities, 2026'], ['Claude Code 101', 'Anthropic, 2026'], ['Claude Code in Action', 'Anthropic, 2026'], ['Claude 101', 'Anthropic, 2026'], ['AI Fluency: Framework & Foundations', 'Anthropic, 2026'], ['Temel Unity C#', 'Udemy, 2025'], ['C Programlama Dili', 'BTK Akademi, 2025'], ['C++ ile Programlamaya Giriş', 'BTK Akademi, 2025'], ['İleri Python', 'Turkcell Geleceği Yazanlar, 2025']],
  design: [['Uygulamalı Figma', 'Udemy, 2025'], ['Uygulamalı Canva', 'BTK Akademi, 2025']],
};

/* ---------- Arayüz metinleri ---------- */
const tr = {
  org: 'Organizasyonlar', orgPitch: 'Zirve, webinar, atölye ve teknik geziler.', orgGo: 'Organizasyonları gör', toOrg: 'Bir de sahne arkası var',
  events: {
    h: 'İnsanları bir araya getiren günler düzenliyoruz.', lead: 'InnoMIS ekibiyle bir eğitim yılına zirve, webinar, atölye ve teknik geziler sığdırdık.',
    misP: 'Sekiz konuşmacılı teknoloji ve kariyer zirvesi. Kimliğini, sahne ekranlarını ve kayıt sistemini ben hazırladım.',
    seasonT: 'Bir yılın takvimi', seasonP: 'Afişlerini tasarladığım buluşmalar. Birine tıkla, bütün görsellerini aç.',
    webT: 'Yedi akşam, yedi konuk', webP: 'Ocaktan marta süren, herkese açık ve ücretsiz çevrim içi buluşmalar.',
  },
  mtkb: {
    title: 'Milli Teknoloji Kulüpler Birliği', h: 'InnoMIS artık Milli Teknoloji Kulüpler Birliği’nde', tile: 'InnoMIS, TÜBİTAK’ın kulüpler birliğine kabul edildi.', member: 'MTKB’nin akredite üyesi', see: 'Üyeliği incele',
    lead: 'Yönetim kurulunda yer aldığım topluluk, TÜBİTAK’ın yürüttüğü birliğe akredite üye olarak kabul edildi.',
    whatT: 'Üyelik ne sağlıyor?', whatP: 'MTKB, üniversitelerin teknoloji ve girişimcilik kulüplerini buluşturuyor. Başvuruları TÜBİTAK değerlendiriyor, uygun bulduğu kulüpleri kabul ediyor.', source: 'TÜBİTAK’ta MTKB',
    gains: [['Kulüpler arası ağ', 'Başka üniversitelerin kulüpleriyle ortak proje geliştirme ve iş birliği.'], ['TÜBİTAK etkinliklerinde görev', 'Bilim ve teknoloji organizasyonlarında rol alma fırsatı.'], ['Eğitim ve mentorluk', 'Bütün üye kulüplere açık seminerler, atölyeler ve akran eğitimleri.'], ['Desteğe başvuru hakkı', 'Ölçütleri sağlayan kulüpler Kulüp Geliştirme Desteği’ne başvurabiliyor.']],
    newsT: 'Haberi Innox verdi', newsP: 'Kabul duyurusunu hikâye, gönderi ve kare boyutlarında tasarladım.',
  },
  picksT: 'Seçtiklerim', picksP: 'Yüzlerce iş arasından en sevdiklerim.', openAll: (n: number) => `Bütün işleri aç (${n} görsel)`,
  selected: 'Seçili işler', made: 'Donanım ve oyun', renderTag: '3B çizim', render: '3B çizim, gerçek fotoğraf değil', renderUi: '3B çizim. Ekrandaki arayüz gerçek.',
  misWide: 'Logosundan kapısındaki QR okuyucuya kadar bir zirve.', story: 'Hikâyeyi oku', storyFull: 'Tasarım ve kodun birlikte hikâyesi',
  steps: {
    lead: 'Konya’da bir teknoloji zirvesi. Görünen yüzünü çizdim, arkasında çalışan sistemi yazdım.',
    drew: 'Tasarladım', coded: 'Kodladım', both: 'Tasarladım ve kodladım',
    c1: ['Önce bir logo', 'O harfinin yerinde InnoMIS’in işareti var. Koyu, açık ve renkli zeminlerde, yatayda da dikeyde de aynı kalsın diye bütün sürümlerini hazırladım.'],
    c2: ['Sekiz konuşmacı, tek dil', 'Her konuşmacının kendi afişi, kapağı ve sahne ekranı oldu. Fotoğraf ve konu değişti, düzen hiç değişmedi.'],
    c3: ['Kayıt burada başladı', 'Program, konuşmacılar ve destekçiler tek panelden güncelleniyor. Sürpriz konuşmacı, belirlenen saate kadar sitede gizli kalıyor.'],
    c4: ['Kapıda tek okutma', 'Her katılımcı kendine ait bir bilet kodu alıyor. Görevli kodu okutunca kayıt anında doğrulanıyor. Dene, bilete adını yaz.'],
    c5: ['Işıklar açılınca', 'Sahne ekranları, karşılama roll-up’ı ve kırlangıç bayrak; salona giren herkes aynı dünyanın içindeydi.'],
    c6: ['Günün sonunda sertifika', 'Şablonu ben çizdim. Adı yerine yerleştiren, benzersiz numara veren ve toplu dağıtan sistemi de ben yazdım.'],
    yourName: 'Adın', placeholder: 'Adın Soyadın', ticket: 'Katılımcı bileti', sample: 'Örnek', when: '26 Nisan 2026', where: 'Taş Bina Kültür Merkezi, Konya', certAlt: 'MIS CONNECT’26 katılım sertifikası şablonu',
    more: 'Ayrıntılar', codeSide: 'Platformun ayrıntıları', designSide: 'Kimliğin ayrıntıları',
  },
  dev: 'Geliştirici', designSide: 'Tasarım', sides: 'Portfolyo seç',
  devRole: 'Geliştirici', desRole: 'Tasarımcı',
  english: 'İngilizce', groups: 'Topluluk',
  devPitch: 'Yapay zekâ, gömülü sistemler ve web platformları.', desPitch: 'Marka kimliği, afiş ve sosyal medya serileri.',
  devGo: 'Geliştirici portfolyosu', desGo: 'Tasarım portfolyosu',
  aboutTitle: 'Mühendislik okuyorum, ikisini de yapıyorum.',
  aboutText: 'Konya’da Elektrik-Elektronik Mühendisliği, uzaktan da Yönetim Bilişim Sistemleri okuyorum. En çok, yapay zekâ modellerini gömülü sistemlerde çalıştırmakla ilgileniyorum; projelerimin arayüzlerini de kendim çiziyorum. Hedefim, akıllı ve otonom sistemler üzerine AR-GE yapmak.',
  devH: 'Fikri çalışan ürüne çeviriyorum.', devLead: 'Etkinlik kapısındaki QR okuyucudan insansız deniz aracının yer istasyonuna kadar, tasarladığım sistemleri kendim kodluyorum.',
  desH: 'Topluluklara ve etkinliklere yüz veriyorum.', desLead: 'Bir zirvenin logosundan sahne ekranına, bir maskotun çıkartmasından ders serisine kadar.',
  more: 'Diğer işler', inspect: 'Projeyi incele',
  innoxT: 'Innox ile tanış', innoxP: 'InnoMIS’in maskotu Innox; çıkartmalarda, eğitim serilerinde ve duyurularda karşına çıkıyor.',
  galleryT: 'Bütün işler', toDes: 'Bir de tasarımcı yanım var', toDev: 'Bir de geliştirici yanım var',
  title: 'Yavuz Selim Yiğit | Geliştirici ve Tasarımcı',
  desc: 'Yavuz Selim Yiğit’in portfolyosu: yapay zekâ, gömülü sistemler, web platformları ve yüzlerce grafik tasarım işi.',
  skip: 'İçeriğe geç', menu: 'Menü', theme: 'Açık/koyu tema', language: 'Dil',
  projects: 'Projeler', design: 'Tasarım', about: 'Hakkımda', contact: 'İletişim',
  role: 'Yapay zekâ ve gömülü sistem geliştirici, UI/UX tasarımcısı',
  bio: 'Donanımdan buluta uçtan uca dijital ürünler geliştiren bir mühendis adayıyım. Açık kaynak, tasarım ve gömülü sistemlere meraklıyım.',
  write: 'Bana yaz', cv: 'CV’yi indir',
  wall: 'Tasarımlarımdan bir seçki', projectsLead: 'Etkinlik kapısındaki QR okuyucudan insansız deniz aracının yer istasyonuna.',
  misTitle: 'Bir zirvenin bütün yüzleri',
  misText: (n: number) => `MIS CONNECT'26 için logoyu, afişleri, sahne ekranlarını, flamayı ve sertifikayı sıfırdan tasarladım. Galeride bu zirveden ${n} parça var.`,
  misLink: 'Kimlik çalışmasını incele', allDesign: (n: number) => `${n} tasarımın tamamını gör`,
  awards: 'Ödüller',
  a1: 'Yılın Sosyal Medyayı En İyi Yöneten Topluluğu', a1o: 'Konya Büyükşehir Belediyesi Gençlik Meclisi, Nisan 2026',
  a1t: 'InnoMIS Community olarak, içerikleriyle gerçek etkileşim yaratan ve dijital iletişimi tutarlı kullanan topluluk seçildik ve 100 tam puan aldık. “En Tanınır” ve “En Yüksek Katılımlı Etkinlik” oylamalarını da ilk sırada bitirdik.', a1l: 'Resmî sonuç listesi (PDF)',
  a2: "Global Game Jam 2026 ikinciliği", a2o: 'InnoPark, Şubat 2026', a2t: '“Mask” temasıyla, kısıtlı sürede ekipçe geliştirdiğimiz Soul of the Mask ile ikinci olduk.', a2l: 'Oyunu incele',
  photoAlt: 'Yavuz Selim Yiğit, Topluluk Ödülleri töreninde kupasıyla',
  experience: 'Deneyim', education: 'Eğitim', tools: 'Kullandığım araçlar', certs: 'Sertifikalar',
  contactTitle: 'Bir fikrin mi var? Yaz, konuşalım.', form: { name: 'Adın', msg: 'Mesajın', send: 'Gönder', hint: 'Mesajın mail uygulamanda hazır açılır, oradan gönderirsin.', sent: 'Mail uygulaman açılmadıysa şu adrese yazabilirsin:', subject: (n: string) => `${n}, web sitesinden` }, phone: 'Telefon', otherMail: 'Diğer adresler', place: 'Konya ve Ankara',
  website: 'Siteye git', code: 'Kodu GitHub’da gör', tech: 'Teknolojiler', date: 'Tarih', with: 'Birlikte', next: 'Sıradaki proje', solo: 'Bağımsız proje',
  designLead: (n: number) => `Afişler, marka kimlikleri ve sosyal medya serileri. ${n} görsel, konularına göre toplandı.`,
  all: 'Tümü', pieces: (n: number) => `${n} görsel`, filter: 'Kategoriye göre süz', close: 'Kapat', prev: 'Önceki görsel', nextImg: 'Sonraki görsel',
  nf: 'Bu sayfa yok', nfText: 'Adres değişmiş ya da yanlış yazılmış olabilir.', home: 'Ana sayfaya dön',
};
const en: typeof tr = {
  org: 'Events', orgPitch: 'Summits, webinars, workshops and field trips.', orgGo: 'See the events', toOrg: 'There’s a backstage side too',
  events: {
    h: 'We put on days that bring people together.', lead: 'With the InnoMIS team, we fitted a summit, webinars, workshops and field trips into one academic year.',
    misP: 'A technology and career summit with eight speakers. I made its identity, stage screens and registration system.',
    seasonT: 'One year on the calendar', seasonP: 'Events I designed the posters for. Pick one to open all its artwork.',
    webT: 'Seven evenings, seven guests', webP: 'Free online talks open to everyone, from January to March.',
  },
  mtkb: {
    title: 'National Technology Clubs Union (MTKB)', h: 'InnoMIS has joined the National Technology Clubs Union', tile: 'InnoMIS was accepted into TÜBİTAK’s union of student clubs.', member: 'Accredited member of MTKB', see: 'See the membership',
    lead: 'The community whose board I sit on was accepted as an accredited member of MTKB, the union run by TÜBİTAK, Türkiye’s national research council.',
    whatT: 'What does membership bring?', whatP: 'MTKB brings together technology and entrepreneurship clubs at Turkish universities. TÜBİTAK reviews each application and admits the clubs that qualify.', source: 'MTKB at TÜBİTAK (Turkish)',
    gains: [['A network of clubs', 'Joint projects and partnerships with clubs at other universities.'], ['A role in TÜBİTAK events', 'Opportunities to take part in science and technology events.'], ['Training and mentoring', 'Seminars, workshops and peer training open to every member club.'], ['Access to funding calls', 'Clubs that meet the criteria can apply for the Club Development Grant.']],
    newsT: 'Innox broke the news', newsP: 'I designed the announcement in story, post and square formats.',
  },
  picksT: 'My picks', picksP: 'My favourites out of hundreds of pieces.', openAll: (n) => `Open all work (${n} images)`,
  selected: 'Selected work', made: 'Hardware and games', renderTag: '3D illustration', render: '3D illustration, not a photo', renderUi: '3D illustration. The interface on screen is real.',
  misWide: 'One summit, from its logo to the QR scanner at the door.', story: 'Read the story', storyFull: 'The full story, design and code together',
  steps: {
    lead: 'A technology summit in Konya. I drew the face people saw and wrote the system running behind it.',
    drew: 'Designed', coded: 'Coded', both: 'Designed and coded',
    c1: ['First, a logo', 'The InnoMIS mark stands in for the letter O. I prepared every version so it holds up on dark, light and coloured backgrounds, horizontal or stacked.'],
    c2: ['Eight speakers, one language', 'Every speaker got a poster, a cover and a stage screen. The photo and topic changed; the layout never did.'],
    c3: ['Registration started here', 'The programme, speakers and supporters are updated from one panel. The surprise speaker stays hidden on the site until a set time.'],
    c4: ['One scan at the door', 'Every attendee gets their own ticket code. A steward scans it and the registration is checked instantly. Try it: put your name on the ticket.'],
    c5: ['When the lights came on', 'Stage screens, a welcome roll-up and a swallowtail pennant: everyone who walked in was inside the same world.'],
    c6: ['A certificate to end the day', 'I drew the template. I also wrote the system that places the name, assigns a unique number and sends them out in bulk.'],
    yourName: 'Your name', placeholder: 'Your Name', ticket: 'Attendee ticket', sample: 'Sample', when: '26 April 2026', where: 'Taş Bina Cultural Centre, Konya', certAlt: 'MIS CONNECT’26 certificate of attendance template',
    more: 'Details', codeSide: 'More on the platform', designSide: 'More on the identity',
  },
  dev: 'Developer', designSide: 'Design', sides: 'Choose a portfolio',
  devRole: 'Developer', desRole: 'Designer',
  english: 'English', groups: 'Community',
  devPitch: 'AI, embedded systems and web platforms.', desPitch: 'Brand identities, posters and social media series.',
  devGo: 'Developer portfolio', desGo: 'Design portfolio',
  aboutTitle: 'I study engineering and do both.',
  aboutText: 'I study Electrical and Electronics Engineering in Konya and Management Information Systems by distance learning. What interests me most is running AI models on embedded systems, and I design the interfaces of my projects myself. My goal is R&D on intelligent and autonomous systems.',
  devH: 'I turn ideas into working products.', devLead: 'From the QR scanner at an event door to the ground station of an unmanned boat, I code the systems I design.',
  desH: 'I give communities and events a face.', desLead: 'From a summit’s logo to its stage screens, from a mascot’s stickers to a lesson series.',
  more: 'More work', inspect: 'View project',
  innoxT: 'Meet Innox', innoxP: 'Innox is the InnoMIS mascot. You’ll find it on stickers, in lesson series and in announcements.',
  galleryT: 'All work', toDes: 'I have a designer side too', toDev: 'I have a developer side too',
  title: 'Yavuz Selim Yiğit | Developer and Designer',
  desc: 'Portfolio of Yavuz Selim Yiğit: AI, embedded systems, web platforms and hundreds of graphic design pieces.',
  skip: 'Skip to content', menu: 'Menu', theme: 'Light/dark theme', language: 'Language',
  projects: 'Projects', design: 'Design', about: 'About', contact: 'Contact',
  role: 'AI and embedded systems developer, UI/UX designer',
  bio: 'I’m an engineering student building digital products end to end, from hardware to cloud. Keen on open source, design and embedded systems.',
  write: 'Email me', cv: 'Download CV',
  wall: 'A selection of my design work', projectsLead: 'From the QR scanner at an event door to the ground station of an unmanned boat.',
  misTitle: 'Every face of one summit',
  misText: (n) => `I designed the logo, posters, stage screens, pennant and certificate for MIS CONNECT'26 from scratch. The gallery holds ${n} pieces from it.`,
  misLink: 'See the identity project', allDesign: (n) => `See all ${n} designs`,
  awards: 'Awards',
  a1: 'Best Community in Social Media Management', a1o: 'Konya Metropolitan Municipality Youth Council, April 2026',
  a1t: 'InnoMIS Community was chosen for consistent digital communication and content that earns real engagement, with a full score of 100. We also came top of the vote for “Best Known” and “Best Attended Event”.', a1l: 'Official results (PDF, Turkish)',
  a2: 'Second place, Global Game Jam 2026', a2o: 'InnoPark, February 2026', a2t: 'Our team came second with Soul of the Mask, built against the clock on the theme “Mask”.', a2l: 'See the game',
  photoAlt: 'Yavuz Selim Yiğit holding the trophy at the Community Awards ceremony',
  experience: 'Experience', education: 'Education', tools: 'Tools I use', certs: 'Certificates',
  contactTitle: 'Got an idea? Write to me.', form: { name: 'Your name', msg: 'Your message', send: 'Send', hint: 'Your message opens in your mail app, ready to send.', sent: 'If your mail app did not open, write to:', subject: (n) => `${n}, via the website` }, phone: 'Phone', otherMail: 'Other addresses', place: 'Konya and Ankara, Türkiye',
  website: 'Visit site', code: 'View code on GitHub', tech: 'Technologies', date: 'Date', with: 'With', next: 'Next project', solo: 'Independent project',
  designLead: (n) => `Posters, brand identities and social media series. ${n} images, grouped by subject.`,
  all: 'All', pieces: (n) => (n === 1 ? '1 image' : `${n} images`), filter: 'Filter by category', close: 'Close', prev: 'Previous image', nextImg: 'Next image',
  nf: 'This page doesn’t exist', nfText: 'The address may have changed or been mistyped.', home: 'Back to home',
};
const de: typeof tr = {
  org: 'Events', orgPitch: 'Gipfel, Webinare, Workshops und Exkursionen.', orgGo: 'Events ansehen', toOrg: 'Hinter der Bühne bin ich auch',
  events: {
    h: 'Wir veranstalten Tage, die Menschen zusammenbringen.', lead: 'Mit dem InnoMIS-Team haben wir Gipfel, Webinare, Workshops und Exkursionen in ein Studienjahr gepackt.',
    misP: 'Ein Technologie- und Karrieregipfel mit acht Vortragenden. Identität, Bühnenbildschirme und Anmeldesystem stammen von mir.',
    seasonT: 'Ein Jahr im Kalender', seasonP: 'Events, deren Plakate ich gestaltet habe. Ein Klick öffnet alle Motive.',
    webT: 'Sieben Abende, sieben Gäste', webP: 'Kostenlose Online-Treffen für alle, von Januar bis März.',
  },
  mtkb: {
    title: 'Nationale Union der Technologieclubs (MTKB)', h: 'InnoMIS gehört jetzt zur Nationalen Union der Technologieclubs', tile: 'InnoMIS wurde in den Hochschulclub-Verbund von TÜBİTAK aufgenommen.', member: 'Akkreditiertes Mitglied der MTKB', see: 'Zur Mitgliedschaft',
    lead: 'Die Community, in deren Vorstand ich bin, wurde als akkreditiertes Mitglied in die MTKB aufgenommen. Träger ist TÜBİTAK, der türkische Forschungsrat.',
    whatT: 'Was bringt die Mitgliedschaft?', whatP: 'Die MTKB vernetzt Technologie- und Gründungsclubs türkischer Universitäten. TÜBİTAK prüft jede Bewerbung und nimmt geeignete Clubs auf.', source: 'MTKB bei TÜBİTAK (Türkisch)',
    gains: [['Ein Netzwerk von Clubs', 'Gemeinsame Projekte und Kooperationen mit Clubs anderer Universitäten.'], ['Mitwirkung bei TÜBİTAK', 'Möglichkeit, bei Wissenschafts- und Technologieveranstaltungen mitzuwirken.'], ['Schulung und Mentoring', 'Seminare, Workshops und Peer-Trainings für alle Mitgliedsclubs.'], ['Zugang zu Förderaufrufen', 'Clubs, die die Kriterien erfüllen, können die Club-Förderung beantragen.']],
    newsT: 'Innox überbrachte die Nachricht', newsP: 'Die Ankündigung habe ich als Story, Beitrag und Quadrat gestaltet.',
  },
  picksT: 'Meine Auswahl', picksP: 'Meine Favoriten aus Hunderten Arbeiten.', openAll: (n) => `Alle Arbeiten öffnen (${n} Bilder)`,
  selected: 'Ausgewählte Arbeiten', made: 'Hardware und Spiele', renderTag: '3D-Illustration', render: '3D-Illustration, kein Foto', renderUi: '3D-Illustration. Die Oberfläche auf dem Display ist echt.',
  misWide: 'Ein Gipfel, vom Logo bis zum QR-Scanner am Eingang.', story: 'Geschichte lesen', storyFull: 'Die ganze Geschichte: Design und Code zusammen',
  steps: {
    lead: 'Ein Technologiegipfel in Konya. Ich habe sein Gesicht gezeichnet und das System dahinter programmiert.',
    drew: 'Gestaltet', coded: 'Programmiert', both: 'Gestaltet und programmiert',
    c1: ['Zuerst ein Logo', 'Das InnoMIS-Zeichen steht für den Buchstaben O. Ich habe alle Varianten ausgearbeitet, damit es auf dunklem, hellem und farbigem Grund funktioniert, quer wie gestapelt.'],
    c2: ['Acht Vortragende, eine Sprache', 'Alle bekamen ein Plakat, ein Titelbild und einen Bühnenbildschirm. Foto und Thema wechselten, der Aufbau nie.'],
    c3: ['Hier begann die Anmeldung', 'Programm, Vortragende und Partner werden in einem Panel gepflegt. Der Überraschungsgast bleibt auf der Website bis zur festgelegten Uhrzeit verborgen.'],
    c4: ['Ein Scan am Eingang', 'Alle Gäste erhalten einen eigenen Ticketcode. Nach dem Scan wird die Anmeldung sofort geprüft. Probier es aus und schreib deinen Namen aufs Ticket.'],
    c5: ['Als das Licht anging', 'Bühnenbildschirme, Willkommens-Roll-up und Schwalbenschwanz-Fahne: Wer hereinkam, war mitten in derselben Welt.'],
    c6: ['Zum Abschluss ein Zertifikat', 'Die Vorlage habe ich gezeichnet. Auch das System, das den Namen einsetzt, eine eindeutige Nummer vergibt und alles gesammelt verschickt, stammt von mir.'],
    yourName: 'Dein Name', placeholder: 'Vorname Nachname', ticket: 'Teilnahmeticket', sample: 'Muster', when: '26. April 2026', where: 'Kulturzentrum Taş Bina, Konya', certAlt: 'Vorlage des Teilnahmezertifikats von MIS CONNECT’26',
    more: 'Details', codeSide: 'Mehr zur Plattform', designSide: 'Mehr zur Identität',
  },
  dev: 'Entwicklung', designSide: 'Design', sides: 'Portfolio wählen',
  devRole: 'Entwickler', desRole: 'Designer',
  english: 'Englisch', groups: 'Community',
  devPitch: 'KI, Embedded Systems und Webplattformen.', desPitch: 'Markenidentität, Plakate und Social-Media-Serien.',
  devGo: 'Entwickler-Portfolio', desGo: 'Design-Portfolio',
  aboutTitle: 'Ich studiere Technik und mache beides.',
  aboutText: 'Ich studiere Elektrotechnik und Elektronik in Konya und Wirtschaftsinformatik im Fernstudium. Am meisten interessiert mich, KI-Modelle auf eingebetteten Systemen auszuführen. Die Oberflächen meiner Projekte gestalte ich selbst. Mein Ziel ist F&E für intelligente und autonome Systeme.',
  devH: 'Ich mache aus Ideen funktionierende Produkte.', devLead: 'Vom QR-Scanner am Eventeingang bis zur Bodenstation eines unbemannten Boots: Ich programmiere, was ich entwerfe.',
  desH: 'Ich gebe Communitys und Events ein Gesicht.', desLead: 'Vom Logo eines Gipfels bis zur Bühne, vom Maskottchen-Sticker bis zur Lernserie.',
  more: 'Weitere Arbeiten', inspect: 'Projekt ansehen',
  innoxT: 'Das ist Innox', innoxP: 'Innox ist das Maskottchen von InnoMIS und taucht auf Stickern, in Lernserien und Ankündigungen auf.',
  galleryT: 'Alle Arbeiten', toDes: 'Ich habe auch eine Design-Seite', toDev: 'Ich habe auch eine Entwickler-Seite',
  title: 'Yavuz Selim Yiğit | Entwicklung und Design',
  desc: 'Portfolio von Yavuz Selim Yiğit: KI, Embedded Systems, Webplattformen und Hunderte Grafikdesign-Arbeiten.',
  skip: 'Zum Inhalt', menu: 'Menü', theme: 'Helles/dunkles Design', language: 'Sprache',
  projects: 'Projekte', design: 'Design', about: 'Über mich', contact: 'Kontakt',
  role: 'Entwicklung für KI und Embedded Systems, UI/UX-Design',
  bio: 'Ich studiere Ingenieurwesen und entwickle digitale Produkte von der Hardware bis zur Cloud. Mich begeistern Open Source, Design und Embedded Systems.',
  write: 'E-Mail schreiben', cv: 'Lebenslauf laden',
  wall: 'Eine Auswahl meiner Designs', projectsLead: 'Vom QR-Scanner am Eventeingang bis zur Bodenstation eines unbemannten Boots.',
  misTitle: 'Alle Gesichter eines Gipfels',
  misText: (n) => `Für MIS CONNECT'26 habe ich Logo, Plakate, Bühnenbildschirme, Fahne und Zertifikat von Grund auf gestaltet. Die Galerie zeigt ${n} Stücke davon.`,
  misLink: 'Zum Identity-Projekt', allDesign: (n) => `Alle ${n} Designs ansehen`,
  awards: 'Auszeichnungen',
  a1: 'Beste Community im Social-Media-Management', a1o: 'Jugendrat der Stadt Konya, April 2026',
  a1t: 'Die InnoMIS Community wurde für konsequente digitale Kommunikation und Inhalte mit echter Resonanz ausgezeichnet, mit vollen 100 Punkten. Auch bei den Abstimmungen „Bekannteste Community“ und „Bestbesuchtes Event“ lagen wir vorn.', a1l: 'Offizielle Ergebnisse (PDF, Türkisch)',
  a2: 'Zweiter Platz, Global Game Jam 2026', a2o: 'InnoPark, Februar 2026', a2t: 'Mit Soul of the Mask, unter Zeitdruck zum Thema „Mask“ entwickelt, wurde unser Team Zweiter.', a2l: 'Zum Spiel',
  photoAlt: 'Yavuz Selim Yiğit mit dem Pokal bei der Verleihung der Community Awards',
  experience: 'Erfahrung', education: 'Studium', tools: 'Meine Werkzeuge', certs: 'Zertifikate',
  contactTitle: 'Eine Idee? Schreib mir.', form: { name: 'Dein Name', msg: 'Deine Nachricht', send: 'Senden', hint: 'Die Nachricht öffnet sich fertig in deiner Mail-App, dort schickst du sie ab.', sent: 'Falls sich keine Mail-App geöffnet hat, schreib an:', subject: (n) => `${n}, über die Website` }, phone: 'Telefon', otherMail: 'Weitere Adressen', place: 'Konya und Ankara, Türkei',
  website: 'Zur Website', code: 'Code auf GitHub', tech: 'Technologien', date: 'Zeitraum', with: 'Zusammen mit', next: 'Nächstes Projekt', solo: 'Eigenes Projekt',
  designLead: (n) => `Plakate, Markenidentitäten und Social-Media-Serien. ${n} Bilder, nach Thema geordnet.`,
  all: 'Alle', pieces: (n) => (n === 1 ? '1 Bild' : `${n} Bilder`), filter: 'Nach Kategorie filtern', close: 'Schließen', prev: 'Vorheriges Bild', nextImg: 'Nächstes Bild',
  nf: 'Diese Seite gibt es nicht', nfText: 'Die Adresse wurde vielleicht geändert oder falsch eingegeben.', home: 'Zur Startseite',
};
export const ui = { tr, en, de };
