import { Country } from '../types';

export type SkinCategory = 'countries' | 'footballers' | 'cars' | 'animals';

export interface SkinCategoryOption {
  id: SkinCategory;
  name: string;
  icon: string;
  description: string;
}

export const SKIN_CATEGORIES: SkinCategoryOption[] = [
  { id: 'countries', name: 'Флаги Стран', icon: '🌍', description: 'Классическая гонка с флагами мира' },
  { id: 'footballers', name: 'Футболисты', icon: '⚽', description: 'Легенды и звезды мирового футбола' },
  { id: 'cars', name: 'Суперкары', icon: '🏎️', description: 'Скоростные спортивные автомобили' },
  { id: 'animals', name: 'Животные', icon: '🦁', description: 'Веселые и быстрые зверята' }
];

// ⚽ Famous Footballers Dataset with High-Res Face Photos
export const FOOTBALLERS: Country[] = [
  {
    code: 'messi',
    name: 'Lionel Messi 🇦🇷',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Lionel_Messi_20180626.jpg/400px-Lionel_Messi_20180626.jpg&w=240&h=240&fit=cover&a=top',
    color: '#74acdf',
    avatarEmoji: '🐐'
  },
  {
    code: 'ronaldo',
    name: 'Cristiano Ronaldo 🇵🇹',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Cristiano_Ronaldo_2018.jpg/400px-Cristiano_Ronaldo_2018.jpg&w=240&h=240&fit=cover&a=top',
    color: '#da291c',
    avatarEmoji: '⚡'
  },
  {
    code: 'mbappe',
    name: 'Kylian Mbappé 🇫🇷',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/5/57/2019-07-17_FC_Rot-Wei%C3%9F_Erfurt_against_Paris_Saint-Germain_-_Kylian_Mbapp%C3%A9_%28cropped%29.jpg/400px-2019-07-17_FC_Rot-Wei%C3%9F_Erfurt_against_Paris_Saint-Germain_-_Kylian_Mbapp%C3%A9_%28cropped%29.jpg&w=240&h=240&fit=cover&a=top',
    color: '#002395',
    avatarEmoji: '💨'
  },
  {
    code: 'haaland',
    name: 'Erling Haaland 🇳🇴',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/0/07/Erling_Haaland_2023.jpg/500px-Erling_Haaland_2023.jpg&w=240&h=240&fit=cover&a=top',
    color: '#6cabdd',
    avatarEmoji: '🤖'
  },
  {
    code: 'neymar',
    name: 'Neymar Jr 🇧🇷',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Neymar_Jr._with_PSG_in_2018.jpg/400px-Neymar_Jr._with_PSG_in_2018.jpg&w=240&h=240&fit=cover&a=top',
    color: '#fdda24',
    avatarEmoji: '🎨'
  },
  {
    code: 'vinicius',
    name: 'Vinícius Jr 🇧🇷',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Vin%C3%ADcius_J%C3%BAnior_2021.jpg/400px-Vin%C3%ADcius_J%C3%BAnior_2021.jpg&w=240&h=240&fit=cover&a=top',
    color: '#111827',
    avatarEmoji: '🕺'
  },
  {
    code: 'yamal',
    name: 'Lamine Yamal 🇪🇸',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Lamine_Yamal_2024.jpg/400px-Lamine_Yamal_2024.jpg&w=240&h=240&fit=cover&a=top',
    color: '#004d98',
    avatarEmoji: '💎'
  },
  {
    code: 'bellingham',
    name: 'Jude Bellingham 🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Jude_Bellingham_2022.jpg/400px-Jude_Bellingham_2022.jpg&w=240&h=240&fit=cover&a=top',
    color: '#ffffff',
    avatarEmoji: '👑'
  },
  {
    code: 'salah',
    name: 'Mohamed Salah 🇪🇬',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Mohamed_Salah_2018.jpg/400px-Mohamed_Salah_2018.jpg&w=240&h=240&fit=cover&a=top',
    color: '#c8102e',
    avatarEmoji: '👑'
  },
  {
    code: 'debruyne',
    name: 'Kevin De Bruyne 🇧🇪',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/4/40/Kevin_De_Bruyne_201807061.jpg/400px-Kevin_De_Bruyne_201807061.jpg&w=240&h=240&fit=cover&a=top',
    color: '#6cabdd',
    avatarEmoji: '🎯'
  },
  {
    code: 'modric',
    name: 'Luka Modrić 🇭🇷',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/e/e9/Luka_Modri%C3%87_2018.jpg/400px-Luka_Modri%C3%87_2018.jpg&w=240&h=240&fit=cover&a=top',
    color: '#ff0000',
    avatarEmoji: '🪄'
  },
  {
    code: 'kane',
    name: 'Harry Kane 🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/2/22/Harry_Kane_2018.jpg/400px-Harry_Kane_2018.jpg&w=240&h=240&fit=cover&a=top',
    color: '#dc052d',
    avatarEmoji: '🎯'
  },
  {
    code: 'lewandowski',
    name: 'Robert Lewandowski 🇵🇱',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/0/03/Robert_Lewandowski_2019.jpg/400px-Robert_Lewandowski_2019.jpg&w=240&h=240&fit=cover&a=top',
    color: '#edbb00',
    avatarEmoji: '⚽'
  },
  {
    code: 'griezmann',
    name: 'Antoine Griezmann 🇫🇷',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/2/23/Antoine_Griezmann_2018.jpg/400px-Antoine_Griezmann_2018.jpg&w=240&h=240&fit=cover&a=top',
    color: '#cb3524',
    avatarEmoji: '🌟'
  },
  {
    code: 'benzema',
    name: 'Karim Benzema 🇫🇷',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Karim_Benzema_2018.jpg/400px-Karim_Benzema_2018.jpg&w=240&h=240&fit=cover&a=top',
    color: '#ffd700',
    avatarEmoji: '🗡️'
  },
  {
    code: 'son',
    name: 'Son Heung-min 🇰🇷',
    flagUrl: 'https://wsrv.nl/?url=upload.wikimedia.org/wikipedia/commons/thumb/1/18/Son_Heung-min_2022.jpg/400px-Son_Heung-min_2022.jpg&w=240&h=240&fit=cover&a=top',
    color: '#132257',
    avatarEmoji: '📸'
  }
];

