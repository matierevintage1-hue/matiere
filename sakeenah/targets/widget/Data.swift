import Foundation
import WidgetKit

// يجب أن تطابق IOS_APP_GROUP في src/config.ts
let appGroup = "group.com.sakeenah.app"

struct WPrayer: Codable, Hashable {
  let k: String
  let n: String
  let t: Double
  var date: Date { Date(timeIntervalSince1970: t / 1000) }
}

struct Snapshot: Codable {
  let prayers: [WPrayer]
  let date: String
  let hijri: String
  let logged: Int
  let niyyah: String
  let adhkarMorning: Bool
  let adhkarEvening: Bool
  let place: String
  /** لغة التطبيق: ar | en (قد تغيب في اللقطات القديمة) */
  let lang: String?

  func next(after now: Date) -> WPrayer? { prayers.first { $0.date > now } }

  /** صلوات اليوم (بحسب تاريخ الإدخال) */
  func prayersOn(_ now: Date) -> [WPrayer] {
    let cal = Calendar(identifier: .gregorian)
    return prayers.filter { cal.isDate($0.date, inSameDayAs: now) }
  }

  /** عدد الصلوات المسجلة — صالح فقط إذا كانت اللقطة لليوم نفسه */
  func loggedToday(_ now: Date) -> Int { date == dayKey(now) ? logged : 0 }
}

func dayKey(_ d: Date) -> String {
  let f = DateFormatter()
  f.calendar = Calendar(identifier: .gregorian)
  f.locale = Locale(identifier: "en_US_POSIX")
  f.dateFormat = "yyyy-MM-dd"
  return f.string(from: d)
}

func loadSnapshot() -> Snapshot? {
  guard let s = UserDefaults(suiteName: appGroup)?.string(forKey: "snapshot"),
        let d = s.data(using: .utf8) else { return nil }
  return try? JSONDecoder().decode(Snapshot.self, from: d)
}

/** لغة الواجهة كما حفظها التطبيق */
var isEnglish: Bool { loadSnapshot()?.lang == "en" }
/** نص بحسب لغة التطبيق */
func L(_ ar: String, _ en: String) -> String { isEnglish ? en : ar }

func timeText(_ d: Date) -> String {
  let f = DateFormatter()
  f.locale = Locale(identifier: isEnglish ? "en_US_POSIX" : "ar")
  f.calendar = Calendar(identifier: .gregorian)
  f.dateFormat = "h:mm"
  return f.string(from: d)
}

let dhikrList = [
  "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
  "لَا إِلَهَ إِلَّا اللَّهُ",
  "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
  "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
  "سُبْحَانَ اللَّهِ الْعَظِيمِ",
  "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ",
  "الْحَمْدُ لِلَّهِ",
  "اللَّهُ أَكْبَرُ",
  "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ",
  "رَبِّ اغْفِرْ لِي",
]

func dhikr(for d: Date) -> String {
  let c = Calendar.current.dateComponents([.day, .hour], from: d)
  return dhikrList[((c.day ?? 0) * 24 + (c.hour ?? 0)) % dhikrList.count]
}

struct SakeenahEntry: TimelineEntry {
  let date: Date
  let snap: Snapshot?
}

/** مدخلات عند كل صلاة وكل ساعة (لتبديل الذكر) */
struct SakeenahProvider: TimelineProvider {
  func placeholder(in context: Context) -> SakeenahEntry { SakeenahEntry(date: Date(), snap: nil) }

  func getSnapshot(in context: Context, completion: @escaping (SakeenahEntry) -> Void) {
    completion(SakeenahEntry(date: Date(), snap: loadSnapshot()))
  }

  func getTimeline(in context: Context, completion: @escaping (Timeline<SakeenahEntry>) -> Void) {
    let now = Date()
    let snap = loadSnapshot()
    var dates: Set<Date> = [now]
    snap?.prayers.map(\.date).filter { $0 > now }.forEach { dates.insert($0) }
    let cal = Calendar.current
    if let hourStart = cal.dateInterval(of: .hour, for: now)?.start {
      for h in 1...24 { if let d = cal.date(byAdding: .hour, value: h, to: hourStart) { dates.insert(d) } }
    }
    let entries = dates.sorted().prefix(40).map { SakeenahEntry(date: $0, snap: snap) }
    completion(Timeline(entries: Array(entries), policy: .after(entries.last?.date ?? now.addingTimeInterval(3600))))
  }
}
