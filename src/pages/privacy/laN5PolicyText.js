// 『Listening Adventure N5』プライバシーポリシーの本文。
// 本文は Markdown のごく一部（## 見出し、段落、- 箇条書き、| 表 |、**太字**、[リンク](URL)）で書く。
// 表示は src/pages/PrivacyLaN5.jsx が行う。日本語版が正本。

/* eslint-disable no-irregular-whitespace -- 所在地の全角スペースは本文どおり */

export const laN5Policy = {
  jp: {
    title: 'Listening Adventure N5 プライバシーポリシー',
    governingNote:
      '本ポリシーは日本語版を正とし、翻訳版との間に違いがある場合は日本語版が優先します。',
    body: `
## 1. はじめに

EJwFukaya（以下「当方」）は、日本語学習アプリ「Listening Adventure N5」（以下「本アプリ」）で取り扱う情報について、このプライバシーポリシーを定めます。本アプリは、アカウント登録なしで使え、氏名やメールアドレスなどの入力を求めません。

このポリシーは、次の2つの版に適用されます。

| 版 | 配信方法 |
| --- | --- |
| ストア版 | Google Play・App Store で配信するアプリ |
| B2B版（PWA） | 学校などの団体向けに、ブラウザで提供するアプリ（アクティベーションキーで利用） |

2つの版で扱う情報が異なる場合は、その旨を記載しています。

## 2. 取得する情報と利用目的

本アプリが端末の外へ送るのは、次の3種類の情報だけです。送り先は、いずれも Google の Firebase（Cloud Firestore）です。

| 情報 | 対象の版 | 送るとき | 利用目的 |
| --- | --- | --- | --- |
| ランキング：入力したニックネーム（15文字まで）、スコア、送信日時 | ストア版 | 耐久モードの結果画面で、利用者が「送信」を押したときだけ | ランキングの表示 |
| エラー報告：エラーの内容、表示していた画面・ステージ・表示言語、アプリの版、端末の情報（ブラウザの種類、OS、画面の大きさ、メモリ量の目安、通信の種類など） | 両方 | エラーが起きたときに自動で（1回の起動につき15件まで） | 不具合の発見と修正 |
| ライセンス認証：入力したアクティベーションキー、端末ごとに作るランダムなID、使い始めた日時と有効期限 | B2B版 | 認証するとき、および起動時にキーの状態を確かめるとき | 1つのキーを1台だけで使えるようにすること、有効期限の確認 |

- **ランキング**：上位20件は、本アプリの利用者なら誰でも見られます。ニックネームに本名など、個人がわかる名前は入力しないでください。端末IDやアカウントは付けません。送信しないことも選べます。
- **エラー報告**：氏名・アカウント・端末IDは含みません。起動ごとに変わるIDを使うため、当方が特定の個人と結びつけることはできません。ご自身がエラー画面の「送信ID」をお問い合わせで伝えた場合に限り、その1件を参照します。
- **ライセンス認証**：キーは、学校などの団体が購入した記録（団体名・注文番号）と結びついています。利用する生徒ご本人の氏名などは扱いません。

広告、アクセス解析ツール、位置情報、連絡先は利用していません。

## 3. 端末の中だけに保存する情報

学習の記録や設定は、お使いの端末の中にだけ保存し、当方へは送りません。当方がこれらを見ることはできません。

- 表示言語、音の設定
- ステージの結果、物語の進み、集めた単語・苦手な単語・間違えた問題
- コイン、アイテム、ログインボーナスの日付と連続日数
- プレミアムを利用できるかどうか
- 送信できなかったエラー報告（20件まで。送信できたら消えます）
- B2B版のみ：認証の状態、端末ID、耐久モードの記録、音声や画像の一時保存

**消し方**

- ストア版：アプリを削除するか、端末の設定から本アプリのストレージを消去します。
- B2B版：ブラウザでこのサイトのデータを消すか、ホーム画面に追加したアプリを削除します。認証も解除されるので、続けて使うには管理者への連絡が必要になります。

どちらの場合も、学習の記録は元に戻せません。

Android端末では、端末の自動バックアップの設定により、これらの情報が利用者ご自身のGoogleアカウントにバックアップされることがあります。当方がそのバックアップを見ることはできません。

## 4. 利用する外部サービス

本アプリは、次の外部サービスを利用しています。各サービスでの情報の取り扱いは、それぞれの提供元のプライバシーポリシーに従います。

| サービス | 提供元 | 対象の版 | 用途と、提供元に届く情報 |
| --- | --- | --- | --- |
| Firebase（Cloud Firestore） | Google LLC | 両方 | 第2項の情報の保存。当方に代わってデータを保管します（[プライバシーポリシー](https://policies.google.com/privacy)） |
| Google Play の課金 | Google LLC | ストア版（Android） | プレミアムの購入と支払い。支払い情報は本アプリには届きません（[プライバシーポリシー](https://policies.google.com/privacy)） |
| App Store の課金 | Apple Inc. | ストア版（iOS） | プレミアムの購入と支払い。支払い情報は本アプリには届きません（[プライバシーポリシー](https://www.apple.com/legal/privacy/)） |
| Cloudflare Pages | Cloudflare, Inc. | B2B版 | アプリの配信。アクセスの記録として、IPアドレスやブラウザの情報が残ります（[プライバシーポリシー](https://www.cloudflare.com/privacypolicy/)） |
| Google Fonts | Google LLC | 両方 | 文字の形（フォント）の読み込み。通信の仕組み上、IPアドレスとブラウザの情報が届きます（[プライバシーポリシー](https://policies.google.com/privacy)） |

本アプリが、購入者の情報や注文番号を当方のサーバーへ送ることはありません。

## 5. 保存期間、削除の依頼、第三者への提供

当方が保存する情報は、次の期間を過ぎると削除します。

| 情報 | 保存期間 | 削除を依頼するときに伝えてほしいこと |
| --- | --- | --- |
| ランキング | 送信から1年 | ニックネーム、スコア、送信したおおよその日時 |
| エラー報告 | 送信から90日 | エラー画面に表示された「送信ID」 |
| ライセンス認証の記録 | キーの有効期限が切れてから1年 | キーを購入した団体のご担当者から、キーと団体名 |

ランキングは、不適切なニックネームを見つけた場合も、第6項のお問い合わせ先へご連絡ください。内容を確認のうえ、削除します。

当方は、取得した情報を第三者に提供・販売しません。ただし、次の場合を除きます。

- 第4項の外部サービスに、当方に代わってデータの保管や処理を任せる場合
- 法令に基づいて開示を求められた場合
- 人の生命・身体・財産を守るために必要で、ご本人の同意を得ることが難しい場合

通信は暗号化（HTTPS）しています。保存した情報は、書き込みや読み取りを必要な範囲に制限して管理しています。

## 6. お子さまの利用、ポリシーの変更、お問い合わせ先

**お子さまの利用**：本アプリは、13歳未満の方を主な対象としていません。未成年の方がランキングに送信するときは、本名など個人がわかる名前を使わないよう、保護者の方からもご案内ください。

**ポリシーの変更**：取り扱う情報や利用するサービスが変わるときは、このページを更新します。内容が大きく変わる場合は、アプリ内でもお知らせします。

**お問い合わせ先**

- 運営者：EJwFukaya
- 所在地：東京都千代田区神田須田町1丁目7番8号　VORT秋葉原Ⅳ 2F
- メール：info@easyjstudio.com

制定日：2026年11月30日
`,
  },

  en: {
    title: 'Listening Adventure N5 Privacy Policy',
    governingNote:
      'This Policy was originally written in Japanese, and the Japanese version is the authoritative version. If there are any differences between the Japanese version and a translation, the Japanese version prevails.',
    body: `
## 1. Introduction

EJwFukaya ("we" or "us") has established this Privacy Policy regarding the information handled by the Japanese learning app "Listening Adventure N5" (the "App"). The App can be used without creating an account, and it does not ask you to enter your name, email address, or similar details.

This Policy applies to the following two editions of the App.

| Edition | How it is distributed |
| --- | --- |
| Store edition | App distributed on Google Play and the App Store |
| B2B edition (PWA) | App provided in a web browser to organizations such as schools (used with an activation key) |

Where the two editions handle different information, this Policy says so.

## 2. Information We Collect and How We Use It

The App sends only the following three types of information off your device. All of it is sent to Google's Firebase (Cloud Firestore).

| Information | Edition | When it is sent | Purpose |
| --- | --- | --- | --- |
| Rankings: the nickname you enter (up to 15 characters), your score, and the date and time of submission | Store edition | Only when you press "Submit" on the Endurance Mode results screen | Displaying the rankings |
| Error reports: details of the error; the screen, stage, and display language in use; the app version; and device information (browser type, OS, screen size, approximate amount of memory, connection type, etc.) | Both | Automatically when an error occurs (up to 15 per launch) | Finding and fixing bugs |
| License activation: the activation key you enter, a random ID created for each device, and the date and time you started using the key and its expiration date | B2B edition | When you activate, and when the App checks the key's status at startup | Making sure each key can be used on only one device, and checking the expiration date |

- **Rankings**: The top 20 entries can be viewed by anyone who uses the App. Please do not enter your real name or any other name that could identify you as your nickname. No device ID or account is attached. You can also choose not to submit.
- **Error reports**: These do not include your name, account, or device ID. Because an ID that changes with each launch is used, we cannot link a report to any specific individual. We look up a single report only if you yourself give us the "Report ID" shown on the error screen when you contact us.
- **License activation**: Each key is linked to the purchase record (organization name and order number) of the organization, such as a school, that bought it. We do not handle the names or other details of the students who use the App.

We do not use advertising, analytics tools, location information, or contacts.

## 3. Information Stored Only on Your Device

Your learning records and settings are stored only on your device and are not sent to us. We cannot see them.

- Display language and sound settings
- Stage results, story progress, collected words, difficult words, and questions you got wrong
- Coins, items, and the dates and consecutive-day count for the Login Bonus
- Whether you can use Premium
- Error reports that could not be sent (up to 20; deleted once they are sent)
- B2B edition only: activation status, device ID, Endurance Mode records, and temporarily stored audio and images

**How to delete this information**

- Store edition: Delete the App, or clear the App's storage in your device settings.
- B2B edition: Clear this site's data in your browser, or delete the app you added to your home screen. This also removes the activation, so you will need to contact your administrator to keep using the App.

In either case, your learning records cannot be restored.

On Android devices, depending on the device's automatic backup settings, this information may be backed up to your own Google account. We cannot see these backups.

## 4. External Services We Use

The App uses the following external services. Information handled by each service is subject to that provider's privacy policy.

| Service | Provider | Edition | Purpose and information the provider receives |
| --- | --- | --- | --- |
| Firebase (Cloud Firestore) | Google LLC | Both | Storing the information described in Section 2. It stores data on our behalf ([Privacy Policy](https://policies.google.com/privacy)) |
| Google Play billing | Google LLC | Store edition (Android) | Purchasing and paying for Premium. Payment information is not passed to the App ([Privacy Policy](https://policies.google.com/privacy)) |
| App Store billing | Apple Inc. | Store edition (iOS) | Purchasing and paying for Premium. Payment information is not passed to the App ([Privacy Policy](https://www.apple.com/legal/privacy/)) |
| Cloudflare Pages | Cloudflare, Inc. | B2B edition | Delivering the App. Access logs record IP addresses and browser information ([Privacy Policy](https://www.cloudflare.com/privacypolicy/)) |
| Google Fonts | Google LLC | Both | Loading fonts (the shapes of the characters). Because of how internet connections work, your IP address and browser information reach the provider ([Privacy Policy](https://policies.google.com/privacy)) |

The App never sends purchaser information or order numbers to our servers.

## 5. Retention Periods, Deletion Requests, and Disclosure to Third Parties

We delete the information we store once the following periods have passed.

| Information | Retention period | What to tell us when requesting deletion |
| --- | --- | --- |
| Rankings | 1 year from submission | Your nickname, score, and the approximate date and time you submitted |
| Error reports | 90 days from submission | The "Report ID" shown on the error screen |
| License activation records | 1 year after the key expires | The key and the organization name, sent by the person in charge at the organization that purchased the key |

If you find an inappropriate nickname in the rankings, please also contact us using the details in Section 6. We will review it and delete it.

We do not provide or sell the information we collect to third parties, except in the following cases:

- When we entrust the external services in Section 4 with storing or processing data on our behalf
- When we are required to disclose it under laws and regulations
- When it is necessary to protect a person's life, body, or property and it is difficult to obtain that person's consent

Communications are encrypted (HTTPS). Stored information is managed so that writing and reading are limited to what is necessary.

## 6. Use by Children, Changes to This Policy, and Contact

**Use by children**: The App is not primarily directed at children under the age of 13. Parents and guardians, please also advise minors not to use their real name or any other name that could identify them when submitting to the rankings.

**Changes to this Policy**: We will update this page when the information we handle or the services we use change. If the changes are significant, we will also let you know in the App.

**Contact**

- Operator: EJwFukaya
- Address: VORT Akihabara IV 2F, 1-7-8 Kanda Sudacho, Chiyoda-ku, Tokyo, Japan
- Email: info@easyjstudio.com

Established: November 30, 2026
`,
  },
};
