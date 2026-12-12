# WATCH CHECKER

手持ちの腕時計を登録し、使用状況・メンテナンス情報・中古市場の参考価格を一元管理できるWebアプリケーションです。

複数の腕時計を所有する中で感じた「最後にいつ使用したか分からなくなる」「メンテナンスや電池交換の時期を把握したい」という課題を解決するために制作しました。

## Demo

**アプリケーション**
https://watchchecker-front.onrender.com

**Backend Repository**
https://github.com/shohgo-yoshikawa/WatchChecker

**Frontend Repository**
https://github.com/shohgo-yoshikawa/watchchecker-front

※無料プランのサーバーを使用しているため、一定時間アクセスがない場合、初回アクセス時に起動まで約1分かかることがあります。

※デモアカウントは複数の利用者で共有しています。登録・編集・削除したデータはほかの利用者にも反映されます。個人情報や実際のパスワードなどは入力しないでください。

## 制作背景・目的

自分自身が複数の腕時計を所有しており、それぞれの使用状況やメンテナンス時期を管理したいと考えたことが制作のきっかけです。

時計の基本情報を記録するだけでなく、機械式時計の稼働状況やクォーツ時計の電池交換、中古市場の価格情報まで管理できるシステムを目指しました。

## 主な機能

### 1. 時計情報の管理

- 時計の新規登録・一覧表示
- 時計情報の詳細表示
- 時計情報の編集・削除
- ブランド名・モデル名・型番などによる検索

### 2. 稼働記録

- 機械式時計の稼働記録
- 最終使用日の管理
- 時計ごとの使用状況の確認

### 3. メンテナンス管理

- 機械式時計のメンテナンス日管理
- クォーツ時計の電池交換日管理

### 4. 稼働アラート

- 最終使用日から30日以上経過した機械式時計を通知
- アラート機能のON/OFF切り替え
- 設定状態をブラウザのlocalStorageに保存

### 5. 中古市場の参考価格表示

- Chrono24の掲載情報を外部API経由で取得
- 時計の型番を利用した価格情報の検索
- 中央値や掲載件数などの参考情報を表示

### 6. ログイン認証

- ログイン・ログアウト
- Spring Bootのセッションによるログイン状態の管理

## 画面イメージ

### 時計一覧画面

![時計一覧](docs/screenshots/watch-list.png)

### 時計詳細画面

![時計詳細](docs/screenshots/watch-detail.png)

### 稼働アラート画面

![稼働アラート](docs/screenshots/watch-alert.png)

### 中古相場画面

![中古相場](docs/screenshots/market-price.png)

## 使用技術

### Frontend

- React 19
- React Router 7
- Vite 8
- Axios
- Bootstrap 5
- React Bootstrap

### Backend

- Java 21
- Spring Boot 4.0.8
- Spring WebMVC
- Spring Security
- MyBatis 4.0.1
- Thymeleaf
- Lombok

### Database

- TiDB Cloud
- MySQL Connector/J

### External API

- Chrono24 API（API.SH経由）

### Infrastructure

- Render
- Docker
- Maven

### Development Tools

- Git
- GitHub
- ESLint

## システム構成

```mermaid
flowchart TD
    A[ユーザー / Browser]
    B[React / Vite]
    C[Spring Boot REST API]
    D[MyBatis]
    E[TiDB Cloud]
    F[API.SH]
    G[Chrono24 掲載情報]

    A --> B
    B -->|Axios / REST API| C
    C --> D
    D --> E
    C --> F
    F --> G
```

## 開発時に工夫した点

### フロントエンドとバックエンドの分離

ReactとSpring Bootを組み合わせ、REST APIを通じてデータをやり取りする構成にしました。
Axiosを利用してAPI通信を行い、フロントエンドとバックエンドの役割を分離しています。

### ログイン認証

Spring Bootのセッションを利用してログイン状態を管理しています。
また、パスワードはBCrypt形式でハッシュ化してデータベースに保存しています。

### 外部API連携

Chrono24の掲載情報をAPI.SH経由で取得し、時計の型番に基づいた中古市場の参考価格を表示する機能を実装しました。

### 環境ごとの設定管理

ローカル環境とクラウド環境でデータベースの接続先を切り替えられるようにしました。
DB接続情報や外部APIのキーは環境変数で管理し、ソースコードに直接記述しない構成にしています。

## ディレクトリ構成

主なフロントエンドの構成です。

```text
watchchecker-front/
├── docs/
│   └── screenshots/
│       ├── watch-list.png
│       ├── watch-detail.png
│       ├── watch-alert.png
│       └── market-price.png
├── public/
├── src/
│   ├── assets/
│   │   └── pages/
│   │       ├── Login.jsx
│   │       ├── WatchList.jsx
│   │       ├── WatchDetail.jsx
│   │       ├── WatchCreate.jsx
│   │       └── WatchEdit.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── package.json
└── README.md
```

## ローカル環境での起動方法

### 必要な環境

- Node.js
- npm
- Java 21
- MySQL互換データベース
- Spring Bootバックエンド

### 1. リポジトリをクローン

```bash
git clone https://github.com/shohgo-yoshikawa/watchchecker-front.git
cd watchchecker-front
```

### 2. パッケージのインストール

プロジェクトのルートディレクトリ（package.jsonがあるフォルダ）で実行します。

```bash
npm install
```

### 3. 環境変数の設定

プロジェクトのルートディレクトリに `.env.local` ファイルを作成し、以下を記述します。

```env
VITE_API_BASE_URL=http://localhost:8080
```

### 4. 開発サーバーの起動

```bash
npm run dev
```

ターミナルに表示されるURLをブラウザで開きます。

通常は以下のURLです。

http://localhost:5173/

※Spring Bootバックエンドとデータベースも起動しておく必要があります。

### その他のコマンド

本番用ビルド：

```bash
npm run build
```

コードの品質チェック：

```bash
npm run lint
```

ビルド結果の確認：

```bash
npm run preview
```

## 関連リポジトリ

- Frontend: https://github.com/shohgo-yoshikawa/watchchecker-front
- Backend: https://github.com/shohgo-yoshikawa/WatchChecker

---

Developed as an individual project.
