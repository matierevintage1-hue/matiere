/** ودجت iOS: الشاشة الرئيسية + شاشة القفل.
 * @type {import('@bacons/apple-targets/app.plugin').ConfigFunction} */
module.exports = (config) => ({
  type: 'widget',
  name: 'SakeenahWidget',
  displayName: 'سكينة',
  icon: '../../assets/icon.png',
  deploymentTarget: '17.0',
  colors: {
    $accent: { color: '#169B54', darkColor: '#4ADE80' },
    $widgetBackground: { color: '#F3F6EF', darkColor: '#17221B' },
    bg: { color: '#F3F6EF', darkColor: '#17221B' },
    primary: { color: '#169B54', darkColor: '#4ADE80' },
    sand: { color: '#6B8A61', darkColor: '#A9BFA0' },
    ink: { color: '#1E2B22', darkColor: '#E9F0E6' },
    muted: { color: '#6E7F72', darkColor: '#93A595' },
  },
  entitlements: {
    'com.apple.security.application-groups': config.ios.entitlements['com.apple.security.application-groups'],
  },
});
