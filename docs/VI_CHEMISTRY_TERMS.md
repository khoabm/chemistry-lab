# Vietnamese chemistry terminology review

Since 2026-12-07 the Vietnamese chemistry content in `src/i18n/locales/vi/chemistry.json`
and the previously pending scientific captions in `vi/ui.json` are a **machine-assisted
draft written by Claude at the user's request, with teacher/SGK feedback deliberately
skipped for now**. Nothing here is teacher/SGK-approved. Terms follow common Vietnamese
school usage (for example "natri hiđrocacbonat", "đồng(II) sunfat"), but must still be
reviewed before being treated as authoritative. English remains the fallback for any
missing key. See `TRANSLATION_GUIDE.md`.

Edit values in `src/i18n/locales/vi/chemistry.json` (names, reaction explanations,
product names) and `vi/ui.json` (`effect.*`, `result.*Legend`, `sample.*`, `help.*`);
record the reviewer, reference and approval date here once reviewed.

| Stable content key | Canonical English term/content | Vietnamese (draft) | Review status |
| --- | --- | --- | --- |
| `chemical.silver-nitrate` | Silver nitrate | Bạc nitrat | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `chemical.sodium-chloride` | Sodium chloride | Natri clorua | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `chemical.copper-sulfate` | Copper(II) sulfate | Đồng(II) sunfat | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `chemical.sodium-hydroxide` | Sodium hydroxide | Natri hiđroxit | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `chemical.iron-chloride` | Iron(III) chloride | Sắt(III) clorua | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `chemical.calcium-chloride` | Calcium chloride | Canxi clorua | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `chemical.sodium-carbonate` | Sodium carbonate | Natri cacbonat | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `chemical.hydrochloric-acid` | Hydrochloric acid | Axit clohiđric | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `chemical.sodium-bicarbonate` | Sodium bicarbonate | Natri hiđrocacbonat | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `chemical.copper-carbonate` | Basic copper(II) carbonate | Đồng(II) cacbonat bazơ | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `chemical.copper-sulfate-pentahydrate` | Copper(II) sulfate pentahydrate | Đồng(II) sunfat ngậm 5 nước | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `chemical.water` | Water | Nước | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `chemical.zinc` | Zinc | Kẽm | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `reaction.R1.name` / `.explanation` | Silver chloride precipitation / registered explanation | Kết tủa bạc clorua / (see `vi/chemistry.json`) | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `reaction.R2.name` / `.explanation` | Copper(II) hydroxide precipitation / registered explanation | Kết tủa đồng(II) hiđroxit / (see `vi/chemistry.json`) | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `reaction.R3.name` / `.explanation` | Iron(III) hydroxide precipitation / registered explanation | Kết tủa sắt(III) hiđroxit / (see `vi/chemistry.json`) | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `reaction.R4.name` / `.explanation` | Calcium carbonate precipitation / registered explanation | Kết tủa canxi cacbonat / (see `vi/chemistry.json`) | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `reaction.R5.name` / `.explanation` | Acid and bicarbonate gas formation / registered explanation | Axit tác dụng với natri hiđrocacbonat tạo khí / (see `vi/chemistry.json`) | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `reaction.R6.name` / `.explanation` | Simplified acid-base neutralization / registered explanation | Trung hoà axit–bazơ (đơn giản hoá) / (see `vi/chemistry.json`) | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `reaction.R7.name` / `.explanation` | Thermal decomposition of copper carbonate / registered explanation | Nhiệt phân đồng(II) cacbonat bazơ / (see `vi/chemistry.json`) | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `reaction.R8.name` / `.explanation` | Dehydration of copper sulfate pentahydrate / registered explanation | Mất nước của đồng(II) sunfat ngậm nước / (see `vi/chemistry.json`) | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `reaction.R9.name` / `.explanation` | Zinc displaces copper / registered explanation | Kẽm đẩy đồng ra khỏi muối / (see `vi/chemistry.json`) | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `reaction.R10.name` / `.explanation` | Zinc reacts with hydrochloric acid / registered explanation | Kẽm phản ứng với axit clohiđric / (see `vi/chemistry.json`) | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `product.silver-chloride` | Silver chloride | Bạc clorua | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `product.sodium-nitrate` | Sodium nitrate | Natri nitrat | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `product.copper-hydroxide` | Copper(II) hydroxide | Đồng(II) hiđroxit | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `product.sodium-sulfate` | Sodium sulfate | Natri sunfat | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `product.iron-hydroxide` | Iron(III) hydroxide | Sắt(III) hiđroxit | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `product.sodium-chloride` | Sodium chloride | Natri clorua | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `product.calcium-carbonate` | Calcium carbonate | Canxi cacbonat | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `product.water` | Water | Nước | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `product.carbon-dioxide` | Carbon dioxide | Cacbon đioxit | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `product.copper-oxide` | Copper(II) oxide | Đồng(II) oxit | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `product.anhydrous-copper-sulfate` | Anhydrous copper(II) sulfate | Đồng(II) sunfat khan | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `product.zinc-sulfate` | Zinc sulfate | Kẽm sunfat | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `product.copper-metal` | Copper metal | Đồng kim loại | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `product.zinc-chloride` | Zinc chloride | Kẽm clorua | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `product.hydrogen` | Hydrogen | Hiđro | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `chemical.litmus` | Litmus solution | Dung dịch quỳ tím | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `chemical.phenolphthalein` | Phenolphthalein solution | Dung dịch phenolphtalein | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |
| `reaction.R11.name` … `reaction.R14.name` / `.explanation` | Litmus in acid / Litmus in base / Phenolphthalein in base / Phenolphthalein in sodium carbonate | Quỳ tím trong axit / Quỳ tím trong bazơ / Phenolphtalein trong bazơ / Phenolphtalein trong dung dịch natri cacbonat | Machine-assisted draft (Claude, 2026-12-07); pending teacher/SGK |

Formulas/equations never belong in translation overrides. Limiting/excess reactants,
consumption and reaction chaining remain deferred product decisions.