// 🏎️ Supercars Dataset
export const CARS: Country[] = [
  {
    code: 'ferrari',
    name: 'Ferrari SF90',
    flagUrl: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=160&auto=format&fit=crop&q=80',
    color: '#ef4444',
    avatarEmoji: '🏎️'
  },
  {
    code: 'lambo',
    name: 'Lamborghini Revuelto',
    flagUrl: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=160&auto=format&fit=crop&q=80',
    color: '#eab308',
    avatarEmoji: '🐂'
  },
  {
    code: 'porsche',
    name: 'Porsche 911 GT3 RS',
    flagUrl: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=160&auto=format&fit=crop&q=80',
    color: '#06b6d4',
    avatarEmoji: '🏁'
  },
  {
    code: 'bugatti',
    name: 'Bugatti Chiron',
    flagUrl: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?w=160&auto=format&fit=crop&q=80',
    color: '#3b82f6',
    avatarEmoji: '⚡'
  },
  {
    code: 'mclaren',
    name: 'McLaren P1',
    flagUrl: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?w=160&auto=format&fit=crop&q=80',
    color: '#f97316',
    avatarEmoji: '🚀'
  },
  {
    code: 'aston',
    name: 'Aston Martin Valkyrie',
    flagUrl: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=160&auto=format&fit=crop&q=80',
    color: '#10b981',
    avatarEmoji: '🍸'
  },
  {
    code: 'bmw',
    name: 'BMW M5 CS',
    flagUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=160&auto=format&fit=crop&q=80',
    color: '#6366f1',
    avatarEmoji: '🔵'
  },
  {
    code: 'mercedes',
    name: 'Mercedes AMG GT Black',
    flagUrl: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=160&auto=format&fit=crop&q=80',
    color: '#64748b',
    avatarEmoji: '⭐'
  },
  {
    code: 'gtr',
    name: 'Nissan GT-R Nismo',
    flagUrl: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=160&auto=format&fit=crop&q=80',
    color: '#ec4899',
    avatarEmoji: '👹'
  },
  {
    code: 'tesla',
    name: 'Tesla Roadster',
    flagUrl: 'https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=160&auto=format&fit=crop&q=80',
    color: '#a855f7',
    avatarEmoji: '🔋'
  },
  {
    code: 'supra',
    name: 'Toyota Supra MK5',
    flagUrl: 'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=160&auto=format&fit=crop&q=80',
    color: '#dc2626',
    avatarEmoji: '🔥'
  },
  {
    code: 'fordgt',
    name: 'Ford GT Le Mans',
    flagUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=160&auto=format&fit=crop&q=80',
    color: '#2563eb',
    avatarEmoji: '🇺🇸'
  }
];

// 🦁 Animals Dataset
export const ANIMALS: Country[] = [
  { code: 'cheetah', name: 'Гепард (Cheetah)', flagUrl: '', color: '#eab308', avatarEmoji: '🐆' },
  { code: 'lion', name: 'Лев (Lion)', flagUrl: '', color: '#f97316', avatarEmoji: '🦁' },
  { code: 'tiger', name: 'Тигр (Tiger)', flagUrl: '', color: '#ef4444', avatarEmoji: '🐅' },
  { code: 'eagle', name: 'Орел (Eagle)', flagUrl: '', color: '#3b82f6', avatarEmoji: '🦅' },
  { code: 'wolf', name: 'Волк (Wolf)', flagUrl: '', color: '#64748b', avatarEmoji: '🐺' },
  { code: 'panther', name: 'Пантера (Panther)', flagUrl: '', color: '#1e293b', avatarEmoji: '🐈‍⬛' },
  { code: 'falcon', name: 'Сокол (Falcon)', flagUrl: '', color: '#06b6d4', avatarEmoji: '🦅' },
  { code: 'bear', name: 'Медведь (Bear)', flagUrl: '', color: '#78350f', avatarEmoji: '🐻' },
  { code: 'fox', name: 'Лиса (Fox)', flagUrl: '', color: '#ea580c', avatarEmoji: '🦊' },
  { code: 'dragon', name: 'Дракон (Dragon)', flagUrl: '', color: '#8b5cf6', avatarEmoji: '🐲' },
  { code: 'shark', name: 'Акула (Shark)', flagUrl: '', color: '#0284c7', avatarEmoji: '🦈' },
  { code: 'bull', name: 'Бык (Bull)', flagUrl: '', color: '#b91c1c', avatarEmoji: '🐂' }
];
