# Advanced Dashboard for note (Chrome Extension)

[note](https://note.com/) の記事統計（PV・スキ・コメント数など）を自動収集し、[Advanced Dashboard for note](https://ad4n.dev/) の Web アプリへ連携するための Chrome 拡張機能です。

## 概要

note にはクリエイター向けの統計画面（ダッシュボード）がありますが、記事ごとの推移を横断的に分析することはできません。この拡張機能はブラウザで note にログインした状態のセッションを利用して note の非公開 API から統計・記事情報を取得し、Advanced Dashboard for note の API へ送信します。ユーザーは拡張機能のポップアップから取得を実行し、蓄積されたデータを Web アプリのダッシュボードで確認します。

## 主な機能

- **Clerk によるサインイン / サインアップ**（`@clerk/chrome-extension`）
- **note アカウントの初回紐づけ**：note にログインした状態で自身のユーザー情報を取得し、Advanced Dashboard for note のアカウントと紐づける
- **統計の取得・送信**：note の内部 API（PV/スキ/コメント数、記事一覧）をページングしながら取得し、前回取得時から更新がある記事のみ Advanced Dashboard for note の API に送信
- **進捗表示付きの取得処理**：取得〜送信までの進捗をプログレスバーで表示

## 画面構成（ポップアップ）

| ページ | 内容 |
| --- | --- |
| `OnboardingPage` | 未サインイン時のログイン/新規登録導線 |
| `InitialSettingsPage` | 初回のみ表示。note アカウント情報の取得とアカウント紐づけ |
| `MainPage` | 紐づいた note アカウントの表示、統計取得の実行、Web アプリを開く |
| `SettingsPage` | 設定画面 |

## 技術スタック

- **Vite** + **@crxjs/vite-plugin**（Manifest V3 拡張機能のビルド）
- **React 19** / **TypeScript**
- **Mantine**（UI コンポーネント）/ **Tailwind CSS**
- **Clerk**（認証、`@clerk/chrome-extension`）
- **Zod**（note API レスポンスのスキーマ検証）
- **openapi-fetch** / **openapi-typescript**（Advanced Dashboard for note API クライアント・型生成）
- **dayjs**（日時処理、タイムゾーン変換）

## セットアップ

```bash
pnpm install
```

`.env` を作成し、以下の環境変数を設定してください（`.env.example` 参照）。

| 変数名 | 用途 |
| --- | --- |
| `VITE_CLERK_PUBLISHABLE_KEY` | Clerk の Publishable Key |
| `VITE_WEB_APP_URL` | Advanced Dashboard for note Web アプリの URL（ログイン/ダッシュボード遷移に使用） |
| `VITE_API_BASE_URL` | Advanced Dashboard for note バックエンド API のベース URL |
| `VITE_CLERK_SYNC_HOST` | 本番ビルド時に必須。Clerk のセッション同期用ホスト |

## 開発

```bash
pnpm dev
```

Vite の開発サーバーが起動します（ポート `4000`）。`chrome://extensions` で「パッケージ化されていない拡張機能を読み込む」から `dist` ディレクトリを指定して読み込んでください。

## ビルド

```bash
pnpm build
```

型チェック後に本番ビルドを行い、`dist` に出力するとともに `release/` に配布用 zip（`crx-advanced-dashboard-for-note-chrome-<version>.zip`）を生成します。

## その他のコマンド

```bash
pnpm lint                # ESLint
pnpm preview             # ビルド済み拡張機能のプレビュー
pnpm generate:api-types  # ローカルの API（http://localhost:8787/docs）からOpenAPI型を生成
```

## ディレクトリ構成

```
src/
├── lib/            # note API クライアント・スキーマ、共通ユーティリティ
├── popup/
│   ├── components/ # 共通UIコンポーネント
│   ├── contexts/    # React Context（ページ遷移・ユーザー情報）
│   ├── hooks/       # データ取得・統計更新などのカスタムフック
│   ├── pages/       # ポップアップ内の各ページ
│   └── providers/   # Context Provider
└── types/          # 型定義（API 型は自動生成）
```

## 権限

- `storage`, `cookies`
- ホスト権限: `https://note.com/*`, `https://ad4n.dev/*`, `https://clerk.ad4n.dev/*`（開発時のみ Clerk の開発用ホストを追加）

## 関連リポジトリ

- [advanced-dashboard-for-note-web](https://github.com/Natsugure/advanced-dashboard-for-note-web) - Web アプリ
- [advanced-dashboard-for-note-api](https://github.com/Natsugure/advanced-dashboard-for-note-api) - バックエンド API
