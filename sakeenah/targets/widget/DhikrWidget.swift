import SwiftUI
import WidgetKit

/** ذكر يتبدل كل ساعة — مناسب لشاشة القفل */
struct DhikrWidget: Widget {
  var body: some WidgetConfiguration {
    StaticConfiguration(kind: "SakeenahDhikr", provider: SakeenahProvider()) { entry in
      DhikrWidgetView(entry: entry)
        .environment(\.layoutDirection, .rightToLeft)
        .containerBackground(Color("bg"), for: .widget)
    }
    .configurationDisplayName("ذكر")
    .description("ذكر قصير يتجدد كل ساعة، وتذكير بأذكار الصباح والمساء.")
    .supportedFamilies([.systemSmall, .accessoryRectangular, .accessoryInline])
  }
}

struct DhikrWidgetView: View {
  @Environment(\.widgetFamily) var family
  let entry: SakeenahEntry

  /** تذكير بالأذكار إن لم تُقرأ بعد */
  var reminder: String? {
    guard let s = entry.snap, s.date == dayKey(entry.date) else { return nil }
    let h = Calendar.current.component(.hour, from: entry.date)
    if h >= 4 && h < 12 && !s.adhkarMorning { return L("أذكار الصباح", "morning adhkar") }
    if h >= 15 && h < 22 && !s.adhkarEvening { return L("أذكار المساء", "evening adhkar") }
    return nil
  }

  var body: some View {
    switch family {
    case .accessoryInline:
      Text(dhikr(for: entry.date))
    case .accessoryRectangular:
      VStack(alignment: .leading, spacing: 2) {
        Text(dhikr(for: entry.date)).font(.headline).lineLimit(2).minimumScaleFactor(0.8)
        if let reminder { Text(L("لم تقرأ \(reminder) بعد", "You haven’t read your \(reminder) yet")).font(.caption2) }
      }
      .frame(maxWidth: .infinity, alignment: .leading)
    default:
      VStack(alignment: .leading, spacing: 6) {
        Image(systemName: "leaf").foregroundStyle(Color("primary"))
        Spacer(minLength: 0)
        Text(dhikr(for: entry.date)).font(.title3.weight(.semibold)).foregroundStyle(Color("ink")).minimumScaleFactor(0.7)
        if let reminder { Text(reminder).font(.caption).foregroundStyle(Color("sand")) }
      }
      .frame(maxWidth: .infinity, alignment: .leading)
    }
  }
}
