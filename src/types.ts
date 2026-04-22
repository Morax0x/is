export interface PrayerTimes {
  Fajr: string;
  Sunrise: string;
  Dhuhr: string;
  Asr: string;
  Maghrib: string;
  Isha: string;
}

export interface UserLocation {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface QuranSurah {
  id: number;
  name_simple: string;
  name_arabic: string;
  verses_count: number;
  revelation_place: string;
}

export interface Verse {
  id: number;
  verse_key: string;
  text_uthmani: string;
  translation?: string;
}
