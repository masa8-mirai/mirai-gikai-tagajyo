# みらい議会＠多賀城市（フォーク版）

> **フォーク版について（AGPL-3.0 第5条に基づく変更の明示）**
>
> このリポジトリは、本家「みらい議会」（https://github.com/team-mirai/mirai-gikai ）をフォークし、多賀城市議会向けに改変したものです。改変日: 2026-12-11
>
> 主な変更点: サービス名称を「みらい議会＠多賀城市」に変更、ロゴ・ヒーロー画像（AI生成）・OGP画像・カラーテーマの差し替え、シードデータを多賀城市議会 令和8年第1〜4回定例会の実データ（議案等99件、一般質問42名・97項目。出典は多賀城市議会公式サイトのみ、答弁要旨は未収集）に置き換え。第4回定例会は会期中で審議結果未公表のため coming_soon として掲載。AIチャット／AIインタビューは無効化。
>
> これは政党チームみらいが運営しているものではありません。本家サービスは https://gikai.team-mir.ai/ です。

---

# みらい議会

[![Ask DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/team-mirai-volunteer/mirai-gikai)
[![codecov](https://codecov.io/gh/team-mirai/mirai-gikai/branch/develop/graph/badge.svg)](https://codecov.io/gh/team-mirai/mirai-gikai)

## セットアップ

```bash
# Supabaseの起動
npx supabase start

# 環境変数の設定（必要に応じて.envの内容を変更してください）
cp .env.example .env

# パッケージインストール
pnpm install

# SupabaseのDB初期化, 開発用シードデータのセットアップ
pnpm db:reset

# サーバー起動
pnpm dev
```

## マイグレーション

```bash
# マイグレーションファイル生成
npx supabase migration new マイグレーション名

# マイグレーション実行 & 型ファイル更新
pnpm db:migrate
```

## Adminユーザーの作成

1. Supabase Studio上で Authentication > Add User からユーザーを作成
2. Supabase Studio上で以下のSQLを実行

```sql
UPDATE auth.users
SET raw_app_meta_data = raw_app_meta_data || '{"roles": ["admin"]}'::jsonb
WHERE email = '<1で作成したユーザーのemail>';
```

> [!NOTE]
> ローカル開発環境では、`pnpm seed`（`pnpm db:reset` からも実行されます）によって `email: admin@example.com, password: admin123456` のAdminユーザーが作成されます。
> このAdminユーザーは `SUPABASE_URL` が localhost を指している場合のみ作成され、ホスト環境（staging・preview ブランチ等）には作成されません。
> メールアドレス・パスワードを変えたい場合は `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` を設定してください。

## Fork して独自サービスを運営する場合

本リポジトリを fork して独自にサービスを運営する場合は、[Fork ガイドライン](./FORK_GUIDELINES.md) を確認してください。本家サービスとの混同防止のため、ロゴ・カラー・サービス名称などの変更が必要です。
