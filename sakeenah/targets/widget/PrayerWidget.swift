import SwiftUI
import WidgetKit

struct PrayerWidget: Widget {
  var body: some WidgetConfiguration {
    StaticConfiguration(kind: "SakeenahPrayer", provider: SakeenahProvider()) { entry in
      PrayerWidgetView(entry: entry)
        .environment(\.layoutDirection, .rightToLeft)
        .containerBackground(Color("bg"), for: .widget)
    }
    .configurationDisplayName("الصلاة القادمة")
    .description("وقت الصلاة القادمة والعد التنازلي وذكر.")
    .supportedFamilies([.systemSmall, .systemMedium, .accessoryRectangular, .accessoryCircular, .accessoryInline])
  }
}

struct PrayerWidgetView: View {
  @Environment(\.widgetFamily) var family
  let entry: SakeenahEntry

  var body: some View {
    let next = entry.snap?.next(after: entry.date)
    switch family {
    case .accessoryInline:
      if let next { Text("\(next.n) \(timeText(next.date))") } else { Text(L("سكينة", "Sakeenah")) }

    case .accessoryCircular:
      let logged = entry.snap?.loggedToday(entry.date) ?? 0
      Gauge(value: Double(logged), in: 0...5) {
        Text(L("صلاتي", "My prayers"))
      } currentValueLabel: {
        Text("\(logged)/5").font(.system(size: 12, weight: .semibold))
      }
      .gaugeStyle(.accessoryCircularCapacity)

    case .accessoryRectangular:
      VStack(alignment: .leading, spacing: 1) {
        if let next {
          HStack(spacing: 4) {
            Text(next.n).font(.headline)
            Text(timeText(next.date)).font(.headline)
          }
          Text(next.date, style: .relative).font(.caption)
        } else {
          Text(L("افتح سكينة", "Open Sakeenah")).font(.headline)
        }
        Text(dhikr(for: entry.date)).font(.caption2).lineLimit(1)
      }
      .frame(maxWidth: .infinity, alignment: .leading)

    case .systemMedium:
      HStack(spacing: 12) {
        NextBlock(next: next, hijri: entry.snap?.hijri)
        Divider()
        VStack(alignment: .leading, spacing: 3) {
          ForEach(entry.snap?.prayersOn(entry.date) ?? [], id: \.self) { p in
            HStack {
              Text(p.n).font(.caption).foregroundStyle(p == next ? Color("primary") : Color("ink"))
              Spacer()
              Text(timeText(p.date)).font(.caption.monospacedDigit()).foregroundStyle(p == next ? Color("primary") : Color("muted"))
            }
          }
        }
      }

    default:
      VStack(alignment: .leading, spacing: 4) {
        NextBlock(next: next, hijri: entry.snap?.hijri)
        Spacer(minLength: 0)
        Text(dhikr(for: entry.date)).font(.caption2).foregroundStyle(Color("sand")).lineLimit(1)
      }
    }
  }
}

struct NextBlock: View {
  let next: WPrayer?
  let hijri: String?
  var body: some View {
    VStack(alignment: .leading, spacing: 2) {
      Text(hijri ?? L("سكينة", "Sakeenah")).font(.caption2).foregroundStyle(Color("muted")).lineLimit(1)
      if let next {
        Text(L("الصلاة القادمة", "Next prayer")).font(.caption2).foregroundStyle(Color("primary"))
        Text(next.n).font(.title2.bold()).foregroundStyle(Color("ink"))
        Text(timeText(next.date)).font(.headline).foregroundStyle(Color("ink"))
        Text(next.date, style: .relative).font(.caption).foregroundStyle(Color("muted"))
      } else {
        Text(L("افتح التطبيق لتحديث المواقيت", "Open the app to update prayer times")).font(.caption).foregroundStyle(Color("ink"))
      }
    }
    .frame(maxWidth: .infinity, alignment: .leading)
  }
}
