/** ودجت iOS: الشاشة الرئيسية + شاشة القفل.
 * @type {import('@bacons/apple-targets/app.plugin').ConfigFunction} */
module.exports = (config) => ({
  type: 'widget',
  name: 'SakeenahWidget',
  displayName: 'سكينة',
  icon: '../../assets/icon.png',
  deploymentTarget: '17.0',
  colors: {
    $accent: { color: '#4F7A63', darkColor: '#86B89A' },
    $widgetBackground: { color: '#F6F3EC', darkColor: '#1C2420' },
    bg: { color: '#F6F3EC', darkColor: '#1C2420' },
    primary: { color: '#4F7A63', darkColor: '#86B89A' },
    sand: { color: '#B8925A', darkColor: '#D4B07A' },
    ink: { color: '#23302A', darkColor: '#ECE9E1' },
    muted: { color: '#7A857E', darkColor: '#98A39C' },
  },
  entitlements: {
    'com.apple.security.application-groups': config.ios.entitlements['com.apple.security.application-groups'],
  },
});
