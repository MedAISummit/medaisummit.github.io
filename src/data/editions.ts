// The editions archive. This is the single source of truth for every year of the
// summit. To add a new year, append an entry to `editions` below (and drop any
// images into public/). Every page (home stats, the timeline, the archive list and
// each edition page) is generated from this data, so nothing else needs editing.

import { programme2026, type ProgrammeDay } from './programme-2026'
import { committee2026, type Committee } from './committee-2026'

export interface Speaker {
  name: string
  nameFa?: string
  // The URL slug for this speaker's talk page. Set it when the name is not written in Latin
  // script, because a slug derived from Persian letters comes out empty. These values are the
  // ones the summit's own database used, not a transliteration invented here.
  slug?: string
  // Not every speaker's affiliation was recorded, and inventing one is worse than omitting it.
  affiliation?: string
  // The role the speaker held at the time, as the summit's own database recorded it in English
  // ("Physician and Radiologist", "PhD in Medical Informatics"). Absent where no role was stored.
  role?: string
  // The talk title in English. Absent where only a Persian title was recorded, in which case the
  // speaker still appears in the list but has no talk page of their own.
  talk?: string
  talkFa?: string
  // The summit's own Telegram post announcing this talk. Fifteen of the sixteen 2025 talks have
  // one and no 2026 talk does. It is a link about the talk rather than about the person, so the
  // talk page carries it and the card does not.
  url?: string
  // A link to the speaker's own page elsewhere, almost always LinkedIn, taken from the summit's
  // stored social links. Deliberately separate from the card's own link, which goes to the talk
  // page on this site: a card that linked outward would invite the reader away from the record.
  profile?: string
  // Optional square headshot dropped into public/, e.g. '/speakers/faghani.jpg'.
  image?: string
  // Optional public recording, a YouTube watch URL or 11-character video id. Only set
  // when the exact video is verified; the talk page embeds it when present.
  video?: string
  // Optional short abstract. Only set from a verified source, never invented.
  abstract?: string
}

export interface Stat {
  value: string
  label: string
}

export interface Discipline {
  name: string
  count: number
}

export interface Edition {
  slug: string
  number: number
  year: number
  jalaliYear?: string
  title: string
  dates: string
  // ISO start/end dates, used for structured data. Optional.
  startDate?: string
  endDate?: string
  format: 'Online' | 'In person' | 'Hybrid'
  status: 'past' | 'upcoming'
  tagline: string
  summary: string
  stats: Stat[]
  disciplines: Discipline[]
  countries: string[]
  speakers: Speaker[]
  contentUrl?: string
  // What happened to this edition's recordings, in this edition's own terms.
  recordingsNote?: string
  // Where the recordings can be watched, when they are public. Omitted when they are not.
  recordingsUrl?: string
  // Optional wide key visual dropped into public/, e.g. '/editions/2025.jpg'.
  poster?: string
  // The programme exactly as it ran, when it survived the site it was published on.
  programme?: readonly ProgrammeDay[]
  // The people credited for this edition.
  committee?: readonly Committee[]
}

const tg = (n: number) => `https://t.me/MedAISummit/${n}`

