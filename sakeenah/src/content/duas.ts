// أدعية حسب الحال — من «حصن المسلم» للشيخ سعيد القحطاني رحمه الله.
// TODO(مراجعة شرعية): راجع كل نص ومصدره، وترجمة المعنى الإنجليزية، قبل النشر.
import { isEn, tr } from '@/i18n';

export interface SituationDua {
  text: string;
  /** المصدر [عربي، إنجليزي] */
  source: [string, string];
  /** ترجمة المعنى */
  en: string;
  /** ملاحظة [عربي، إنجليزي] */
  note?: [string, string];
  count?: number;
}

export interface DuaCategory {
  id: string;
  icon: string;
  title: [string, string];
  items: SituationDua[];
}

export const DUAS: DuaCategory[] = [
  {
    id: 'distress',
    icon: 'heart',
    title: ['الهم والكرب', 'Anxiety & distress'],
    items: [
      {
        text: 'لا إله إلا الله العظيم الحليم، لا إله إلا الله رب العرش العظيم، لا إله إلا الله رب السماوات ورب الأرض ورب العرش الكريم',
        source: ['البخاري ومسلم', 'Al-Bukhari & Muslim'],
        en: 'None has the right to be worshipped but Allah, the Magnificent, the Forbearing. None has the right to be worshipped but Allah, Lord of the Mighty Throne. None has the right to be worshipped but Allah, Lord of the heavens, Lord of the earth, and Lord of the Noble Throne.',
      },
      {
        text: 'اللهم إني أعوذ بك من الهم والحزن، والعجز والكسل، والبخل والجبن، وضلع الدين وغلبة الرجال',
        source: ['البخاري', 'Al-Bukhari'],
        en: 'O Allah, I seek refuge in You from worry and grief, from incapacity and laziness, from miserliness and cowardice, and from the burden of debt and being overpowered by people.',
      },
      {
        text: 'اللهم رحمتك أرجو فلا تكلني إلى نفسي طرفة عين، وأصلح لي شأني كله، لا إله إلا أنت',
        source: ['أبو داود', 'Abu Dawud'],
        en: 'O Allah, it is Your mercy I hope for, so do not leave me to myself even for the blink of an eye, and set right all my affairs. None has the right to be worshipped but You.',
      },
      {
        text: 'لا إله إلا أنت سبحانك إني كنت من الظالمين',
        source: ['الترمذي', 'At-Tirmidhi'],
        en: 'None has the right to be worshipped but You. Glory be to You; indeed I have been among the wrongdoers.',
        note: ['دعوة ذي النون: لم يدعُ بها رجل مسلم في شيء قط إلا استجاب الله له.', 'The supplication of Dhun-Nun (Yunus): no Muslim calls with it for anything except that Allah answers him.'],
      },
    ],
  },
  {
    id: 'travel',
    icon: 'compass',
    title: ['السفر', 'Travel'],
    items: [
      {
        text: 'الله أكبر، الله أكبر، الله أكبر، سبحان الذي سخر لنا هذا وما كنا له مقرنين، وإنا إلى ربنا لمنقلبون، اللهم إنا نسألك في سفرنا هذا البر والتقوى، ومن العمل ما ترضى، اللهم هون علينا سفرنا هذا واطو عنا بعده، اللهم أنت الصاحب في السفر، والخليفة في الأهل، اللهم إني أعوذ بك من وعثاء السفر، وكآبة المنظر، وسوء المنقلب في المال والأهل',
        source: ['مسلم', 'Muslim'],
        en: 'Allah is the Greatest (three times). Glory be to the One who has subjected this to us, and we could not have done it ourselves, and to our Lord we will surely return. O Allah, we ask You on this journey for righteousness and piety, and deeds that please You. O Allah, make this journey easy for us and shorten its distance. O Allah, You are the Companion on the journey and the Guardian of the family. O Allah, I seek refuge in You from the hardship of travel, from distressing sights, and from an evil return to my wealth and family.',
        note: ['وإذا رجع قالهن وزاد: «آيبون تائبون عابدون لربنا حامدون».', 'On returning, say it and add: “We return, repenting, worshipping, and praising our Lord.”'],
      },
    ],
  },
  {
    id: 'home',
    icon: 'today',
    title: ['الخروج من البيت ودخوله', 'Leaving & entering home'],
    items: [
      {
        text: 'بسم الله، توكلت على الله، ولا حول ولا قوة إلا بالله',
        source: ['أبو داود والترمذي', 'Abu Dawud & At-Tirmidhi'],
        en: 'In the name of Allah, I place my trust in Allah, and there is no power and no might except by Allah.',
        note: ['عند الخروج من البيت.', 'When leaving home.'],
      },
      {
        text: 'بسم الله ولجنا، وبسم الله خرجنا، وعلى ربنا توكلنا',
        source: ['أبو داود', 'Abu Dawud'],
        en: 'In the name of Allah we enter, in the name of Allah we leave, and upon our Lord we rely.',
        note: ['عند دخول البيت، ثم يسلّم على أهله.', 'When entering home, then greet your family with salam.'],
      },
    ],
  },
  {
    id: 'mosque',
    icon: 'mosque',
    title: ['المسجد', 'The mosque'],
    items: [
      { text: 'اللهم افتح لي أبواب رحمتك', source: ['مسلم', 'Muslim'], en: 'O Allah, open for me the doors of Your mercy.', note: ['عند دخول المسجد.', 'When entering the mosque.'] },
      { text: 'اللهم إني أسألك من فضلك', source: ['مسلم', 'Muslim'], en: 'O Allah, I ask You from Your bounty.', note: ['عند الخروج من المسجد.', 'When leaving the mosque.'] },
    ],
  },
  {
    id: 'food',
    icon: 'food',
    title: ['الطعام', 'Eating'],
    items: [
      {
        text: 'بسم الله',
        source: ['أبو داود والترمذي', 'Abu Dawud & At-Tirmidhi'],
        en: 'In the name of Allah.',
        note: ['قبل الطعام. فإن نسي في أوله فليقل: «بسم الله في أوله وآخره».', 'Before eating. If you forget at the start, say: “In the name of Allah at its beginning and its end.”'],
      },
      {
        text: 'الحمد لله الذي أطعمني هذا ورزقنيه من غير حول مني ولا قوة',
        source: ['أبو داود والترمذي وابن ماجه', 'Abu Dawud, At-Tirmidhi & Ibn Majah'],
        en: 'All praise is for Allah who fed me this and provided it for me without any might or power from myself.',
        note: ['بعد الطعام.', 'After eating.'],
      },
      {
        text: 'ذهب الظمأ، وابتلت العروق، وثبت الأجر إن شاء الله',
        source: ['أبو داود', 'Abu Dawud'],
        en: 'The thirst is gone, the veins are moistened, and the reward is certain, if Allah wills.',
        note: ['عند الإفطار من الصيام.', 'When breaking the fast.'],
      },
    ],
  },
  {
    id: 'rain',
    icon: 'leaf',
    title: ['المطر', 'Rain'],
    items: [
      { text: 'اللهم صيبًا نافعًا', source: ['البخاري', 'Al-Bukhari'], en: 'O Allah, (make it) a beneficial rain.', note: ['عند نزول المطر.', 'When it rains.'] },
      { text: 'مُطرنا بفضل الله ورحمته', source: ['البخاري ومسلم', 'Al-Bukhari & Muslim'], en: 'We have been given rain by the grace and mercy of Allah.', note: ['بعد نزول المطر.', 'After the rain.'] },
    ],
  },
  {
    id: 'sick',
    icon: 'hand',
    title: ['عيادة المريض', 'Visiting the sick'],
    items: [
      { text: 'لا بأس، طهور إن شاء الله', source: ['البخاري', 'Al-Bukhari'], en: 'No harm; it is a purification, if Allah wills.' },
      { text: 'أسأل الله العظيم رب العرش العظيم أن يشفيك', count: 7, source: ['أبو داود والترمذي', 'Abu Dawud & At-Tirmidhi'], en: 'I ask Allah the Magnificent, Lord of the Magnificent Throne, to cure you.' },
    ],
  },
  {
    id: 'istikhara',
    icon: 'compass',
    title: ['الاستخارة', 'Istikhara (seeking guidance)'],
    items: [
      {
        text: 'اللهم إني أستخيرك بعلمك، وأستقدرك بقدرتك، وأسألك من فضلك العظيم، فإنك تقدر ولا أقدر، وتعلم ولا أعلم، وأنت علام الغيوب، اللهم إن كنت تعلم أن هذا الأمر (ويسمّي حاجته) خير لي في ديني ومعاشي وعاقبة أمري فاقدره لي ويسره لي ثم بارك لي فيه، وإن كنت تعلم أن هذا الأمر شر لي في ديني ومعاشي وعاقبة أمري فاصرفه عني واصرفني عنه، واقدر لي الخير حيث كان، ثم أرضني به',
        source: ['البخاري', 'Al-Bukhari'],
        en: 'O Allah, I seek Your guidance by Your knowledge, and I seek ability by Your power, and I ask You of Your great bounty. You have power and I have none; You know and I do not, and You are the Knower of the unseen. O Allah, if You know that this matter (name it) is good for me in my religion, my livelihood and the outcome of my affairs, then decree it for me, make it easy for me, and bless it for me. And if You know that this matter is bad for me in my religion, my livelihood and the outcome of my affairs, then turn it away from me and turn me away from it, and decree for me what is good wherever it may be, then make me pleased with it.',
        note: ['بعد صلاة ركعتين من غير الفريضة.', 'After praying two voluntary rak‘ahs.'],
      },
    ],
  },
  {
    id: 'misc',
    icon: 'sparkle',
    title: ['أحوال أخرى', 'Other occasions'],
    items: [
      { text: 'أعوذ بالله من الشيطان الرجيم', source: ['البخاري ومسلم', 'Al-Bukhari & Muslim'], en: 'I seek refuge in Allah from Satan the outcast.', note: ['عند الغضب.', 'When angry.'] },
      { text: 'اللهم إني أعوذ بك من الخبث والخبائث', source: ['البخاري ومسلم', 'Al-Bukhari & Muslim'], en: 'O Allah, I seek refuge in You from male and female devils.', note: ['قبل دخول الخلاء، ويقول عند الخروج: «غفرانك».', 'Before entering the toilet; on leaving say: “(I seek) Your forgiveness.”'] },
      { text: 'الحمد لله الذي كساني هذا ورزقنيه من غير حول مني ولا قوة', source: ['أبو داود والترمذي', 'Abu Dawud & At-Tirmidhi'], en: 'All praise is for Allah who clothed me with this and provided it for me without any might or power from myself.', note: ['عند لبس الثوب.', 'When putting on clothes.'] },
      { text: 'اللهم إنك عفو تحب العفو فاعف عني', source: ['الترمذي', 'At-Tirmidhi'], en: 'O Allah, You are Pardoning and love to pardon, so pardon me.', note: ['يُكثر منه في ليلة القدر.', 'Said often on Laylat al-Qadr.'] },
    ],
  },
];

export const duaTitle = (c: DuaCategory) => tr(c.title[0], c.title[1]);
export const duaSource = (d: SituationDua) => tr(d.source[0], d.source[1]);
export const duaNote = (d: SituationDua) => (d.note ? tr(d.note[0], d.note[1]) : undefined);
export const duaMeaning = (d: SituationDua) => (isEn() ? d.en : undefined);
