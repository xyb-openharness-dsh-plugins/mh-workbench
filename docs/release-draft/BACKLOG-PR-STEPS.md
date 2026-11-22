# BACKLOG 回填 PR 步骤草稿（31 号口径，冻结待授权）

1. `cd ~/Downloads/.github`（确认本地 `.github` 仓工作区干净）
2. `git pull --ff-only origin main`（改 `BACKLOG.md` 前先拉取最新 `main`）
3. 编辑 `BACKLOG.md`：罕见病 R2 表第 425 行（序号 #46「恶性高热」）状态列：
   - 现状态：`| 46 | 恶性高热 | 265 | T2 | ⬜ 招募中 | 👤🤝📝 |`
   - 改为：`| 46 | 恶性高热 | 265 | T2 | 🔵 [mh-workbench](https://github.com/xyb-openharness-dsh-plugins/mh-workbench) v0.1.0（2026-11-22 认领，小温宝 HeatPal，[Issue #98](https://github.com/xyb-openharness-dsh-plugins/.github/issues/98)；M0–M6+D1–D4 全绿、MinerU 六部件全链、装机 0.1.0；V3 真机待人工） | 👤🤝📝 |`
4. 只改状态列与仓库登记，不动其他行。
5. `git checkout -b backlog/mh-status && git commit -am "docs(backlog): mark #46 mh-workbench in progress" && git push -u origin backlog/mh-status` → 提 PR 到 `.github` `main`。
6. PR 描述引用 issue #98 与 `mh-workbench` commit。
