# Additional baseline visual finding — not a passed layout test

During Stage3 screenshot inspection, Genesis7 discovery1's bottom wheel letter was partially clipped in automated WebKit at320×568. The actual LIVEcd8 baseline and selective Stage3 candidate37c (identical runtime in5b31c93) produced **byte-identical PNGs**:

`SHA256 1ff8cb7fea5849203455a039f82c18a7877948bd7800fbcc5e578124065efec4`

Both evidence files are preserved here. Pixel comparison also found no difference. Profiles were fresh/disposable; native Story was opened after the Genesis14 loader and LIVE wallet were ready. Images/fonts were allowed to finish loading; screenshots disable animations only for capture. No physical Safari or actual player profile was used.

This is a newly documented **pre-existing** small-viewport risk, not a new Stage3 regression and not a resolved/approved deferral. It needs explicit final-QA/Stage5 triage. No unrelated sizing/CSS repair was introduced. The201-discovery script's current clipping assertion enumerates `button` elements and does not by itself certify all wheel-letter geometry (`data-buhq` letters can be non-button elements). Do not claim every mobile layout is clean based on that assertion.

Steady Chromium320 and purchased-letter/Scripture dialogs were also visually inspected. Transient fade/capture frames were distinguished from settled UI. Native help, wrong-answer recovery and touch solves are independently exercised by actual browser input tests; such functionality does not erase this visual finding.