export const editions: Edition[] = [
  {
    slug: '2026',
    number: 2,
    programme: programme2026,
    committee: committee2026,
    year: 2026,
    jalaliYear: '۱۴۰۵',
    title: 'Second Edition',
    dates: '28 to 30 October 2026',
    startDate: '2026-10-28',
    endDate: '2026-10-30',
    format: 'Hybrid',
    status: 'past',
    tagline: 'Three days on artificial intelligence in medicine, online and in Tehran.',
    summary:
      'The second MedAI Summit ran from 28 to 30 October 2026, online and with an in person track in Tehran. It carried 32 talks across three days, given by 36 speakers from Mayo Clinic, Stanford University School of Medicine, Karolinska Institute, University College London Hospitals, St. Jude Children\'s Research Hospital, the universities of Oslo, Bern, Alberta and British Columbia, and several Iranian medical universities. 449 people registered, and 490 certificates were issued to participants, speakers and the organising team.',
    stats: [
      { value: '449', label: 'Registered participants' },
      { value: '32', label: 'Talks' },
      { value: '36', label: 'Speakers' },
      { value: '490', label: 'Certificates issued' },
    ],
    // Only the countries that registrations actually recorded. Thirty five of the paid
    // registrations on the Persian site left the field empty, so this is a floor, not a total.
    countries: ['Iran', 'Pakistan', 'Germany', 'Turkey', 'Qatar', 'Egypt', 'Ghana', 'Afghanistan'],
    // No survey of fields of study was run for this edition, so there is nothing to chart. An
    // invented breakdown would look exactly like a real one, which is the reason this is empty.
    disciplines: [],
    recordingsNote:
      'The talks were recorded and shared privately with the people who bought access to them. They are not published here, and that access is now closed.',
    speakers: [
      { name: 'Ahmad Taherkhani', nameFa: 'احمد طاهرخانی', slug: 'ahmad-taherkhani', image: '/speakers/ahmad-taherkhani.webp', affiliation: 'Homeca', role: 'CEO', talkFa: 'پنل گفت‌و‌گو - چرا سلامت دیجیتال هنوز اون‌قدر که باید رشد نکرده؟', profile: 'https://www.homeca.ir/' },
      { name: 'Hamed Azizi', nameFa: 'حامد عزیزی', slug: 'hamed-azizi', image: '/speakers/hamed-azizi.webp', affiliation: 'Asanism', role: 'CEO', talkFa: 'پنل گفت‌و‌گو - روی تاریک و واقعی کارآفرینی', profile: 'https://www.asanism.com/' },
      { name: 'Moein Farghani', nameFa: 'معین فرقانی', slug: 'moein-farghani', image: '/speakers/moein-farghani.webp', affiliation: 'DoctorNext', role: 'Physician, R&D Lead', profile: 'https://www.linkedin.com/in/moien-forghani/' },
      { name: 'Sina Moradi', nameFa: 'سینا مرادی', slug: 'sina-moradi', image: '/speakers/sina-moradi.webp', affiliation: 'Summit', role: 'AI Engineer, Co-founder' },
      { name: 'Dr. Bradley Erickson', nameFa: 'دکتر بردلی اریکسون', slug: 'bradley-erickson', image: '/speakers/bradley-erickson.webp', affiliation: 'Mayo AI Lab', role: 'Neuroradiologist and Ex-director', talk: 'Research Ideas that make great grant proposals are not always good products and vice versa', talkFa: 'ایده‌های پژوهشی که پروپوزال‌های عالی می‌سازند، همیشه محصولات خوبی نیستند و برعکس', profile: 'https://www.linkedin.com/in/bradleyerickson/' },
      { name: 'Dr. Elham Mahmoudi', nameFa: 'دکتر الهام محمودی', slug: 'elham-mahmoudi', image: '/speakers/elham-mahmoudi.webp', affiliation: 'Adjunct Assistant Professor at Mayo Clinic', role: 'MD, MPH, PGY1 at CapitalIMRes', talk: 'When AI Joins the Care Team: Rethinking the Future of Clinical Practice', talkFa: 'وقتی هوش مصنوعی به تیم درمان می‌پیوندد: بازاندیشی در آیندهٔ طبابت بالینی', profile: 'https://www.linkedin.com/in/elham-mahmoudi-0739247b/' },
      { name: 'Eng. Abolfazl Sajedi', nameFa: 'مهندس ابوالفضل ساجدی', slug: 'abolfazl-sajedi', image: '/speakers/abolfazl-sajedi.webp', affiliation: 'Paziresh24', role: 'Co-Founder and CEO', talk: 'Leadership in Health-tech', talkFa: 'رهبری در حوزهٔ سلامت دیجیتال', profile: 'https://www.linkedin.com/in/aboulfazl-sajedi-48217596/' },
      { name: 'Dr. Alaa El-Hussuna', nameFa: 'دکتر علاء الحسّونه', slug: 'alaa-el-hu', image: '/speakers/alaa-el-hu.webp', affiliation: 'Aalborg University, Denmark', role: 'Colorectal Surgeon & Associate Professor of Surgery', talk: 'Modelling Surgical Intervention', talkFa: 'مدل‌سازی مداخلات جراحی', profile: 'https://www.linkedin.com/in/alaael-hussuna/' },
      { name: 'Dr. Mauricio Reyes', nameFa: 'دکتر ماوریسیو ریس', slug: 'mauricio-reyes', image: '/speakers/mauricio-reyes.webp', affiliation: 'University of Bern', role: 'Head of Medical Image Analysis Group, ARTORG Center', talk: 'Revamping Medical Imaging AI with the 3R\'s of Clinical AI', talkFa: 'نوسازی هوش مصنوعیِ تصویربرداری پزشکی با سه‌گانهٔ R در هوش مصنوعی بالینی', profile: 'https://www.linkedin.com/in/mauricioreyes/' },
      { name: 'Dr. Shahriar Faghani', nameFa: 'دکتر شهریار فغانی', slug: 'shahriar-faghani', affiliation: 'Adjunct Assistant Professor of Radiology, Mayo Clinic', role: 'Radiology Resident, University of Pennsylvania', talk: 'Rapid Fire Updates in AI!', talkFa: 'مرور سریع تحولات هوش مصنوعی: چه چیزهایی جدیدند، چه چیزهایی اهمیت دارند و قدم بعدی چیست؟', profile: 'https://www.linkedin.com/in/shahriar-faghani-7b468082/' },
      { name: 'Dr. Joobin Khadamy', nameFa: 'دکتر ژوبین خادمی', slug: 'joobin-khadamy', image: '/speakers/joobin-khadamy.webp', affiliation: 'Karolinska Institute', role: 'Ophthalmologist & AI Researcher', talk: 'AI-Augmented Scientific Ecosystems: Redefining Medical Conferences', talkFa: 'اکوسیستم‌های علمیِ تقویت‌شده با هوش مصنوعی: بازتعریف کنفرانس‌های پزشکی', profile: 'https://www.linkedin.com/in/dr-joobin-khadamy-md/' },
      { name: 'Dr. Paul Yi', nameFa: 'دکتر پاول یی', slug: 'paul-yi', affiliation: 'St. Jude Children’s Research Hospital, USA', role: 'Physician and Radiologist', talk: 'Beyond AUROC: Evaluating the Performance, Trustworthiness, and Clinical Utility of AI in Radiology', talkFa: 'فراتر از AUROC: ارزیابی عملکرد، اعتمادپذیری و کاربرد بالینی هوش مصنوعی در رادیولوژی', profile: 'https://www.linkedin.com/in/paulyimd/' },
      { name: 'Prof. Ingrid Rożyło-Kalinowska', nameFa: 'دکتر اینگرید روژیلو-کالینوفسکا', slug: 'ngrid-ryo-kalinowska', affiliation: 'Full Professor, Medical University of Lublin', role: 'MD, PhD, Specialist in Radiology and Diagnostic Imaging', talk: 'Artificial Intelligence in Dentomaxillofacial Radiology: From Algorithms to Clinical Decision-Making', talkFa: 'هوش مصنوعی در رادیولوژی دنتومکزیلوفاسیال: از الگوریتم‌ها تا تصمیم‌گیری بالینی', profile: 'https://www.linkedin.com/in/ingrid-różyło-kalinowska-02058786/' },
      { name: 'Dr. Parisa Soltani', nameFa: 'دکتر پریسا سلطانی', slug: 'parisa-soltani', affiliation: 'Researcher at OMFS-IMPATH', role: 'DDS – Specialization in Oral and Maxillofacial Radiology', talk: 'Artificial Intelligence in Dental Applications: A Guide for Researchers', talkFa: 'هوش مصنوعی در کاربردهای دندانپزشکی: راهنمایی برای پژوهشگران', profile: 'https://www.linkedin.com/in/parisa-soltani-025613135/' },
      { name: 'Dr. Fahimeh Palizban', slug: 'fahimeh-palizban', talk: 'From Genome to Therapeutic Target: How Deep Learning and AI Agents Turn Omics Data into Therapeutic Hypotheses', talkFa: 'از ژنوم تا هدف درمانی: چگونه یادگیری عمیق و عامل‌های هوش مصنوعی، داده‌های اُمیکس را به فرضیه‌های درمانی تبدیل می‌کنند؟' },
      { name: 'Dr. Ali Ganjizadeh', nameFa: 'دکتر علی گنجی‌زاده', slug: 'ali-ganjizadeh', image: '/speakers/ali-ganjizadeh.webp', affiliation: 'HOPPR', role: 'AI Product Manager & Physician-scientist', talk: 'The model is not the hard part.', talkFa: 'مدل، بخش سخت ماجرا نیست.', profile: 'https://www.linkedin.com/in/magnooj/' },
      { name: 'Dr. Mahdi Tavakoli', nameFa: 'دکتر مهدی توکلی', slug: 'mahdi-tavakoli', affiliation: 'University of Alberta', role: 'Professor & Senior UA Engineering Research Chair in Healthcare Robotics', talk: 'From Shared Autonomy to Learned Autonomy in Surgical Robotics', talkFa: 'از خودمختاری مشترک تا خودمختاری آموخته‌شده در رباتیک جراحی', profile: 'https://www.linkedin.com/in/mahditavakoli/' },
      { name: 'Dr. Vahid Seifi', nameFa: 'دکتر وحید سیفی', slug: 'vahid-seifi', image: '/speakers/vahid-seifi.webp', affiliation: 'Swiss Olympic Medical Center, Lausanne', role: 'Sports & Exercise Medicine Physician', talk: 'AI in injury prevention in professional Athletes', talkFa: 'هوش مصنوعی در پیشگیری از آسیب در ورزشکاران حرفه‌ای', profile: 'https://www.linkedin.com/in/vahidseifi/' },
      { name: 'Dr. Fatemeh Ghorbani', nameFa: 'دکتر فاطمه قربانی', slug: 'fatemeh-ghorbani', image: '/speakers/fatemeh-ghorbani.webp', affiliation: 'Shahid Beheshti University of Medical Sciences', role: 'Associate Professor of Pharmaceutics and Pharmaceutical Nanotechnology', talk: 'The AI revolution in the pharmaceutical industry', talkFa: 'انقلاب هوش مصنوعی در صنعت دارو', profile: 'https://www.linkedin.com/in/fatemeh-ghorbani-bidkorpeh-84841a41/' },
      { name: 'Dr. Hamed Tabatabaei Ghomi', nameFa: 'دکتر حامد طباطبایی قمی', slug: 'hamed-tabatabaei-ghomi', image: '/speakers/hamed-tabatabaei-ghomi.webp', affiliation: 'Optibrium, Cambridge (UK)', role: 'Head of Research', talk: 'AI-Powered Antibody Design', talkFa: 'طراحی پادتن با کمک هوش مصنوعی', profile: 'https://www.linkedin.com/in/hamed-tg/' },
      { name: 'Dr. Sepehr Fekrazad', nameFa: 'دکتر سپهر فکرآزاد', slug: 'sepehr-fekrazad', affiliation: 'Massachusetts Eye and Ear Infirmary', role: 'MD - Postdoctoral Research Fellow', talk: 'From Data to Decisions: Multimodal AI for Personalized Glaucoma Care', talkFa: 'از داده تا تصمیم: هوش مصنوعی چندوجهی برای مراقبت شخصی‌سازی‌شده از بیماران مبتلا به گلوکوم' },
      { name: 'Dr. Hakan Amasya', nameFa: 'دکتر هاکان آماسیا', slug: 'hakan-amasya', image: '/speakers/hakan-amasya.webp', affiliation: 'Istanbul University-Cerrahpaşa', role: 'Oral & Maxillofacial Radiologist', talk: 'AI in Dental Care: Current Applications and Future Directions', talkFa: 'هوش مصنوعی در دندان‌پزشکی: کاربردهای کنونی و مسیرهای آینده', profile: 'https://www.linkedin.com/in/hakan-amasya-593b17218/' },
      { name: 'Dr. Ahmadreza Zarifian', nameFa: 'دکتر احمدرضا ظریفیان', slug: 'ahmadreza-zarifian', image: '/speakers/ahmadreza-zarifian.webp', affiliation: 'University College London Hospitals', role: 'Histopathology Specialty Trainee', talkFa: 'پاتولوژی محاسباتی در مسیر تشخیص سرطان: از تشخیص تومور تا طبقه‌بندی مولکولی', profile: 'https://www.linkedin.com/in/zarifian/' },
      { name: 'Dr. Azar Kazemi', nameFa: 'دکتر آذر کاظمی', slug: 'azar-kazemi', affiliation: 'Technical University of Munich', role: 'PhD in Medical Informatics', talk: 'Beyond Accuracy: From Foundation Models to Clinically Reliable Computational Pathology', talkFa: 'فراتر از دقت: از مدل‌های پایه تا پاتولوژی محاسباتی قابل‌اعتماد در بالین', profile: 'https://www.linkedin.com/in/azar-kazemi/' },
      { name: 'Dr. Arman Rahmim', nameFa: 'دکتر آرمان رحمیم', slug: 'arman-rahmim', image: '/speakers/arman-rahmim.webp', affiliation: 'University of British Columbia, Canada', role: 'Professor of Radiology & Physics', talk: 'Towards Trustworthy Medical Imaging AI Ecosystems for Bedside Impact: Medical Imaging AI Needs Serious Rethinking & Redoing!', talkFa: 'به‌سوی اکوسیستم‌های قابل‌اعتماد هوش مصنوعی در تصویربرداری پزشکی برای اثرگذاری بالینی: هوش مصنوعیِ تصویربرداری پزشکی به بازاندیشی و بازسازی جدی نیاز دارد!', profile: 'https://www.linkedin.com/in/rahmim/' },
      { name: 'Dr. Amirreza Mahbod', nameFa: 'دکتر امیررضا مهبد', slug: 'amirreza-mahbod', affiliation: 'Danube Private University', role: 'Ph.D. in Medical Informatics, Biostatistics, and Complex Systems', talk: 'Nuclei Instance Segmentation in Digital Pathology: A Comprehensive End-to-End AI Pipeline', talkFa: 'سگمنتیشن نمونه‌ای هسته‌های سلولی در پاتولوژی دیجیتال: یک خط لوله جامع AI از ابتدا تا انتها', profile: 'https://www.linkedin.com/in/amirreza-mahbod/' },
      { name: 'Prof. Hamidreza Saligheh Rad', nameFa: 'دکتر حمیدرضا سلیقه‌راد', slug: 'hamidreza-saligherad', affiliation: 'Professor at Tehran University of Medical Sciences; Founder of KIO Medical Ltd.', role: 'PhD in Telecommunications Engineering', talk: 'Artificial Intelligence in Neurology and Neuroradiology: From Quantitative MRI to Precision Neuroimaging', talkFa: 'هوش مصنوعی در نورولوژی و نورورادیولوژی: از MRI کمی تا نورو ایمیجینگ دقیق', profile: 'https://www.linkedin.com/in/hamidreza-saligheh-rad-7127021a/' },
      { name: 'Dr. Fatemeh Hajipour', nameFa: 'دکتر فاطمه حاجی‌پور', slug: 'fatemeh-hajipour', image: '/speakers/fatemeh-hajipour.webp', affiliation: 'Parsian Pharmaceutical co.', role: 'Pharmacist & PhD Researcher in Medicinal Chemistry', talk: 'How Artificial Intelligence Is Transforming the Pharmaceutical Value Chain from Molecules to Patients', talkFa: 'چگونه هوش مصنوعی زنجیرهٔ ارزش دارو را از مولکول تا بیمار دگرگون می‌کند', profile: 'https://www.linkedin.com/in/fatemeh-hajipour-3a2b6222a/' },
      { name: 'Dr. Abbas Tariverdi', nameFa: 'دکتر عباس تاری‌وردی', slug: 'abbas-tariverdi', image: '/speakers/abbas-tariverdi.webp', affiliation: 'University of Oslo', role: 'Researcher', talk: 'AI-Native Agents in Rehabilitation Medicine: Clinical Recall, Differential Diagnosis and Red-Flag Detection', talkFa: 'عامل‌های ذاتاً مبتنی بر هوش مصنوعی در طب توان‌بخشی: یادآوری بالینی، تشخیص افتراقی و شناسایی علائم هشدار', profile: 'https://www.linkedin.com/in/abbasta/' },
      { name: 'Dr. Emmanouil Karampinis', nameFa: 'دکتر امانوئیل کارامپینیس', slug: 'emanoel', affiliation: 'Aristotle University of Thessaloniki', role: 'Academic Associate in Dermatology', talk: 'Artificial Intelligence in Dermatology: From Early Applications to the Future of Diagnosis and Treatment', talkFa: 'هوش مصنوعی در پوست و مو: از اولین کاربردها تا آینده تشخیص و درمان', profile: 'https://www.linkedin.com/in/emmanouil-karampinis-559614334/' },
      { name: 'Prof. Hamidreza Marateb', nameFa: 'دکتر حمیدرضا مراتب', slug: 'hamid-marateb', affiliation: 'Senior Researcher UPC', role: 'PhD in Biomedical Engineering', talk: 'From Prototype to Patient: Trustworthy AI in Cardiology — From ECG Deep Learning to Clinical Deployment', talkFa: 'اعتماد به هوش مصنوعی در پزشکی قلب: مسیر هوش مصنوعی از نوار قلب تا بالین', profile: 'https://www.linkedin.com/in/hamid-reza-marateb-66526493/' },
      { name: 'Dr. Ali Nowroozi', nameFa: 'دکتر علی نوروزی', slug: 'ali-nowroozi', affiliation: 'Stanford University School of Medicine', role: 'Physician-Scientist in Biomedical Data Science', talk: 'Applications of AI in Radiology in the Era of VLMs and AI Agents', talkFa: 'کاربردهای AI در رادیولوژی در عصر VLMها و Agentها', profile: 'https://www.linkedin.com/in/ali-nrz/' },
      { name: 'Dr. Ali Fathi Jouzdani', nameFa: 'دکتر علی فتحی جوزدانی', slug: 'ali-fathi', affiliation: 'IPM & VirCollab', role: 'Physician', talk: 'Implementation Science: Bridging the Gap Between AI Innovation and Clinical Practice in Medical Imaging', talkFa: 'علم پیاده‌سازی چیست؟ پر کردن شکاف میان نوآوری در هوش مصنوعی و کاربرد بالینی در تصویربرداری پزشکی', profile: 'https://www.linkedin.com/in/ali-fathi-jouzdani-47b5711a6/' },
      { name: 'Dr. Seyed Mohammad Ayyoubzadeh', nameFa: 'دکتر سید محمد ایوب‌زاده', slug: 'mohammad-ayyob', affiliation: 'Tehran University of Medical Science', role: 'PhD in Medical Bioinformatics', talk: 'From Prediction to Clinical Practice: How Can We Translate AI Research into Real-World Medical Applications?', talkFa: 'از پیش‌بینی تا کاربرد بالینی: چگونه پژوهش‌های هوش مصنوعی را وارد دنیای واقعی پزشکی کنیم؟', profile: 'https://www.linkedin.com/in/seyed-mohammad-ayyoubzadeh-530b0010a/' },
      { name: 'Dr. Sajjad Gharaghani', nameFa: 'دکتر سجاد قرقانی', slug: 'sajjad-gharaghani', affiliation: 'Associate Professor of Bioinformatics and AI-Driven Drug Design', role: 'PhD - Chemoinformatics', talk: 'From Drug Discovery to Precision Medicine: How Artificial Intelligence Is Changing the Future of Medicine', talkFa: 'از کشف دارو تا پزشکی دقیق: هوش مصنوعی چگونه آیندهٔ پزشکی را دگرگون می‌کند؟', profile: 'https://www.linkedin.com/in/sajjad-gharaghani-6282978a' },
      { name: 'Dr. Jafar Zamani', nameFa: 'دکتر جعفر زمانی', slug: 'jafar-zamani', affiliation: 'Stanford University School of Medicine', role: 'Ph.D. in Electrical Engineering', talk: 'Multimodal AI for Predicting Alzheimer\'s Disease Pathology', talkFa: 'هوش مصنوعی چندوجهی برای پیش‌بینی آسیب‌شناسی بیماری آلزایمر', profile: 'https://www.linkedin.com/in/jafar-zaman/' },
    ],
  },
  {
    slug: '2025',
    number: 1,
    year: 2025,
    jalaliYear: '۱۴۰۴',
    title: 'First Edition',
    dates: '30 and 31 October 2025',
    startDate: '2025-10-30',
    endDate: '2025-10-31',
    format: 'Online',
    status: 'past',
    tagline: 'The first international online summit on artificial intelligence in medicine.',
    summary:
      'The first MedAI Summit ran online on 30 and 31 October 2025. More than 500 participants from Iran, Colombia, India and Tajikistan joined 16 talks and workshops over two days, with speakers from Mayo Clinic, the World Health Organization, the Icahn School of Medicine at Mount Sinai and four Iranian medical universities. All sixteen were recorded and subtitled in English, and all sixteen are public on the summit\'s YouTube channel.',
    recordingsNote:
      'Every session was recorded and subtitled in English, and every one of them is public on the summit\'s YouTube channel.',
    recordingsUrl: 'https://www.youtube.com/@medaisummit',
    stats: [
      { value: '500+', label: 'Participants' },
      { value: '16', label: 'Talks and workshops' },
      { value: '9,000', label: 'Person-hours' },
      { value: '4', label: 'Countries' },
    ],
    countries: ['Iran', 'Colombia', 'India', 'Tajikistan'],
    disciplines: [
      { name: 'Medicine', count: 331 },
      { name: 'Dentistry', count: 35 },
      { name: 'Engineering and computer science', count: 31 },
      { name: 'Nursing', count: 15 },
      { name: 'Pharmacy', count: 13 },
      { name: 'Radiotherapy', count: 6 },
      { name: 'Laboratory sciences', count: 4 },
      { name: 'Biotechnology', count: 4 },
      { name: 'Other fields', count: 8 },
    ],
    speakers: [
      { name: 'Dr. Shahriar Faghani', image: '/speakers/shahriar-faghani.webp', nameFa: 'دکتر شهریار فغانی', affiliation: 'Mayo Clinic', talk: 'Uncertainty of AI models in radiology', talkFa: 'عدم قطعیت مدل‌های هوش‌مصنوعی در رادیولوژی', url: tg(18), video: 'mEZrsJa4C54' },
      { name: 'Dr. Zeinab Barzegar', image: '/speakers/zeinab-barzegar.webp', nameFa: 'دکتر زینب برزگر', affiliation: 'IUMS', talk: 'Smart medicine and the road ahead', talkFa: 'پزشکی هوشمند و آینده‌ی پیش‌رو', url: tg(47), video: 'b3408fYyyz4' },
      { name: 'Dr. Mohammad-Hossein Nabian', image: '/speakers/mohammad-hossein-nabian.webp', nameFa: 'دکتر محمدحسین نبیان', affiliation: 'TUMS', talk: 'AI in predicting pediatric orthopedic abnormalities', talkFa: 'هوش‌مصنوعی در پیش‌بینی ناهنجاری‌های ارتوپدی اطفال', url: tg(49), video: 'UgFpQS00gtg' },
      { name: 'Dr. Parisa Soltani', image: '/speakers/parisa-soltani.webp', nameFa: 'دکتر پریسا سلطانی', affiliation: 'UNIN', talk: 'AI for reducing metal artifacts in CBCT imaging', talkFa: 'هوش مصنوعی در کاهش آرتیفکت فلزی در تصاویر CBCT', url: tg(45), video: 'e4AZI0z5K4Q' },
      { name: 'Dr. Ali Bozorgi', image: '/speakers/ali-bozorgi.webp', nameFa: 'دکتر علی بزرگی', affiliation: 'TUMS', talk: 'AI in early detection and prediction of cardiovascular disease', talkFa: 'هوش‌مصنوعی در تشخیص و پیش‌بینی زودهنگام بیماری‌های قلبی‌عروقی', url: tg(29), video: 'hdmKSUQri3A' },
      { name: 'Dr. Sahel Hassanzadeh', image: '/speakers/sahel-hassanzadeh.webp', nameFa: 'دکتر ساحل حسن‌زاده', affiliation: 'SBMU', talk: 'AI in dentistry: from past to present', talkFa: 'هوش‌مصنوعی در دندان‌پزشکی؛ از گذشته تا امروز', url: tg(24), video: 'tMXRKzv-KrU' },
      { name: 'Dr. Pouria Rouzrokh', image: '/speakers/pouria-rouzrokh.webp', nameFa: 'دکتر پوریا روزرخ', affiliation: 'Mayo Clinic', talk: 'Agentic AI in radiology', talkFa: 'هوش‌مصنوعی Agentic در رادیولوژی', url: tg(20), video: '-_JWyKnHQFI' },
      { name: 'Dr. Reza Shahnazar', image: '/speakers/reza-shahnazar.webp', nameFa: 'دکتر رضا شاه‌نظر', affiliation: 'Digikala', talk: 'Building Generative AI applications', talkFa: 'ساختن اپلیکیشن‌های مبتنی بر Generative AI', url: tg(22), video: '-qgK8OIWocQ' },
      { name: 'Dr. Ehsan Saraee', image: '/speakers/ehsan-saraee.webp', nameFa: 'دکتر احسان سرائی', affiliation: 'TUMS', talk: 'Ethics and safety of medical data in the AI era', talkFa: 'ملاحظات اخلاقی و ایمنی داده‌های پزشکی در عصر هوش مصنوعی', url: tg(52), video: 'JjlrOmX6z9k' },
      { name: 'Dr. Amirahmad Safavi', image: '/speakers/amirahmad-safavi.webp', nameFa: 'دکتر امیراحمد صفوی', affiliation: 'ISMMS', talk: 'Building a multicenter pancreatic cancer data pipeline in Iran', talkFa: 'توسعه‌ی خط داده چندمرکزی کنسر پانکراس در ایران', url: tg(37), video: '_j3loTFjsMM' },
      { name: 'Dr. Reyhaneh Shourgeshti', image: '/speakers/reyhaneh-shourgeshti.webp', nameFa: 'دکتر ریحانه شورگشتی', affiliation: 'WHO', talk: 'AI in detecting oral lesions', talkFa: 'کاربرد هوش‌مصنوعی در تشخیص ضایعات دهانی', url: tg(39), video: 'TXt7vUsIWyI' },
      { name: 'Dr. Akbar Shafiee', image: '/speakers/akbar-shafiee.webp', nameFa: 'دکتر اکبر شفیعی', affiliation: 'TUMS', talk: 'AI for remote monitoring and personalized cardiovascular care', talkFa: 'هوش‌مصنوعی در نظارت از راه دور و شخصی‌سازی‌ مراقبت‌های قلبی‌عروقی', url: tg(42), video: 'U8cuWWnRWFE' },
      { name: 'Eng. Ali Jafarabadi', image: '/speakers/ali-jafarabadi.webp', nameFa: 'مهندس علی جعفرآبادی', affiliation: 'SATRAP INC', talk: 'AI: from hype to productivity', talkFa: 'هوش‌مصنوعی؛ از هیاهو تا بهره‌وری', url: tg(43), video: 'fpOMjf9lg5c' },
      { name: 'Dr. Hamidreza Saligheh Rad', image: '/speakers/hamidreza-saligheh-rad.webp', nameFa: 'دکتر حمیدرضا سلیقه‌راد', affiliation: 'TUMS', talk: "AI in service of Alzheimer's diagnosis", talkFa: 'هوش‌مصنوعی در خدمت تشخیص بیماری آلزایمر', url: tg(27), video: 'rRhSzICYsDI' },
      { name: 'Dr. Soroush Nematollahi', image: '/speakers/soroush-nematollahi.webp', nameFa: 'دکتر سروش نعمت‌الهی', affiliation: 'TUMS', talk: 'Seeing inside the black box of AI', talkFa: 'دیدن درون جعبه‌سیاه هوش‌مصنوعی', url: tg(32), video: 'M5rj178NS1I' },
      { name: 'Eng. Shayan Salehi', nameFa: 'مهندس شایان صالحی', slug: 'shayan-salehi', talk: 'Large Language Models and Textual Attacks (Jailbreaking)', talkFa: 'آشنایی با مدل‌های زبانی بزرگ و حملات متنی (Jailbreaking)', video: 'uwU8zK600Uw' },
    ],
  },
]

