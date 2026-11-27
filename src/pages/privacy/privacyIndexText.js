// プライバシーポリシーのまとめページ（/privacy）の文言と、アプリごとのポリシーの一覧。
// 表示は src/pages/PrivacyIndex.jsx が行う。

// 作品を足すときは、ここに1行追加する（path はそのアプリのポリシーのページの URL）。
// 新しいポリシーのページそのものは、src/App.jsx に Route を足して作る。
export const appPolicies = [
  { name: 'Listening Adventure N5', path: '/privacy/l-a-n5' },
];

export const privacyIndex = {
  jp: {
    title: 'プライバシーポリシー',
    appsHeading: 'アプリのプライバシーポリシー',
    siteHeading: 'このサイトのプライバシーポリシー',
  },
  en: {
    title: 'Privacy Policy',
    appsHeading: 'Privacy Policies for Our Apps',
    siteHeading: 'Privacy Policy for This Website',
  },
};
