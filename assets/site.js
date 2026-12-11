/* BRAMBLETREAD 사이트 설정. kit.js보다 먼저 불러옴 */
window.SITE = {
  id: 'brambletread',
  name: 'BRAMBLETREAD',
  defaultLang: 'en',
  langs: [['en', 'English'], ['ko', '한국어']],
  logo: { light: 'assets/img/icon-64.webp' },
  nav: [
    { k: 'support', href: 'support.html', label: { en: 'Support', ko: '지원' } },
    { k: 'privacy', href: 'privacy.html', label: { en: 'Privacy', ko: '개인정보 처리방침' } }
  ],
  cta: { href: 'https://apps.apple.com/us/app/brambletread/id6770305364', label: { en: 'App Store', ko: 'App Store' } },
  titles: {
    home: { en: 'BRAMBLETREAD', ko: 'BRAMBLETREAD' },
    support: { en: 'BRAMBLETREAD Support', ko: 'BRAMBLETREAD 지원' },
    privacy: { en: 'BRAMBLETREAD Privacy Policy', ko: 'BRAMBLETREAD 개인정보 처리방침' }
  },
  descriptions: {
    home: { en: 'Command a mana-powered mobile fortress to break the trenchline and train Morse keying and listening in this iPhone action game.', ko: '마나 동력 이동 요새를 지휘해 참호선을 돌파하고, 모스 부호 타건·청취 훈련도 즐기는 iPhone 액션 게임입니다.' },
    support: { en: 'Contact and troubleshooting for BRAMBLETREAD.', ko: 'BRAMBLETREAD 문의와 문제 해결 안내입니다.' },
    privacy: { en: 'How BRAMBLETREAD handles on-device data, rewarded ads and Game Center.', ko: 'BRAMBLETREAD가 기기 안 데이터, 보상형 광고, Game Center 정보를 처리하는 방식입니다.' }
  },
  foot: {
    links: [
      { href: 'index.html', label: { en: 'Home', ko: '홈' } },
      { href: 'support.html', label: { en: 'Support', ko: '지원' } },
      { href: 'privacy.html', label: { en: 'Privacy Policy', ko: '개인정보 처리방침' } },
      { href: 'mailto:shteosis@gmail.com', label: { en: 'Contact', ko: '문의' } }
    ],
    notes: [{
      en: 'Apple, the Apple logo, iPhone, App Store and Game Center are trademarks of Apple Inc. Google AdMob is a trademark of Google LLC.',
      ko: 'Apple, Apple 로고, iPhone, App Store, Game Center는 Apple Inc.의 상표입니다. Google AdMob은 Google LLC의 상표입니다.'
    }],
    copy: '© 2026 Facta-Leopard'
  }
};
