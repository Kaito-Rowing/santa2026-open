<p align="center"><img src="assets/hero.svg" alt="Santa 2026 — 自律型アルゴリズム研究" width="100%"></p>

<p align="center"><strong>単に解を探すのではなく、研究そのものをループ化する。</strong></p>
<p align="center"><a href="README.md">English</a> · <a href="docs/architecture.md">設計</a> · <a href="docs/methodology.md">評価方法</a> · <a href="demo/README.md">デモ</a></p>

## 概要

[Kaggle Santa 2026 — The Elf Calculator](https://www.kaggle.com/competitions/santa-2026) は、有限のレジスタ上で四則演算を組み合わせ、与えられた整数の集合をできるだけ少ない命令で生成する最適化競技です。

本プロジェクトでは、単一の探索器の実装にとどまらず、AIによるアルゴリズムの設計・評価、CPU/GPUを用いた並列探索、独立した正当性検証、研究記録の可視化を連携させた実験システムを開発しています。

本リポジトリはその**公開用の研究ポートフォリオ**です。競技中の探索ロジック、解答、個別問題、非公開の評価結果、インフラ構成は含みません。

## 研究システム

![設計・探索・独立検証・観測の関係](assets/architecture.svg)

- 設計・評価：AIが考案した仮説を実装し、比較可能な条件で検証する。
- 計算探索：CPU/GPUの計算資源を活用し、候補を探索する。
- 独立検証：候補の正当性と厳密な改善を確認し、採用可否を判断する。
- 観測：実験結果や系譜、失敗、資源の状況を読み取り専用のダッシュボードで把握し、次の検討へつなげる。

## 公開デモ

競技と無関係な、架空のバッチ処理最適化を用いた小規模なデモです。提案は固定のスクリプトであり、LLMを呼び出しません。正しい改善のみ採用し、不正な候補や申告値の不一致は拒否する流れを再現します。

```bash
node demo/run.mjs
node --test demo/demo.test.mjs
```

![合成デモの最良コスト推移（競技成績ではない）](assets/demo-trajectory.svg)

図の数値は架空の処理モデルから計算したもので、実際の競技スコアや研究性能を表しません。Node.js 20以上で実行でき、追加ライブラリやAPIキーは不要です。

公開範囲は [DISCLOSURE.md](DISCLOSURE.md) を参照してください。研究の詳細な設計と評価方針は英語版の各資料にまとめています。