/** Editions that already happened, newest first. */
export const pastEditions = editions
  .filter((e) => e.status === 'past')
  .sort((a, b) => b.year - a.year)

export const getEdition = (slug: string) => editions.find((e) => e.slug === slug)

/** Distinct institutions across every edition, for the home page. */
export const allAffiliations = Array.from(
  new Set(editions.flatMap((e) => e.speakers.map((s) => s.affiliation).filter((a): a is string => Boolean(a)))),
)

/** A URL-safe slug from a speaker's name, honorifics dropped. */
export const speakerSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/^(dr|eng|prof|mr|ms|mrs)\.?\s+/i, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/**
 * The slug to use in a talk URL. A recorded slug wins, because deriving one from a name written in
 * Persian letters yields an empty string, and twelve of the 2026 speakers are recorded that way.
 */
export const talkSlug = (speaker: Speaker) => speaker.slug || speakerSlug(speaker.name)

/** A speaker whose talk title survived in at least one language, which is what a page needs. */
export type SpeakingSpeaker = Speaker & ({ talk: string } | { talkFa: string })

/**
 * Whether this speaker gets a talk page of their own.
 *
 * A title in either language is enough. Gating on the English title alone hid four Persian only
 * talks whose page content, biography included, the archive already held: two of them panels that
 * never reached the English site at all. The page heads itself in whichever language survived.
 */
