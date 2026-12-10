# Image prompts

Every picture the site is still waiting for, with a prompt (or, for real photographs, a shot brief) for
each. Written 10 December 2026 from `npm run images:missing`, the fixed alt text in `src/data/images.ts`
and each article's `imageAlt`, and for the condition illustrations from each condition page's own
"signs" list and "what it looks like" section.

| Group | Pictures | What this file gives |
|---|---|---|
| Services (category and procedure pages, mega menu) | 25 | AI prompt, 4:3 |
| Article headers | 26 | AI prompt, 16:9 |
| Real photographs: equipment, premises, team | 8 | Shot brief (never generate these) |
| Logo | 1 | Nothing to make: see below |
| Condition illustrations (optional) | 77 | AI prompt, 1:1 |

Start with the services pictures: each one appears on several pages and in the Services menu.

## How to use this file

1. Generate (or photograph) the picture at the size shown, or larger with the same shape.
2. Save it at the exact path shown (file name and folder matter; `.jpg` for photos, `.png` for illustrations).
3. Check the picture against its **alt text**. The alt text is already on the site and is read out by screen
   readers and search engines, so the picture must show what it says. If you would rather change the
   picture, change the alt text in `src/data/images.ts` (or the article's `imageAlt`) to match.
4. Run `npm run images:refresh`, then `npm run build`. Until a file arrives the site shows the brand
   placeholder at the same shape, so nothing on the page moves when the real picture is added.

The prompts are written to paste straight into most image tools as they are. Where a tool takes a
separate "negative prompt", paste the line given at the start of each group.

## Rules for every generated picture

- **No words anywhere.** No text, numbers, logos, brand names or readable labels on bottles, devices,
  screens, signs or clothing.
- **No results.** No before-and-after pairs and no "after" faces presented as a treatment result. The site
  never shows invented results.
- **Nothing graphic.** No blood (except the single drop a glucose test needs), no needles going into skin,
  no open wounds in photographs. Injectables are shown at the preparation stage only.
- **No nudity, ever.** Children are always fully clothed, and no picture shows anyone's intimate areas.
  Intimate conditions are drawn as a plain square of skin with no body part you can identify.
- **People.** Nigerian and West African adults and children unless a prompt says otherwise, with real skin
  texture (pores, fine lines, small marks), not airbrushed. Across the whole set, mix skin tones from light
  brown to very deep brown: the clinic treats every skin type and tone. Where the alt text says "dark skin",
  keep it dark.
- **Clinicians are generic.** They must not look like the clinic's lead dermatologist, must not wear
  readable name badges, and must not be presented as the clinic's own staff. Vary age and sex across the set.
- **Devices are generic.** No real product shapes or brands. The site never names equipment the clinic
  does not have; real equipment is photographed, never generated.
- **Look and colour.** Bright, calm, modern clinic in Lagos: white walls, light wood, soft daylight, small
  touches of blush pink (#FF7AB6) and pale glacier blue (#6CC4F5, #F3F9FE). These match the site.
- **Composition.** Keep the subject inside the middle 80% of the frame: the same file is cropped for cards
  and the Services menu.

---

## 1. Services pictures (25)

Size: 1600×1200 (4:3), JPEG, saved in `src/assets/images/services/`.

Negative prompt for this group:

```
text, letters, numbers, watermark, logo, brand name, readable label, before and after, split screen, blood, needle in skin, open wound, nudity, cartoon, 3d render, plastic skin, airbrushed skin, extra fingers, deformed hands, distorted face, dark gloomy lighting
```

### services/consultation.jpg

Used on: /services/dermatology-consultations/, the Services menu (featured), /services/
Alt text: "Dermatologist examining the skin on a patient’s forearm during a consultation"

```
A Nigerian male dermatologist in his forties, white coat over a pale blue shirt, sits beside a woman patient with medium-brown skin on an examination couch and gently holds her forearm, looking closely at the skin through a small handheld magnifier with a ring light. She watches calmly. Bright modern consulting room in Lagos, white walls, light wood desk, a blush pink cushion, window daylight. Editorial health photography, 50mm lens, shallow depth of field, true-to-life skin texture, calm and warm mood, no text, no logos, 4:3 landscape.
```

### services/online-consultation.jpg

Used on: /services/dermatology-consultations/online-consultation/
Alt text: "Patient speaking with a dermatologist on a laptop video call"

```
A young Nigerian man with dark skin sits at a small table in a bright Lagos apartment, speaking with a dermatologist on an open laptop video call. On the softly blurred screen, a woman dermatologist in a white coat and a pale blue hijab is listening, framed from the shoulders up. He gestures towards his own cheek as he explains. Plants and a window with daylight behind him. Editorial lifestyle photography, 35mm lens, shallow depth of field, natural skin texture, the laptop screen shows no interface text, no logos, 4:3 landscape.
```

### services/medical-dermatology.jpg

Used on: /services/clinical-dermatology/
Alt text: "Close view of a dermatologist checking a rash on a patient’s arm"

```
Close view of a dermatologist's gloved hands gently stretching the skin on the upper arm of a patient with deep brown skin, checking a few small, dry, slightly scaly patches that are a little darker and greyer than the surrounding skin. A small magnifier is held just above. Soft daylight from the side shows the skin texture clearly. Clean clinical background in white and pale glacier blue, out of focus. Editorial medical photography, macro-style 85mm lens, accurate skin colour, not graphic, no text, no logos, 4:3 landscape.
```

### services/skin-cancer-sun.jpg

Used on: /services/skin-cancer-care/
Alt text: "Person with dark skin applying sunscreen to the face outdoors"

```
A Nigerian woman in her thirties with dark skin stands outdoors on a bright, palm-lined Lagos waterfront and smooths white sunscreen lotion onto her cheekbone with her fingertips, a plain white unlabelled tube in her other hand. She wears a light linen shirt and squints slightly in strong sun. Clear sky, sea and palms softly blurred behind. Editorial lifestyle photography, natural sunlight, 50mm lens, true-to-life skin texture, no text, no logos, 4:3 landscape.
```

### services/skin-cancer-dermoscopy.jpg

Used on: /services/skin-cancer-care/mole-mapping-and-dermoscopy/, /services/skin-cancer-care/mohs-surgery/
Alt text: "Dermatoscope held against a mole on dark skin"

```
Close view of a gloved hand holding a modern handheld dermatoscope (a plain, unbranded black and silver lens with a soft ring light) against a small, round, evenly dark-brown mole on the upper back of a person with dark skin. The surrounding skin is smooth with natural texture. Clinic background softly out of focus in white and pale glacier blue. Editorial medical photography, 85mm macro, crisp focus on the lens and mole, calm and clinical, no text, no logos, 4:3 landscape.
```

### services/patch-testing.jpg

Used on: /services/skin-tests-and-diagnostics/, /services/skin-tests-and-diagnostics/patch-testing/
Alt text: "Patch test panels applied to a patient’s upper back"

```
The upper back of a seated man with medium-brown skin, seen from behind and from the shoulders down to mid-back, with two neat vertical rows of white hypoallergenic patch test strips taped on either side of the spine, each strip showing a line of small square chambers. A clinician's gloved hand presses the edge of one strip flat. No writing or numbers on the strips. Bright clean treatment room, soft daylight. Editorial medical photography, 50mm lens, accurate skin tone, no text, no logos, 4:3 landscape.
```

### services/hair-scalp.jpg

Used on: /services/hair-and-scalp/, /services/hair-and-scalp/prp-for-hair-loss/, /services/hair-and-scalp/hair-transplant/, /services/skin-tests-and-diagnostics/trichoscopy/
Alt text: "Dermatologist examining a patient’s scalp and hairline"

```
A woman with dark skin and natural coily hair gathered in a soft puff sits in a clinic chair while a dermatologist stands behind her, parting the hair near her front hairline with a fine-tooth comb and looking closely at the scalp under a small lamp. The dermatologist, a man in his fifties with light-brown skin and a white coat, wears gloves. Bright modern clinic, white and light wood, soft daylight. Editorial health photography, 50mm lens, shallow depth of field, real hair texture, no text, no logos, 4:3 landscape.
```

### services/nails.jpg

Used on: /services/nail-care/
Alt text: "Close view of a dermatologist examining a patient’s fingernails"

```
Close view of a dermatologist's gloved hands holding a patient's relaxed hand, fingers spread, while looking at the fingernails through a small magnifier. The patient's hand has medium-brown skin and clean, short, unpainted natural nails. A white towel on a light wood surface underneath, soft side light from a window. Editorial medical photography, 85mm macro, crisp focus on the nails, true-to-life skin, no text, no logos, 4:3 landscape.
```

### services/childrens-skin.jpg

Used on: /services/childrens-skin-care/
Alt text: "Parent holding a young child while a dermatologist looks at the child’s arm"

```
A Nigerian mother with dark skin, wearing a colourful ankara top, sits holding her fully clothed two-year-old on her lap in a bright clinic room. A friendly woman dermatologist with light-brown skin, white coat and pink stethoscope, crouches at the child's level and gently looks at the child's forearm, smiling. The child holds a small soft toy and looks curious, not upset. White walls, light wood, soft daylight, a pale glacier-blue cushion. Editorial family health photography, 35mm lens, warm and reassuring, no text, no logos, 4:3 landscape.
```

### services/cosmetic.jpg

Used on: /services/aesthetic-treatments/ and its Botox, dermal fillers, medical facials, chemical peels and skin tightening pages
Alt text: "Clinician preparing a patient’s face for an aesthetic treatment"

```
A woman in her thirties with light-brown skin lies back on a white treatment chair, eyes closed, hair held back with a soft white headband. A clinician in a pale blush pink tunic and gloves gently cleanses her cheek with a cotton pad. A small tray of plain, unlabelled supplies sits out of focus beside them. Calm, bright treatment room with white walls and soft daylight. Editorial beauty-clinic photography, 50mm lens, natural skin texture (not airbrushed), no text, no logos, 4:3 landscape.
```

### services/laser-led.jpg

Used on: /services/laser-treatments/, /services/laser-treatments/led-and-ipl/
Alt text: "Patient wearing protective goggles under an LED light therapy panel"

```
A woman with deep brown skin lies relaxed on a white treatment bed, wearing small opaque protective eye goggles, with a curved LED light therapy panel positioned a little above her face, glowing a soft even red light that washes across her cheeks. The rest of the room is calm and dim-bright, white and pale glacier blue. The panel is plain and unbranded. Editorial clinic photography, 35mm lens, gentle glow, true skin texture, no text, no logos, 4:3 landscape.
```

### services/laser-acne-scars.jpg

Used on: /services/laser-treatments/laser-skin-resurfacing/, laser vascular treatment, laser tattoo removal
Alt text: "Laser handpiece treating acne scars on a patient’s cheek"

```
Close view of a clinician's gloved hand holding a slim, plain, unbranded laser handpiece just above the cheek of a man with medium-brown skin who has a few shallow, rolling acne scars on the cheek. He wears opaque protective eye shields. The skin looks calm, with no redness or injury. Soft clinical light, white and pale glacier blue background out of focus. Editorial medical photography, 85mm lens, crisp focus on the handpiece tip, no text, no logos, 4:3 landscape.
```

### services/laser-hair-removal.jpg

Used on: /services/laser-treatments/laser-hair-removal/
Alt text: "Laser hair removal handpiece on a patient’s lower leg"

```
Close view of a plain, unbranded laser hair removal handpiece with a clear square cooling tip pressed gently against the shin of a woman with deep brown skin, a thin sheen of clear cooling gel on the skin. A gloved hand guides the handpiece. Her leg rests on clean white treatment paper. Bright, clinical, soft light. Editorial medical photography, 85mm lens, accurate skin tone, no text, no logos, 4:3 landscape.
```

### services/skin-surgery.jpg

Used on: /services/skin-surgery/, mole removal, cyst and lipoma removal, scar revision, skin biopsy
Alt text: "Gloved hands preparing sterile instruments for a minor skin procedure"

```
Three-quarter view of gloved hands arranging sterile instruments on a blue surgical drape: a small scalpel handle with its blade still in its sealed foil, fine forceps, a needle holder, folded white gauze and a sealed suture packet with no printing. Clean stainless steel, soft overhead light, a bright treatment room out of focus behind. No patient, no blood. Editorial medical photography, 50mm lens, calm and orderly, no text, no logos, 4:3 landscape.
```

### services/wound-care.jpg

Used on: /services/wound-care/
Alt text: "Clinician applying a clean dressing to a patient’s lower leg"

```
A male nurse with dark skin, in navy scrubs and gloves, kneels and wraps a clean white bandage around a fresh dressing on the lower leg of an older seated man with dark skin, whose trouser leg is rolled up. The wound itself is covered and not visible. Bright clinic room, soft daylight, white and light wood. Editorial health photography, 50mm lens, careful and respectful mood, no blood, no text, no logos, 4:3 landscape.
```

### services/foot-care.jpg

Used on: /services/foot-skin-care/
Alt text: "Dermatologist examining the sole of a patient’s foot"

```
A woman dermatologist with medium-brown skin, white coat and a pale glacier-blue hijab, wearing gloves, holds a patient's bare foot resting on the edge of an examination couch and looks closely at the sole and heel under a small lamp. The patient, a man with dark skin, sits with his trouser rolled to the ankle. The sole looks healthy with slightly dry, ashy skin at the heel rim. Bright clean clinic room. Editorial medical photography, 50mm lens, no text, no logos, 4:3 landscape.
```

### services/mens-skin.jpg

Used on: /services/mens-and-womens-skin-health/
Alt text: "Man with dark skin touching his jawline after shaving"

```
A Nigerian man in his early thirties with dark skin stands at a bright bathroom mirror, freshly shaved with a neat low beard line, running his fingertips along his jawline and checking his skin. A white towel over one shoulder, simple white tiles, soft morning daylight. Natural, unretouched skin texture with a few small marks along the beard line. Editorial grooming photography, 50mm lens, no text, no logos, 4:3 landscape.
```

### services/womens-skin.jpg

Used on: /services/mens-and-womens-skin-health/
Alt text: "Woman with dark skin applying moisturiser to her cheek"

```
A Nigerian woman in her thirties with dark skin, hair wrapped in a soft satin scarf, smooths a little white moisturiser onto her cheek with her fingertips, eyes relaxed, in a bright bedroom by a window. A plain, unlabelled white jar on the dressing table. Soft morning light, white and blush pink tones. Natural skin texture, not airbrushed. Editorial lifestyle photography, 50mm lens, shallow depth of field, no text, no logos, 4:3 landscape.
```

### services/pharmacy.jpg

Used on: /services/dermatology-pharmacy/
Alt text: "Shelves of dermatology medicines and skincare products in a clinic pharmacy"

```
Neat white shelves in a small, bright clinic pharmacy, holding tidy rows of plain tubes, pump bottles, jars and small boxes in white, pale blush pink and pale glacier blue packaging with no writing on any of them. A light wood counter in the foreground, softly out of focus. Even, clean lighting, calm and orderly. Editorial interior photography, 35mm lens, no people, no text, no labels, no logos, 4:3 landscape.
```

### services/prp-microneedling.jpg

Used on: /services/aesthetic-treatments/microneedling/, /services/aesthetic-treatments/prp-microneedling/
Alt text: "Microneedling device being used on a patient’s forehead"

```
Close view of a clinician's gloved hand gliding a slim, plain, pen-shaped microneedling device across the forehead of a woman with medium-brown skin, a thin clear serum sheen on the skin, no blood and no visible marks. She lies back with eyes closed and a white headband holding her hair. Soft clinical light, white and pale glacier blue background out of focus. Editorial medical-aesthetic photography, 85mm lens, no text, no logos, 4:3 landscape.
```

### services/regenerative-skin.jpg

Used on: /services/aesthetic-treatments/exosome-therapy/, /services/aesthetic-treatments/pdrn-treatment/
Alt text: "Clinician drawing a clear serum into a syringe for a regenerative skin treatment"

```
Close view of a clinician's gloved hands drawing a clear serum from a small glass vial with no label into a slim syringe, held upright over a white treatment tray with folded gauze. Light catches the liquid. Bright treatment room softly out of focus in white and pale glacier blue. Editorial medical photography, 85mm macro, crisp focus on the vial and syringe, no patient in frame, no text, no logos, 4:3 landscape.
```

### services/laser-pigmentation.jpg

Used on: /services/laser-treatments/laser-pigmentation-removal/
Alt text: "Laser handpiece treating dark spots on a patient’s cheek"

```
Close view of a woman with dark skin lying back with opaque protective eye shields, a few flat dark-brown spots on her cheekbone (marks left by old pimples). A clinician's gloved hand holds a slim, plain, unbranded laser handpiece just above the spots. Calm skin, no redness or injury. Soft clinical light, pale glacier-blue background out of focus. Editorial medical photography, 85mm lens, accurate skin tone, no text, no logos, 4:3 landscape.
```

### services/internal-medicine.jpg

Used on: /services/internal-medicine/, general medical consultation, high cholesterol, infectious diseases
Alt text: "Doctor listening to a patient’s chest with a stethoscope"

```
A Nigerian male doctor in his fifties with dark skin, white coat, listens with a stethoscope placed on the upper chest of a seated woman patient in her sixties with medium-brown skin, over her thin cotton blouse. She breathes in calmly and looks ahead. Bright consulting room, light wood desk, white walls, soft daylight. Editorial health photography, 50mm lens, warm and respectful, no text, no logos, 4:3 landscape.
```

### services/blood-pressure.jpg

Used on: /services/internal-medicine/hypertension/
Alt text: "Blood pressure cuff on a patient’s upper arm during a reading"

```
A blood pressure cuff wrapped around the bare upper arm of a seated man with dark skin, his arm resting on a desk. A small digital monitor on the desk has a plain dark screen with no readable numbers. A clinician's hand adjusts the cuff. Bright clinic room, soft daylight, white and light wood. Editorial health photography, 50mm lens, focus on the cuff, no text, no logos, 4:3 landscape.
```

### services/diabetes.jpg

Used on: /services/internal-medicine/diabetes/
Alt text: "Finger-prick blood glucose test being taken with a glucose meter"

```
Close view of the fingertip of a person with medium-brown skin touching a single small drop of blood to a test strip inserted in a plain, unbranded handheld glucose meter. A clinician's gloved hand steadies the meter. The meter screen is blank. White desk, soft daylight, calm and clean. Editorial medical photography, 85mm macro, only the one small drop of blood, no text, no numbers, no logos, 4:3 landscape.
```

---

## 2. Article headers (26)

Size: 1600×900 (16:9), JPEG, saved in `src/assets/images/articles/` with the article's file name.
Each header also appears as a card on /blog/.

Negative prompt for this group:

```
text, letters, numbers, watermark, logo, brand name, readable label, before and after, split screen, blood, needle in skin, open wound, nudity, cartoon, 3d render, plastic skin, airbrushed skin, extra fingers, deformed hands, distorted face
```

### articles/botox-or-fillers.jpg

Article: "Botox or fillers: what's the difference?"
Alt text: "Clinician marking treatment points on a woman's forehead before an injectable treatment"

```
A woman in her late thirties with medium-brown skin reclines on a white treatment chair, eyes closed, hair held back with a white headband. A clinician's gloved hand places small dots on her forehead with a white skin-marking pencil. No needles or syringes in view. Calm, bright treatment room, white and blush pink tones, soft daylight. Editorial beauty-clinic photography, 50mm lens, natural skin texture, subject slightly right of centre with calm space on the left, no text, no logos, 16:9 landscape.
```

### articles/dermatologist-or-aesthetician.jpg

Article: "Dermatologist or aesthetician: who should you see?"
Alt text: "Treatment room with a facial steamer and trolley beside a doctor's examination lamp"

```
An empty, bright treatment room: a white facial treatment bed, a plain white facial steamer on a stand and a small trolley with folded towels on one side, and a doctor's adjustable examination lamp on a stand on the other side. White walls, light wood floor, a pale glacier-blue cabinet, soft daylight from a window. Editorial interior photography, 35mm lens, calm and tidy, no people, no text, no logos, 16:9 landscape.
```

### articles/dermatologist-or-pharmacist.jpg

Article: "When should I see a dermatologist instead of a pharmacist?"
Alt text: "Pharmacist handing a small paper bag across a pharmacy counter to a customer"

```
Inside a bright community pharmacy in Lagos, a pharmacist with light-brown skin in a white coat hands a small folded white paper bag across the counter to a young woman customer with dark skin. Shelves of products behind are softly out of focus, with no readable labels. Warm, friendly moment, daylight. Editorial lifestyle photography, 35mm lens, no text, no logos, 16:9 landscape.
```

### articles/diabetes-and-your-skin.jpg

Article: "Diabetes and your skin: signs to watch"
Alt text: "Doctor examining the sole of a patient's foot during a diabetes foot check"

```
A doctor with dark skin, white coat and gloves, sits on a low stool and gently touches the sole of an older man's bare foot with a thin nylon monofilament, a simple diabetes foot sensation check. The patient, a man in his sixties with dark skin, sits on an examination couch with his trouser rolled up. Bright clinic room, soft daylight. Editorial medical photography, 50mm lens, calm and caring, no text, no logos, 16:9 landscape.
```

### articles/do-black-people-need-sunscreen.jpg

Article: "Do Black people need sunscreen?"
Alt text: "Man with dark skin applying a tinted sunscreen to his forehead outdoors"

```
A Nigerian man in his late twenties with dark skin stands outdoors in bright Lagos sunshine and rubs a small amount of tinted sunscreen into his forehead with two fingers, a plain unlabelled tube in his other hand. He wears a light shirt; palm trees and a bright sky are blurred behind. Editorial lifestyle photography, strong natural sunlight, 50mm lens, true-to-life skin texture, subject off-centre to the right, no text, no logos, 16:9 landscape.
```

### articles/do-chemical-peels-darken-black-skin.jpg

Article: "Do chemical peels darken Black skin?"
Alt text: "Clinician applying a clear peel solution to a woman's cheek with a fan brush"

```
A woman with dark skin lies back on a white treatment chair, eyes closed, hair wrapped in a white towel. A clinician's gloved hand sweeps a clear peel solution across her cheek with a soft fan brush; a small glass dish with no label sits nearby. Calm skin, no redness. Bright treatment room, white and pale glacier blue, soft daylight. Editorial medical-aesthetic photography, 85mm lens, no text, no logos, 16:9 landscape.
```

### articles/does-food-cause-acne.jpg

Article: "Does food cause acne?"
Alt text: "Plate of rice, beans, fried plantain and vegetables beside a glass of water"

```
A home-style Nigerian meal on a light wood table: a white plate with jollof-style rice, stewed beans, golden fried plantain (dodo) and a side of sliced vegetables, beside a clear glass of water. Soft window daylight from the side, a linen napkin, simple and fresh. Editorial food photography, 45-degree angle, 50mm lens, natural colours, no text, no logos, 16:9 landscape.
```

### articles/exosomes-prp-or-pdrn.jpg

Article: "Exosomes, PRP or PDRN: what each one does"
Alt text: "Tubes of platelet-rich plasma in a rack beside a microneedling device on a clinic tray"

```
A clean white clinic tray holding a small rack of clear blood collection tubes after spinning, each showing a pale amber plasma layer above a darker red layer, beside a slim, plain, pen-shaped microneedling device and folded gauze. No labels or writing on anything. Soft clinical daylight, white and pale glacier-blue background. Editorial medical still-life photography, 50mm lens, crisp and calm, no text, no logos, 16:9 landscape.
```

### articles/how-long-does-acne-treatment-take-to-work.jpg

Article: "How long does acne treatment take to work?"
Alt text: "Calendar page with weeks marked off beside a tube of acne gel"

```
A paper calendar page lying on a light wood dressing table, its grid of days with several weeks marked off by hand with small pink ticks, the printed numerals too small and soft to read, beside a plain white tube of gel with no label and a small pot of moisturiser. Soft morning light, a sprig of green leaves. Editorial still-life photography, overhead angle, calm and hopeful, no readable text, no logos, 16:9 landscape.
```

### articles/how-to-care-for-your-skin-during-harmattan.jpg

Article: "How to care for your skin during harmattan"
Alt text: "Hazy harmattan sky over a Lagos street with a woman wearing a light scarf"

```
A Lagos street in harmattan season: dusty, pale-grey haze softening the buildings and palm trees, the sun a dim white disc. A woman with dark skin walks towards the camera wearing a light scarf loosely over her head and shoulders, holding it near her face against the dry wind. Muted, warm, hazy colours. Editorial street photography, 85mm lens, shallow depth of field, no readable signs, no text, no logos, 16:9 landscape.
```

### articles/how-to-choose-a-dermatologist-in-lagos.jpg

Article: "How to choose a dermatologist in Lagos"
Alt text: "Patient speaking with a dermatologist across a desk in a bright consulting room"

```
A young woman with medium-brown skin sits across a light wood desk from a dermatologist, explaining something with an open hand. The dermatologist, a man in his forties with dark skin and a white coat, listens and takes notes on a paper pad. Bright modern consulting room in Lagos, white walls, a pale glacier-blue chair, window daylight. Editorial health photography, 35mm lens, warm and attentive, no readable writing, no text, no logos, 16:9 landscape.
```

### articles/how-to-exfoliate-your-skin-safely.jpg

Article: "How to exfoliate your skin safely"
Alt text: "Hands holding a small bottle of exfoliating lotion and a cotton pad"

```
Close view of a woman's hands with medium-brown skin holding a small, plain, unlabelled glass bottle of clear exfoliating lotion in one hand and a round white cotton pad in the other, over a white bathroom counter. Soft morning daylight, a folded towel and a small green plant out of focus. Editorial beauty still-life photography, 85mm lens, natural skin texture, no text, no logos, 16:9 landscape.
```

### articles/how-to-get-rid-of-dark-spots-on-your-face.jpg

Article: "How do I get rid of dark spots on my face?"
Alt text: "Woman with dark skin applying sunscreen to her cheek in front of a mirror"

```
A woman in her thirties with dark skin and a few faint flat dark marks on her cheek stands at a bright bathroom mirror and smooths white sunscreen onto her cheek with her fingertips, seen over her shoulder with her reflection in focus. A plain unlabelled tube on the basin. Soft morning daylight, white tiles. Editorial beauty photography, 50mm lens, natural unretouched skin, no text, no logos, 16:9 landscape.
```

### articles/how-to-get-rid-of-pimples.jpg

Article: "How to get rid of pimples"
Alt text: "Young woman with dark skin rinsing her face with water at a bathroom basin"

```
A young woman in her early twenties with dark skin leans over a white bathroom basin and splashes clean water onto her face with both hands, eyes closed, water droplets catching the light, hair tied up with a band. A few small spots on her chin and forehead, natural skin texture. Bright bathroom, white tiles, soft morning light. Editorial lifestyle photography, 50mm lens, fresh and calm, no text, no logos, 16:9 landscape.
```

### articles/is-hair-loss-after-childbirth-normal.jpg

Article: "Is hair loss after childbirth normal?"
Alt text: "Mother holding a young baby while looking at strands of hair in her comb"

```
A Nigerian mother in her early thirties with dark skin and natural hair sits on the edge of a bed holding her sleeping baby (about four months old, fully clothed, wrapped in a soft blanket) in one arm, and looks thoughtfully at a few strands of her own hair caught in a wide-tooth comb in her other hand. Soft morning daylight, white bedding, calm and gentle mood. Editorial lifestyle photography, 50mm lens, no text, no logos, 16:9 landscape.
```

### articles/is-laser-hair-removal-safe-on-dark-skin.jpg

Article: "Is laser hair removal safe on dark skin?"
Alt text: "Laser hair removal handpiece with a cooling tip against the lower leg of a woman with dark skin"

```
Close view, side angle, of a plain, unbranded laser hair removal handpiece with a clear square cooling tip pressed gently against the lower leg of a woman with very dark skin, a thin sheen of clear cooling gel on the skin, a gloved hand guiding it. Her leg rests on white treatment paper. Soft, bright clinical light, pale glacier-blue background out of focus. Editorial medical photography, 85mm lens, accurate deep skin tone, no text, no logos, 16:9 landscape.
```

### articles/is-skin-lightening-safe.jpg

Article: "Is skin lightening safe?"
Alt text: "Unlabelled jars and tubes of skin lightening cream on a market stall"

```
A wooden market stall table in a busy open-air Lagos market, crowded with plain white jars, squeeze tubes and small tubs of cream with no labels, printing or brand names, some stacked in pyramids. Strong daylight, colourful fabric awning above, shoppers softly blurred in the background. Editorial documentary photography, 35mm lens, realistic and slightly cautionary mood, no text, no logos, 16:9 landscape.
```

### articles/pico-laser-or-q-switch-laser-for-dark-spots.jpg

Article: "Pico laser or Q-switch laser for dark spots?"
Alt text: "Laser handpiece held close to a woman's cheek while she wears protective eye shields"

```
A woman with medium-dark brown skin lies back with small opaque protective eye shields over her eyes. A clinician's gloved hand holds a slim, plain, unbranded laser handpiece close to her cheek, which shows a few flat dark spots. Calm skin, no redness. Clean, bright treatment room, white and pale glacier blue, soft light. Editorial medical photography, 85mm lens, crisp focus on the handpiece tip, no text, no logos, 16:9 landscape.
```

### articles/ringworm-or-eczema.jpg

Article: "Ringworm or eczema: how to tell the difference"
Alt text: "Close view of a round, scaly patch on the forearm of a person with brown skin"

```
Close view of the inner forearm of a person with brown skin showing one round patch about three centimetres across with a slightly raised, fine-scaly, darker grey-brown border and a calmer, clearer centre. The surrounding skin is normal, with natural texture and fine hairs. Soft daylight from the side shows the scale. Plain light background. Editorial medical photography, 100mm macro, accurate colour, not graphic, no text, no logos, 16:9 landscape.
```

### articles/shea-butter-black-soap-and-home-remedies.jpg

Article: "Shea butter, black soap and other home remedies: what helps and what harms"
Alt text: "Raw shea butter in a calabash beside bars of African black soap on a wooden table"

```
A half calabash filled with raw, creamy pale-yellow shea butter, a wooden spoon resting in it, beside two rough, dark brown bars of African black soap and a few shea nuts, on a weathered wooden table. Warm natural side light, a woven raffia mat underneath. Editorial still-life photography, 50mm lens, rich natural textures, no text, no labels, no logos, 16:9 landscape.
```

### articles/what-is-this-white-patch-on-my-skin.jpg

Article: "What is this white patch on my skin?"
Alt text: "Pale patch on the cheek of a child with brown skin, seen in daylight"

```
A smiling girl of about eight with brown skin, in a school uniform blouse, stands outdoors in soft daylight. On one cheek there is a round, slightly paler patch with soft, blurred edges and a fine dry surface, lighter than her skin but not milk-white. Gentle shade from a tree, a calm schoolyard blurred behind. Editorial family photography, 85mm lens, natural skin texture, warm and reassuring, no text, no logos, 16:9 landscape.
```

### articles/why-does-my-body-smell-even-after-bathing.jpg

Article: "Why does my body smell even after bathing?"
Alt text: "Folded cotton shirts and a bar of plain soap on a bathroom shelf"

```
A white bathroom shelf holding a neat stack of folded cotton shirts in white, pale blue and soft pink, beside a plain bar of white soap on a small wooden dish and a rolled towel. Fresh, clean morning light from a window, white tiles. Editorial still-life photography, 50mm lens, calm and fresh, no text, no labels, no logos, 16:9 landscape.
```

### articles/why-does-my-scalp-itch-after-braiding.jpg

Article: "Why does my scalp itch after braiding?"
Alt text: "Close view of neat box braids at the crown of a woman's head showing the scalp partings"

```
Close view from above of neat, medium-sized black box braids at the crown of a woman's head, with clean square scalp partings between them. Her scalp is dark brown and healthy-looking, with a little natural dryness along the partings. Soft daylight, shallow depth of field. Editorial hair photography, 85mm lens, real hair and scalp texture, no text, no logos, 16:9 landscape.
```

### articles/why-does-my-skin-itch-at-night.jpg

Article: "Why does my skin itch at night?"
Alt text: "Person in bed at night scratching their forearm, lit by a bedside lamp"

```
A person in their thirties with dark skin sits up in bed at night in light cotton pyjamas and scratches their forearm, looking tired. A warm bedside lamp lights one side of the scene; the rest of the bedroom is in soft shadow, a clock-free bedside table with a glass of water. Calm, quiet, realistic mood. Editorial lifestyle photography, 35mm lens, low warm light, no text, no logos, 16:9 landscape.
```

### articles/why-is-my-face-darker-than-my-body.jpg

Article: "Why is my face darker than my body?"
Alt text: "Woman with dark skin comparing the tone of her face and neck in a hand mirror"

```
A woman in her thirties with dark skin holds a round hand mirror and studies her reflection, comparing the slightly darker tone of her cheeks and forehead with the lighter tone of her neck, one hand touching her jaw. Soft, even daylight by a window, white and blush pink bedroom tones. Natural unretouched skin. Editorial beauty photography, 50mm lens, no text, no logos, 16:9 landscape.
```

### articles/will-my-hair-grow-back.jpg

Article: "Will my hair grow back?"
Alt text: "Woman with natural hair examining her hairline in a mirror"

```
A woman in her forties with dark skin and short natural coily hair leans towards a bathroom mirror, lifting the hair at her temple with her fingertips to look at her front hairline, which is a little thinner at the temples. Soft, bright daylight, white tiles. Seen over her shoulder with her reflection in focus. Editorial lifestyle photography, 50mm lens, real hair texture, calm and thoughtful, no text, no logos, 16:9 landscape.
```

---

## 3. Real photographs: shot briefs (8)

These must be real photographs of the clinic, its equipment and its people, never generated: the alt text
names Dr O.C Clinics, and a generated picture would show something that does not exist. Save in
`src/assets/images/real/`.

For every shoot: daylight or soft, even light; white balance set so white walls look white; a tidy room; no
patient records, screens or paperwork in view; written consent from everyone who can be recognised. Use
staff or consenting volunteers as "patients". Shoot a few frames wider than needed so the site can crop.

| File | Size | Alt text (on the site already) | Brief |
|---|---|---|---|
| `real/phototherapy-booth.jpg` | 1600×1200 (4:3) | "The full-body phototherapy booth at Dr O.C Clinics" | The clinic's own phototherapy booth, door open, shot straight on from about 3 m at chest height so the whole booth fits with a little room around it. Lights on if they show safely. No patient inside. |
| `real/phototherapy-handheld.jpg` | 1600×1200 (4:3) | "The digital handheld phototherapy unit at Dr O.C Clinics" | The handheld unit on a clean white surface or held in a gloved hand, three-quarter angle, filling about half the frame. Its screen may show, but no patient details. |
| `real/laser-devices.jpg` | 1600×1200 (4:3) | "Laser devices in a treatment room at Dr O.C Clinics" | The clinic's laser devices in their treatment room, the treatment bed in frame, from a corner at chest height with a 24–35 mm lens. Only devices the clinic really has (these pages name the Q-switch, pico and erbium YAG lasers). |
| `real/specialist-at-work.jpg` | 1800×1200 (3:2) | "The lead consultant dermatologist examining a patient’s skin" | The lead consultant examining a consenting volunteer's forearm or face with a dermatoscope or magnifier, from the side so her face and the examination both show. Matches the portrait already on the site (same coat). The volunteer may face away. |
| `real/exterior.jpg` | 1800×1200 (3:2) | "The entrance to Dr O.C Clinics on Chief Yesufu Abiodun Oniru Road" | The front entrance with the clinic's sign readable, on a bright morning with no cars blocking the door, from across the road at eye level. This is how patients find the door, so show the sign and the entrance clearly. |
| `real/reception.jpg` | 1800×1200 (3:2) | "The reception area at Dr O.C Clinics" | The reception desk and waiting seats from the entrance, as a patient first sees them, 24 mm, lights on, desk clear. One member of staff at the desk is fine (with consent). |
| `real/treatment-room.jpg` | 1800×1200 (3:2) | "A treatment room at Dr O.C Clinics" | One treatment room, made up and ready, from the doorway corner so the bed, lamp and cabinets show, 24 mm. No patient. |
| `real/team.jpg` | 1800×1200 (3:2) | "Members of the Dr O.C Clinics team" | Everyone who wants to appear, clinical and non-clinical, standing together in reception or the corridor in uniform or work clothes, natural smiles, at eye level. No role captions are added on the site, so the picture does not state how many specialists the clinic has. |

## 4. Logo

`src/assets/brand/logo.svg` shows as missing only because the site's own logo has not been copied there.
The logo already exists in `docs/brand/` (`oc-clinics-logo.svg`, `oc-clinics-mark.svg`); it should never be
generated. Until the file is copied, the navigation and footer draw the mark and the name in code, which
looks the same.

---

## 5. Condition illustrations (77, optional)

Size: 1200×1200 (1:1), PNG, saved in `src/assets/images/illustrations/` with the condition's file name
(for example `illustrations/acne.png`). Each appears on `/conditions/{name}/`. The alt text for all of
them is fixed by the site as "Illustration of {condition} on brown skin", so every picture shows brown
skin. Labels are added in HTML on the page, so the pictures carry no words, arrows or numbers.

These are drawn, not photographed: one consistent, calm, textbook style for the whole set, close on the
affected skin only. Pictures of children never show more than a face, scalp, arm, leg or back, and the
conditions of intimate skin are drawn as a plain square of skin with no body part you can identify.

Negative prompt for this group:

```
text, letters, numbers, labels, arrows, watermark, logo, photograph, gore, blood, pus close-up, open flesh, nudity, genitals, breasts, buttocks, cartoon, anime, 3d render, light or white skin, red inflammation on dark skin, distorted anatomy, extra fingers
```

The same style line ends every prompt below; keep it so the set matches.

### illustrations/acne-scars.png
```
Medical illustration of acne scars on the cheek of a person with brown skin: a few narrow, deep ice-pick pits, two broad boxcar dents with sharp edges and gentle wave-like rolling unevenness, with some flat darker brown marks from old spots around them. Skin texture visible in soft side light so the dents show. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/acne.png
```
Medical illustration of acne on the forehead and cheek of a young person with brown skin: a few blackheads and whiteheads, several small inflamed pimples that look dark brown or violet rather than red, one or two with a tiny yellow head, and flat dark marks where earlier spots healed; slightly oily shine. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/alopecia-areata.png
```
Medical illustration of alopecia areata on the scalp of a person with brown skin and short, tightly coiled black hair: one coin-sized, round, completely smooth bald patch, the same colour as the surrounding scalp, with no scale or scarring, and a few very short broken hairs at its edge that taper towards the scalp. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/athletes-foot.png
```
Medical illustration of athlete's foot between the fourth and little toes of a foot with brown skin, toes gently spread: the skin in the toe web is white, soft and soggy, peeling and slightly split, with fine dry scaling spreading onto the sole nearby. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/baby-eczema.png
```
Medical illustration of baby eczema on the cheek of a calm, fully clothed baby with brown skin: dry, rough patches on the cheek that are darker brown and slightly greyish rather than red, with fine scale and tiny raised bumps, the skin around the mouth spared. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/birthmarks-and-haemangiomas.png
```
Medical illustration of a birthmark on the lower back of a baby with brown skin, seen from behind above the waistband of a white nappy: a flat, soft-edged, blue-grey slate-coloured patch (congenital dermal melanocytosis) across the lower back. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/boils-and-abscesses.png
```
Medical illustration of a boil on the outer thigh of a person with brown skin: a firm, raised, dome-shaped lump about two centimetres across with a small pale yellow point at its centre, surrounded by a deeper brown-purple, slightly shiny, swollen zone with blurred edges. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/burns.png
```
Medical illustration of a superficial burn on the back of a hand with brown skin: a patch of skin that is darker and slightly swollen, with the top layer starting to peel at the edges and one small intact clear blister, the surrounding skin normal. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/cellulitis.png
```
Medical illustration of cellulitis on one lower leg of a person with brown skin, shown beside the unaffected leg for comparison: the affected shin is visibly larger, the skin stretched, tight and shiny, with a deeper brown-violet, dusky tone and a blurred edge fading into normal skin. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/chronic-itch.png
```
Medical illustration of chronic itch on the forearm of a person with brown skin: a thickened, dark, leathery patch with exaggerated skin lines (lichen simplex), a few faint straight scratch lines nearby, and several firm, dark brown, dome-shaped itchy bumps scattered further down the arm. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/cold-sores.png
```
Medical illustration of a cold sore at the edge of the lower lip of a person with brown skin: a small cluster of tiny, clear, fluid-filled blisters close together on a slightly swollen, darker dusky base, the rest of the lips normal. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/contact-dermatitis.png
```
Medical illustration of contact dermatitis on the back of the wrist of a person with brown skin, in the exact shape of a watch strap: a sharply bordered band of skin that is darker brown-purple than its surroundings, slightly swollen, with tiny bumps and a few small blisters, dry and lined at the edges. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/corns-and-calluses.png
```
Medical illustration of corns and calluses on a foot with brown skin: a small, round, hard corn with a translucent central core on top of the little toe joint, and a broad, yellow-grey, waxy thickened callus under the ball of the foot, the skin lines running across it. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/cracked-heels.png
```
Medical illustration of cracked heels on a foot with brown skin, seen from behind: a thick, ashy grey-white collar of hard skin around the heel rim, with several vertical splits running up from the sole, the deeper ones darker inside, against the darker skin of the foot. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/cradle-cap.png
```
Medical illustration of cradle cap on the crown of a calm, fully clothed baby with brown skin and fine, short black hair: greasy, yellowish, waxy scales lying in thin plates stuck to the scalp, with slightly lighter skin showing where some scale has lifted. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/cutaneous-lupus.png
```
Medical illustration of discoid lupus on the cheek of a person with brown skin: two round patches, each with a dark brown-violet, slightly raised and scaly rim and a paler, smooth, slightly sunken scarred centre, giving a pale-centre, dark-border look. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/dark-underarms-inner-thighs-knees-and-neck.png
```
Medical illustration of darkening at the side and back of the neck of a person with brown skin: a band of skin that is distinctly darker brown than the face and shoulders, with a soft, velvety, slightly thickened texture and a few small skin tags. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/dermatosis-papulosa-nigra.png
```
Medical illustration of dermatosis papulosa nigra on the cheekbone and temple of an adult with brown skin: many small, smooth, dark brown to black raised spots one to five millimetres across, some flat, some dome-shaped, one or two with a tiny stalk, scattered most densely over the cheekbone and around the outer eye. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/diabetic-foot-ulcers.png
```
Medical illustration of a diabetic foot ulcer under the ball of the foot of a person with brown skin: a small, round, punched-out sore with a pink base, surrounded by a ring of thick, pale callus, drawn in a clean, non-graphic textbook style. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/diaper-rash.png
```
Medical illustration of nappy rash shown as a plain, close square of soft baby skin with no body part identifiable: a broad area that is a deeper brown, slightly purplish and shiny compared with the surrounding brown skin, with one skin crease running across it that stays clear and normal-coloured. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/eczema.png
```
Medical illustration of eczema in the inner elbow crease of a person with brown skin: a dry, rough patch that is dark brown, grey and slightly violet rather than red, with thickened skin showing exaggerated lines, fine scale, and tiny bumps around the hair follicles nearby. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/enlarged-pores.png
```
Medical illustration of enlarged pores on the nose and the inner cheek beside it of a person with brown skin: many small round, dark-rimmed openings, a slightly oily shine and an orange-peel texture, with a few tiny blackheads. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/female-pattern-hair-loss.png
```
Medical illustration of female pattern hair loss seen from above on a woman with brown skin and natural black coily hair: a centre parting that widens towards the crown with more scalp showing through, finer and shorter hairs along it, the front hairline still full. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/folliculitis.png
```
Medical illustration of folliculitis on the upper back of a person with brown skin: a scatter of small bumps, each centred on a hair, some skin-coloured, some dark brown, a few with a tiny yellow head, and small dark dots where earlier bumps have healed; no blackheads. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/fungal-nail-infection.png
```
Medical illustration of a fungal nail infection on the big toenail of a foot with brown skin: a white-yellow and brown discoloured streak spreading back from the free edge, the nail thickened and slightly crumbling at the tip with chalky debris underneath; the other toenails normal. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/genital-warts.png
```
Medical illustration of warts shown as a plain, close square of brown skin with no body part identifiable: a small cluster of soft, raised bumps, some flat and smooth, some with a bumpy cauliflower-like surface, in skin-colour to darker brown. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/hair-breakage.png
```
Medical illustration of hair breakage at the nape of a woman with brown skin and tightly coiled black hair: a patch of short, uneven, rough hairs among longer hair, frayed brush-like tips on the broken ends, and tiny white dots along some hairs where they are about to snap. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/head-lice.png
```
Medical illustration of head lice behind the ear of a child with brown skin and black hair, hair parted: small oval pale-tan eggs (nits) glued to hairs within a centimetre of the scalp, and one grey-brown louse the size of a sesame seed on the scalp. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/heat-rash.png
```
Medical illustration of heat rash (prickly heat) on the side of the neck and upper chest of a person with brown skin: many tiny bumps that are skin-coloured, dark brown or greyish rather than red, with a few pinhead-sized clear, fragile blisters like beads of water, the skin slightly damp. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/hirsutism.png
```
Medical illustration of hirsutism on the chin and jawline of a woman with brown skin: a number of coarse, dark, curly hairs on the chin and along the jaw, with a few small bumps and dark marks where hairs have been plucked or shaved. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/hives.png
```
Medical illustration of hives on the forearm of a person with brown skin: several raised, smooth, map-like swellings (weals) the same colour as the skin or slightly darker, each with a faint paler halo, of different sizes, with no redness. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/hyperhidrosis.png
```
Medical illustration of excessive sweating on the palm of a hand with brown skin: the palm glistening, with many fine beads of sweat across it and along the fingers, the skin itself otherwise normal. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/hyperpigmentation.png
```
Medical illustration of hyperpigmentation on the cheek and jaw of a person with brown skin: several flat, round, darker brown and grey-brown marks where pimples have healed, of different sizes, with smooth normal skin texture and no raised spots. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/ichthyosis.png
```
Medical illustration of ichthyosis on the shin of a person with brown skin: a fine, ashy, grey-white network of small polygonal scales stuck down at the centre with slightly lifted edges, like dried river mud, standing out against the darker skin. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/impetigo.png
```
Medical illustration of impetigo around the nostril and upper lip of a child with brown skin: a few small sores covered by stuck-on golden, honey-coloured crusts, the skin around them slightly darker, the rest of the face normal. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/ingrown-hairs.png
```
Medical illustration of ingrown hairs on the lower leg of a person with brown skin after shaving: several small firm bumps, skin-coloured to dark brown, one with a tiny yellow head, a hair visible as a dark curled loop under the skin in one bump, and dark dots where earlier bumps healed. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/ingrown-toenails.png
```
Medical illustration of an ingrown toenail on the big toe of a foot with brown skin: the skin along one side of the nail is swollen, shiny and slightly darker, pressing over the nail edge, the rest of the toe normal. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/keloids.png
```
Medical illustration of a keloid on the earlobe of a person with brown skin: a smooth, firm, rubbery, shiny raised lump, darker than the surrounding skin, growing beyond the small piercing that started it. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/keratosis-pilaris.png
```
Medical illustration of keratosis pilaris on the back of the upper arm of a person with brown skin: many tiny rough bumps the size of grains of sand, evenly spread, skin-coloured to darker brown, each with a small dark dot or halo, giving a dotted look. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/lichen-planus.png
```
Medical illustration of lichen planus on the inner wrist of a person with brown skin: a cluster of small, flat-topped, shiny bumps a few millimetres across, deep purple-black to slate-grey, with faint fine white lines on their surface, catching the light. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/lichen-sclerosus.png
```
Medical illustration of lichen sclerosus shown as a plain, close square of dark brown skin with no body part identifiable: a sharply contrasting ivory-white, thin, shiny patch with a crinkled surface like cigarette paper, and two small purple bruise-like spots within it. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/male-pattern-hair-loss.png
```
Medical illustration of male pattern hair loss on a man with brown skin and short, low-cut black hair, seen from the front three-quarter view: the hairline receding at both temples into an M shape, with finer, shorter hairs at the edges, the hair at the sides full. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/melasma.png
```
Medical illustration of melasma on the face of a woman with brown skin: flat, darker brown patches with irregular but fairly defined edges on both cheeks, the forehead and the upper lip, in a mirror-image pattern, the skin texture smooth and normal. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/moles.png
```
Medical illustration of normal moles on the forearm of a person with brown skin: three small, round, evenly coloured dark brown to black spots with clear, smooth edges, one flat and two slightly raised, each smaller than a pencil eraser. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/molluscum-contagiosum.png
```
Medical illustration of molluscum contagiosum on the inner elbow of a child with brown skin: a small group of smooth, firm, shiny, dome-shaped bumps two to five millimetres across, skin-coloured to slightly pearly, each with a tiny central dimple, with a little dry skin around them. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/nail-psoriasis.png
```
Medical illustration of nail psoriasis on the fingernails of a hand with brown skin: small pits across the nail surfaces, one nail lifting from its bed at the tip with a darker border, and a yellow-brown oil-drop patch under another nail. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/paronychia.png
```
Medical illustration of paronychia on a fingernail of a hand with brown skin: one side of the nail fold is swollen, tense and shiny, darker brown-purple than the rest of the finger, with a small pale yellow area where pus has gathered beside the nail. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/pemphigoid.png
```
Medical illustration of pemphigoid on the inner forearm of an older person with brown skin: two firm, dome-shaped, tense blisters one to two centimetres across filled with clear fluid, on darker, slightly swollen skin, with raised, darker itchy patches nearby. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/pemphigus.png
```
Medical illustration of pemphigus on the upper chest of a person with brown skin, drawn in a clean, non-graphic textbook style: a few shallow, paler raw areas where the dark surface layer has been lost, each with a collar of loose skin at its edge, and some dark crusts. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/photodermatoses.png
```
Medical illustration of a sun-sensitive rash on the outer forearm and back of the hand of a person with brown skin: crops of tiny, itchy, skin-coloured to dark bumps on the sun-exposed skin, stopping sharply at the line where a shirt sleeve covered the arm. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/pityriasis-rosea.png
```
Medical illustration of pityriasis rosea on the back of a person with brown skin: one larger oval herald patch two to five centimetres across and many smaller oval patches lining up along the skin lines in a fir-tree pattern, each grey-brown to violet with a fine collar of scale just inside its edge. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/pityriasis-versicolor.png
```
Medical illustration of pityriasis versicolor on the upper chest and shoulder of a person with brown skin: many small round and oval patches, lighter tan and beige than the surrounding skin, some joining into larger areas, with a fine powdery scale. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/plantar-warts.png
```
Medical illustration of a plantar wart on the ball of the foot of a person with brown skin: a well-defined disc of rough, grey-yellow thickened skin set into the sole, with tiny black pinpoint dots in its centre and the skin lines going around it, not through it. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/post-inflammatory-hypopigmentation.png
```
Medical illustration of post-inflammatory hypopigmentation on the cheek of a person with brown skin: a round patch that is lighter than the surrounding skin but not milk-white, with soft, blurred edges and normal skin texture. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/pregnancy-skin-changes.png
```
Medical illustration of pregnancy skin changes on the side of the rounded abdomen of a pregnant woman with brown skin, a loose top lifted just enough to show the belly: a darker vertical line running down the middle of the abdomen and a few fresh dark brown-purple stretch marks at the side. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/psoriasis.png
```
Medical illustration of plaque psoriasis on the elbow of a person with brown skin: a thick, sharply outlined, raised plaque that is violet to dark brown with silvery-grey scale on top, the surrounding skin normal. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/razor-bumps.png
```
Medical illustration of razor bumps under the jaw and on the neck of a man with brown skin and a shaved beard area: many firm, skin-coloured to dark brown bumps two to five millimetres across, each centred on a hair, one curled hair looping back into the skin, and dark dots where bumps have healed. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/ringworm-and-fungal-skin-infections.png
```
Medical illustration of ringworm on the forearm of a person with brown skin: a round patch with a slightly raised, fine-scaly border that is dark brown and grey-violet, not red, and a calmer, clearer centre. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/rosacea.png
```
Medical illustration of rosacea on the cheeks and nose of a person with brown skin: a dusky, violet-brown, slightly darker area across the cheeks and nose compared with the forehead and neck, with a few small firm bumps and tiny pus spots on the cheeks and no blackheads. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/scabies.png
```
Medical illustration of scabies between the fingers of a hand with brown skin, fingers spread: a scatter of small, firm bumps skin-coloured or darker, faint scratch marks, and short, wavy, greyish thread-like burrows a few millimetres long in the finger webs. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/scalp-folliculitis.png
```
Medical illustration of acne keloidalis at the nape of a man with brown skin and a short haircut, seen from behind: a line of firm, dome-shaped, dark bumps along the hairline at the back of the neck, some joining into a smooth, dark, raised band of scar, with a small tuft of hairs coming from one opening. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/scarring-alopecia.png
```
Medical illustration of central centrifugal cicatricial alopecia seen from above on a woman with brown skin and natural black hair: a thinned area at the crown with a smooth, slightly shiny centre where the follicle openings have disappeared, sparse and broken hairs around its edge. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/seborrhoeic-dermatitis-and-dandruff.png
```
Medical illustration of seborrhoeic dermatitis on the face of a person with brown skin: pale patches with fine greasy scale in the folds beside the nose and between and through the eyebrows, the skin underneath slightly lighter than the surrounding skin. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/shingles.png
```
Medical illustration of shingles on one side of the chest and back of a person with brown skin: a band of slightly swollen, darker, dusky skin wrapping round from the spine towards the front, dotted with clusters of small blisters, stopping at the midline. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/skin-allergies.png
```
Medical illustration of a fixed drug eruption on the back of the hand of a person with brown skin: one sharply round, dusky, dark brown-violet patch about three centimetres across, the surrounding skin normal. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/skin-cancer-on-dark-skin.png
```
Medical illustration of a warning sign of skin cancer on dark skin: on the heel of the sole of a foot with brown skin, a dark brown-black patch with irregular, uneven edges and uneven colour, clearly different from the even surrounding sole skin. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/skin-damage-from-bleaching-and-steroid-creams.png
```
Medical illustration of skin damage from bleaching creams on the back of a hand of a person with brown skin: the back of the hand and fingers lighter than normal while the knuckles stay much darker by contrast, the skin thin and slightly shiny. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/skin-tags.png
```
Medical illustration of skin tags on the side of the neck of a person with brown skin: several soft, smooth, slightly wrinkled bits of skin hanging from thin stalks, two to five millimetres across, the same colour as the skin or a shade darker. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/skin-tuberculosis.png
```
Medical illustration of lupus vulgaris on the cheek of a person with brown skin: a dark brown to violet plaque with one edge raised and active and the opposite side healed into a thin, pale, smooth scar, drawn in a clean, non-graphic textbook style. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/spider-veins.png
```
Medical illustration of spider veins on the inner knee of a person with brown skin: a fine branching network of thin purple and blue-black lines just under the skin, the surrounding skin normal. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/stretch-marks.png
```
Medical illustration of stretch marks on the outer thigh and hip of a person with brown skin, the edge of a pair of shorts visible: several parallel lines, the newer ones dark brown-purple and slightly raised, the older ones paler than the skin, narrow and slightly sunken with a fine crinkled surface. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/telogen-effluvium.png
```
Medical illustration of telogen effluvium: a wide-tooth comb and a small heap of full-length shed black coily hairs, each with a tiny white bulb at the root, on a pale surface, beside the temple of a woman with brown skin where the hair looks thinner but there is no bald patch. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/traction-alopecia.png
```
Medical illustration of traction alopecia at the temple of a woman with brown skin and her hair pulled back: the hairline receded at the temple, sparse short hairs, and a thin row of fine fringe hairs left at the very front where the hairline used to be. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/venous-leg-ulcers.png
```
Medical illustration of the skin changes around a venous leg ulcer on the inner ankle of a person with brown skin, drawn in a clean, non-graphic textbook style: dark brown to black staining of the lower leg around the ankle, tight shiny skin, a few dry scaly patches, and one shallow, irregular, pink-based sore above the inner ankle. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/vitiligo.png
```
Medical illustration of vitiligo on the back of the hand and fingers of a person with brown skin: completely milk-white patches with sharp, clear borders and a smooth normal surface, around the knuckles and fingertips, in strong contrast with the brown skin. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/warts.png
```
Medical illustration of common warts on the back of the fingers of a hand with brown skin: two firm, rough, raised domes, skin-coloured to grey-brown, interrupting the normal skin lines, with tiny black pinpoint dots on their surface. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```

### illustrations/wrinkles-and-sun-damage.png
```
Medical illustration of sun damage on the cheek and temple of an older person with brown skin: uneven tone with darker patches over the cheekbone and temple, fine lines around the outer eye, slightly rough texture, and a few small dark raised spots. Square medical illustration, soft realistic painted style like a modern dermatology textbook, close crop of the affected skin only, gentle even light, plain pale glacier-blue background, accurate colour and texture for brown skin, no text, no labels, no arrows, not graphic.
```
