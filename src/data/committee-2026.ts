// The people credited on the Tehran site's committees page, approved rows only. That page
// showed a standardised portrait with the name and role rendered into the image. Those
// images are not reproduced here: the name is baked into the picture, so a Persian portrait
// on an English page would show a name the page does not. The same roster is text instead.
// About 42 of the 67 portrait files do still exist locally under Test-Website, so this is a
// choice rather than a loss.
// Contact addresses, departments and responsibilities are left out: the public page never
// showed them.

export type CommitteeMember = {
  readonly name: string
  readonly nameFa?: string
  readonly role?: string
  readonly roleFa?: string
  readonly affiliation?: string
  readonly link?: string
}

export type Committee = {
  readonly key: string
  readonly title: string
  readonly members: readonly CommitteeMember[]
}

export const committee2026: readonly Committee[] = [
  {
    key: 'advisory',
    title: 'Advisory board',
    members: [
      {
        name: 'Dr. Elham Mahmoudi',
        nameFa: 'دکتر الهام محمودی',
        role: 'Cardiologist, MD, MPH',
        roleFa: 'دستیار پزشکی داخلی، مرکز درمانی دانشگاهی کپیتال ریج',
        affiliation: 'Adjunct Assistant Professor at Mayo Clinic',
        link: 'https://www.linkedin.com/in/elham-mahmoudi-0739247b',
      },
      {
        name: 'Dr. Shahriar Faghani',
        nameFa: 'دکتر شهریار فغانی',
        role: 'Radiology Resident, University of Pennsylvania',
        roleFa: 'دستیار رادیولوژی، دانشگاه پنسیلوانیا',
        affiliation: 'Adjunct Assistant Professor of Radiology, Mayo Clinic',
        link: 'https://www.linkedin.com/in/shahriar-faghani-7b468082/',
      },
      {
        name: 'Dr. Amir Safavi',
        nameFa: 'دکتر امیر صفوی',
        role: 'MD, MBA',
        roleFa: 'پزشک',
        affiliation: 'Doctoral Researcher at Insel Gruppe',
        link: 'https://www.linkedin.com/in/am1rsafavi/',
      },
      {
        name: 'Dr. Hamidreza Saligheh Rad',
        nameFa: 'دکتر حمیدرضا سلیقه‌راد',
        role: 'PhD, Associate Professor at TUMS',
        roleFa: 'دکتری مهندسی برق، دانشگاه کوئینز کانادا',
        affiliation: 'Founder and Investor at KIO Medical LTD',
        link: 'https://www.linkedin.com/in/hamidreza-saligheh-rad-7127021a/',
      },
      {
        name: 'Dr. Parisa Soltani',
        nameFa: 'دکتر پریسا سلطانی',
        role: 'DDS, MSc, PhD',
        roleFa: 'دندانپزشک ',
        affiliation: 'Assistant Professor at MUI',
        link: 'https://www.linkedin.com/in/parisa-soltani-025613135/',
      },
    ],
  },
  {
    key: 'organizing',
    title: 'Organizing committee',
    members: [
      {
        name: 'Sina Moradi',
        role: 'Founder, CEO/CPO & Member of Coordination Staff',
        roleFa: 'بنیان‌گذار، مدیرعامل/مدیر ارشد محصول و عضو تیم هماهنگی',
        link: 'https://www.linkedin.com/in/sinusealpha',
      },
      {
        name: 'Nima Moradi',
        role: 'VP, CFO, Design Lead & Member of Coordination Staff',
        roleFa: 'معاون، مدیر ارشد مالی، سرپرست طراحی و عضو تیم هماهنگی',
        link: 'https://www.linkedin.com/in/nima-moradi-3832a2317',
      },
      {
        name: 'Zahra Aghabeygi',
        role: 'VP, Podcast Lead & Member of Coordination Staff',
        roleFa: 'معاون، سرپرست پادکست و عضو تیم هماهنگی',
        link: 'https://www.linkedin.com/in/zahra-aghabeygi-007220366',
      },
      {
        name: 'Saleheh Khorasani',
        role: 'CMO',
        roleFa: 'مدیر ارشد بازاریابی',
        link: 'https://www.linkedin.com/in/salehehkhorasani',
      },
      {
        name: 'Sobhan Najafi',
        role: 'COO & In-person Lead',
        roleFa: 'مدیر ارشد عملیات و سرپرست بخش حضوری',
        link: 'https://www.linkedin.com/in/sobhan-najafi/',
      },
      {
        name: 'Arian Ariaeian',
        role: 'CIO & Member of Coordination Staff',
        roleFa: 'مدیر ارشد فناوری اطلاعات و عضو تیم هماهنگی',
        link: 'https://www.linkedin.com/in/arian-ariaeian-5b254b10b',
      },
      {
        name: 'Arefeh Ostadtaghizadeh',
        role: 'Coordination Lead',
        roleFa: 'سرپرست هماهنگی',
        link: 'https://www.linkedin.com/in/arefeh-ostadtaghizadeh-746685224',
      },
      {
        name: 'Hannaneh Afshari',
        role: 'Sponsorship Lead & Member of Coordination Staff',
        roleFa: 'سرپرست جذب حامیان مالی و عضو تیم هماهنگی',
        link: 'https://www.linkedin.com/in/hanane-afshari-/',
      },
      {
        name: 'Elham Dehghani',
        nameFa: 'الهام دهقانی',
        link: 'https://www.linkedin.com/in/elhamdehghani-?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
      },
      {
        name: 'Atefeh Razmi',
        role: 'Summit VC Partner',
        roleFa: 'شریک سرمایه‌گذاری خطرپذیر سامیت',
        link: 'https://www.linkedin.com/in/atefeh-razmi-abaa46271/',
      },
      {
        name: 'Amirali Kordi',
        role: 'Member of Coordination Staff',
        roleFa: 'عضو تیم هماهنگی',
        link: 'https://www.linkedin.com/in/amirali-kordi-4551bb316',
      },
      {
        name: 'Mehrbanoo Hosseinirad',
        role: 'Member of Marketing Staff',
        roleFa: 'عضو تیم بازاریابی',
        link: 'https://www.linkedin.com/in/mehrbanoo-hosseinirad/',
      },
      {
        name: 'Sami Siami',
        role: 'Member of Marketing Staff',
        roleFa: 'عضو تیم بازاریابی',
        link: 'https://www.linkedin.com/in/sami-siami-a7498721a/',
      },
      {
        name: 'Fatemeh Mokarrami',
        role: 'Member of Coordination Staff',
        roleFa: 'عضو تیم هماهنگی',
        link: 'https://www.linkedin.com/in/fatemeh-mokarrami',
      },
      {
        name: 'Bita Moradi',
        role: 'Member of In-person Staff',
        roleFa: 'عضو تیم حضوری',
        link: 'https://www.linkedin.com/in/bita-moradi-0b8467391',
      },
      {
        name: 'Fateme Neqabi',
        role: 'Member of In-person Staff',
        roleFa: 'عضو تیم حضوری',
        link: 'https://www.linkedin.com/in/fateme-neqabi-51057141b/',
      },
      {
        name: 'Saba Masoomnia',
        role: 'Team Member',
        roleFa: 'عضو تیم',
        link: 'https://www.linkedin.com/in/saba-masoomnia-b50777329/',
      },
      {
        name: 'Tahira Sultani',
        role: 'Member of Coordination & Social Media Staff',
        roleFa: 'عضو تیم هماهنگی و رسانه‌های اجتماعی',
        link: 'https://www.linkedin.com/in/tahira-sultani-124460292',
      },
      {
        name: 'Maliheh Mousavi',
        role: 'Member of Innovations Staff',
        roleFa: 'عضو تیم نوآوری',
        link: 'https://www.linkedin.com/in/maliheh-sadat-mousavi-147a64381',
      },
      {
        name: 'Ghazal Sadat',
        role: 'Member of Design Staff',
        roleFa: 'عضو تیم طراحی',
        link: 'https://www.linkedin.com/in/ghazal-sadat-3b2178425/',
      },
      {
        name: 'Reza Mirlohi',
        nameFa: 'Reza Mirloohi',
        role: 'Team Member',
        roleFa: 'عضو تیم',
        link: 'https://www.linkedin.com/in/reza-mirlohi/',
      },
      {
        name: 'Shayan Chenari',
        role: 'Team Member',
        roleFa: 'عضو تیم',
        link: 'https://www.linkedin.com/in/shayan-bakhshi-chenari-/',
      },
      {
        name: 'Reyhaneh Motaghi',
        role: 'Team Member',
        roleFa: 'عضو تیم',
        link: 'https://www.instagram.com/_.reihan_m._/',
      },
      {
        name: 'Messay Gebrekidan',
        role: 'Team Member',
        roleFa: 'عضو تیم',
      },
      {
        name: 'AbdulRahim Soroush',
        role: 'Team Member',
        roleFa: 'عضو تیم',
      },
      {
        name: 'Khouloud Ghabi',
        role: 'Team Member',
        roleFa: 'عضو تیم',
      },
      {
        name: 'Samia Ahmad',
        role: 'Team Member',
        roleFa: 'عضو تیم',
      },
      {
        name: 'Masouda Ebrahimi',
        role: 'Team Member',
        roleFa: 'عضو تیم',
      },
      {
        name: 'Aya Ashour',
        role: 'Team Member',
        roleFa: 'عضو تیم',
      },
    ],
  },
  {
    key: 'executive',
    title: 'Executive committee',
    members: [
      {
        name: 'Mohammad Hossein Kazemi',
        nameFa: 'محمدحسین کاظمی',
        link: 'https://thisiskazzi.github.io/',
      },
      {
        name: 'لیزا',
      },
      {
        name: 'محمد حسین طاها',
      },
    ],
  },
]
