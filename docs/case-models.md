# 建築案例模型與投影圖

網站「建築案例實驗室」的 18 案共用 CaseVisualStudy。各案的觀察任務、外部資料、建模邊界列於 apps/web/src/components/caseReferences.ts。建模以外觀和概念辨讀為主，重複構件、曲面、地形、內部空間與附屬建物均有簡化。模型使用公尺。所有圖面均為教學推估，無法代替實測、結構計算或施工圖。

## 重新產生

在專案根目錄執行，使用 Blender 5.2、Node 22.15 以上及已安裝的工作區依賴。

```powershell
& 'C:\Program Files\Blender Foundation\Blender 5.2\blender.exe' -b --factory-startup --python-exit-code 1 -P scripts/case_models.py
node apps/web/scripts/case-drawings.mjs
```

在 Blender 指令末端加上 `-- taipei-101 tpac` 可只重算指定案例。圖面指令會重新讀取全部 GLB。原始場景在 output/models，網站資產在 apps/web/public/cases 各案目錄。若直接修改 .blend，須重新匯出 GLB 與渲染圖再算圖面。重跑 Python 會以參數模型覆寫本機同名場景。

- axon.webp 為正交相機立體渲染，model.glb 採 glTF 的 Y 軸向上。
- 轉回 Blender 座標後，正面由負 Y 看向正 Y，右側由正 X 看向負 X，俯視由正 Z 看向負 Z。SVG 嵌入深度緩衝算出的點陣圖，外廓標註以模型極值計算。請依標註比較，各視圖縮放不同。
- plan.dxf 取模型高度 40% 的水平交線。section.dxf 取深度中點的 XZ 交線，東京國際論壇改取玻璃廳長軸。兩者均為面網格切線，開放表面可能產生開放線段，相交量體可能包含內部線，沒有牆厚、配筋或構造接頭。
- 首屏僅使用靜態資產，按「旋轉模型」才載入 Three.js 及當前案例 GLB。無 WebGL 時仍可讀圖及下載模型。