// Thirty one of the stored profile links go to LinkedIn and two to a company site, so the label
// says which rather than leaving the reader to guess where an outward link lands.
export const profileLabel = (url: string): string => {
  // Compare the host exactly, not with a substring test: 'linkedin.com' appearing anywhere in a
  // URL is not the same as the link going there.
  const host = url.replace(/^https?:\/\//i, '').split('/')[0].toLowerCase()
  return host === 'linkedin.com' || host.endsWith('.linkedin.com') ? 'Profile on LinkedIn' : 'Website'
}

export const hasTalkPage = (s: Speaker): s is SpeakingSpeaker => Boolean(s.talk || s.talkFa)

/** The heading for a talk, and whether it is the Persian one, so the markup can say so. */
export const talkHeading = (s: Speaker): { text: string; fa: boolean } =>
  s.talk ? { text: s.talk, fa: false } : { text: s.talkFa ?? '', fa: true }

export interface Talk {
  edition: Edition
  speaker: SpeakingSpeaker
  slug: string
}

/**
 * Every talk across all editions, flattened, each with its own slug.
 *
 * This list is what generates the talk pages, so a speaker with no title in either language is
 * left out: a page whose heading is blank is worse than no page. Those speakers still appear in
 * their edition's speaker list.
 */
export const allTalks: Talk[] = editions.flatMap((e) =>
  e.speakers.filter(hasTalkPage).map((speaker) => ({ edition: e, speaker, slug: talkSlug(speaker) })),
)

/**
 * The same person's talk in another edition, where there is one.
 *
 * Three people spoke at both. Matching on the slug alone finds two of them and misses the third,
 * because the two databases spelled one family name differently and so produced two slugs for
 * one person: hamidreza-saligheh-rad in 2025 and hamidreza-saligherad in 2026. The Persian
 * spelling is identical in both rows, which is the signal that settles it, so a match is the same
 * slug or the same Persian name. No pair of different people in these two editions shares
 * either, which was checked against the data rather than assumed.
 */
export const talksElsewhere = (talk: Talk): Talk[] =>
  allTalks.filter(
    (other) =>
      other.edition.slug !== talk.edition.slug &&
      (other.slug === talk.slug ||
        Boolean(other.speaker.nameFa && other.speaker.nameFa === talk.speaker.nameFa)),
  )

/** Resolve one talk from an edition slug and a talk slug. */
export const getTalk = (editionSlug: string, slug: string): Talk | undefined => {
  const edition = getEdition(editionSlug)
  if (!edition) return undefined
  const speaker = edition.speakers.find((s): s is SpeakingSpeaker => hasTalkPage(s) && talkSlug(s) === slug)
  return speaker ? { edition, speaker, slug } : undefined
}
