const AppConfig = {
  version: '0.0.1',
  stage: 'prod',
  metadata: {
    title: 'AI Legal Document Analysis',
    description: 'Empower Your Business with AI-powered Legal Document Review',
    url: 'https://example.com',
    favicon: '/assets/logo.svg',
    appleTouchIcon: '/assets/logo.svg',
    ogImage: '/assets/logo.svg',
    privacyPolicy: 'https://example.com/privacy-policy/',
    termsOfService: 'https://example.com/terms-conditions/',
  },
  assets: {
    icons: [],
    drawerLogo: '/assets/logo.jpg',
  },
  endpoints: {
    api: 'https://api.prod.example.com',
  },
  localStorageKeys: {
    settings: 'app-settings',
    drawer: 'app-drawer',
    theme: 'app-theme',
    auth: 'app-auth',
  },
};

export default AppConfig;
