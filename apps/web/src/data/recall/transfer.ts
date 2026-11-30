export const transferRecall = `
mechanics/force-equilibrium/transfer|60 N 的吊重以兩條對稱繩懸掛。各繩與水平由 30° 改成 90° 時，單繩張力如何變化？|比較兩股張力的垂直分量。|在 30° 時 T＝60/(2×0.5)＝60 N；90° 時 T＝60/2＝30 N。若吊法更趨水平，垂直分力的比例會更小，張力會更大。
mechanics/beam/transfer|簡支跨長 6 m，距左端 2 m 處有向下 9 kN 集中力。求右支反力和最大彎矩。|先對左端取矩，再讀載重點兩側的剪力。|右反力 9×2/6＝3 kN，左反力 6 kN。載重左側剪力 +6 kN，右側為 −3 kN，所以最大正彎矩在載重點，為 6×2＝12 kN·m。
materials/concrete/transfer|同一配比的三組試拌中，哪兩組可優先比較自由水對坍度的影響？|一次只讓欲檢查的因子不同。|比較 A、B，只有另加自由水不同。C 同時更動外加劑，也可能改變坍度，不能拿 B、C 的差直接歸因於加水。
materials/cement-strength/transfer|兩個試體直徑都為 100 mm，破壞荷重 235 和 251 kN。先取荷重平均再除面積，和先各算應力再平均有何關係？|面積相同時，除以同一常數是線性運算。|兩者相同：平均荷重 243,000 N，除以 π×50² mm²，平均約 30.94 MPa。面積不同時應先各算其應力，才有不同試體的等權平均。
surveying/elevation-and-leveling/transfer|A 高程 20.000 m，兩站後視總和 2.700 m，前視總和 2.820 m，B 的已知高程 19.900 m。算測得 B 和閉合差（測得減已知）。|先從 A 傳高，再和已知的 B 比。|測得 B 為 20.000＋2.700−2.820＝19.880 m；閉合差為 −0.020 m。若題目允許調整，該路線的改正總和須是 +0.020 m。
surveying/coordinate-computation/transfer|一圈導線分量合計東差 +0.09 m、北差 −0.12 m，總長 300 m。閉合差量值與相對精度約為何？|東北誤差是垂直的兩個分量。|量值 √(0.09²＋0.12²)＝0.15 m，相對閉合比 0.15/300＝1/2000。分配改正之前仍要依題意比較容許值和原始觀測品質。
drafting/scale/transfer|實際 12 m × 8 m 的基地畫成 1:200，最初圖框內面積為何？若縮印為原大小 80%，圖框內面積又是多少？|先得到圖上兩條邊，再做二次比例。|原圖 6 cm×4 cm＝24 cm²。縮印後兩邊各乘 0.8，面積為 24×0.64＝15.36 cm²。實際基地面積並未改變。
drafting/orthographic-projection/transfer|讀一個由方塊疊成的模型，前視每欄給最大高度，俯視給佔有格。為何俯視一欄有兩格時，不能把兩格都填滿前視高度作唯一解？|前視顯示同欄最大值，俯視只顯示是否佔有。|至少有一格要達到前視最大高度，其餘格可在一到該高度間變動。若加上側視限制、最低用量或題定高度表，才有足夠條件收斂答案。
chinese/reading-comprehension/transfer|短文寫「中午有二十人走遮雨道；傍晚僅八人」，標題寫「傍晚大家不愛雨遮」。指出兩個應查的分母或條件。|人數下降既可能是總來客降低，也可能是路線選擇改變。|應查兩時段總使用人數，以及是否下雨或替代路線開放。若分別為 20/50、8/10，傍晚的使用比例其實較高。
english/reading-infographics/transfer|Workshop A had 12 arrivals from 9 to 10 and 18 from 10 to 12. Workshop B had 27 arrivals in three hours. Which hourly averages match the evidence?|Use total arrivals divided by total hours.|A averaged (12＋18)/3＝10 arrivals per hour, and B averaged 27/3＝9. Averaging A’s interval rates (12 and 9) without weighting by interval length would give 10.5, which is not the overall hourly rate.
math-c/linear-programming/transfer|在 x,y≥0，x＋y≤7，2x＋y≤10 下，求 5x＋3y 的最大值。|找出兩條斜邊交點，再比較各坐標軸上的截點。|交點 (3,4) 得 27；(5,0) 得 25；(0,7) 得 21；原點為 0，所以最大值 27。坐標軸上的截點也必須符合兩條不等式。
math-c/integration/transfer|水槽一小時進水率 +6 L/h，再兩小時排水率 −2 L/h。求淨量與水流過的總量。|把每段率乘其持續時間，方向取正負。|進水 6 L，排水 4 L。淨存量增加 2 L，進出總量 10 L。只平均 +6 和 −2 並不會得到時間加權結果。
physics/thermodynamics/transfer|穩態牆面的兩層熱阻分別為 0.2 和 0.8 m²·K/W，總溫差 15 K。較高熱阻那一層的溫差是多少？|串聯各層的熱流密度相同。|總熱阻為 1，熱流密度 15 W/m²。0.8 層溫差 15×0.8＝12 K，另層 3 K。兩段溫差加回總溫差 15 K。
geography/population-urban/transfer|甲區面積不變、人口升 10%；乙區人口不變、重劃後面積少 10%。誰的平均人口密度相對成長較大？|分母減少 10% 要除以 0.9。|甲變成 1.1 倍，乙變成 1/0.9≈1.111 倍，乙的相對增幅較大。這是平均密度變化，乙也需要交代重劃造成的範圍差異。
extensions/spatial-design/transfer|舊路完成 8/10 人，平均 50 秒。新路完成 9/10 人，完成者平均 49 秒。如何報告改造效果？|把完成率與完成者的時長分開。|分別寫完成率由 80% 到 90%，完成者平均少 1 秒。保存未完成者卡點並收更多樣本；少一秒不能單獨說明大幅改善。
`;
