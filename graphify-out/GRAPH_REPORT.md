# Graph Report - Animasyon  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 883 nodes · 1963 edges · 56 communities (51 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1c11c3fe`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 11
- Community 12
- Community 13
- Community 14
- Community 15
- Community 16
- Community 17
- Community 18
- Community 19
- Community 20
- Community 21
- Community 22
- Community 23
- Community 24
- Community 25
- Community 26
- Community 27
- Community 28
- Community 29
- Community 30
- Community 31
- Community 32
- Community 33
- Community 34
- Community 35
- Community 36
- Community 37
- Community 38
- Community 39
- Community 40
- Community 41
- Community 42
- Community 43
- Community 44
- Community 45
- Community 46
- Community 47
- Community 48
- Community 49
- Community 50
- Community 51
- Community 52

## God Nodes (most connected - your core abstractions)
1. `useTheme()` - 109 edges
2. `framer-motion` - 88 edges
3. `react` - 69 edges
4. `useAnimation()` - 68 edges
5. `lucide-react` - 55 edges
6. `SectionHeader()` - 23 edges
7. `CodeBlock()` - 22 edges
8. `CategoryHeader()` - 22 edges
9. `ShowcaseCard()` - 22 edges
10. `DemoCard()` - 21 edges

## Surprising Connections (you probably didn't know these)
- `DepthButton()` --calls--> `useAnimation()`  [EXTRACTED]
  src/animations/buttons/ButtonEffects.tsx → src/hooks/useAnimation.ts
- `ElasticButton()` --calls--> `useAnimation()`  [EXTRACTED]
  src/animations/buttons/ButtonEffects.tsx → src/hooks/useAnimation.ts
- `GlowBorderButton()` --calls--> `useAnimation()`  [EXTRACTED]
  src/animations/buttons/ButtonEffects.tsx → src/hooks/useAnimation.ts
- `MagneticButton()` --calls--> `useAnimation()`  [EXTRACTED]
  src/animations/buttons/ButtonEffects.tsx → src/hooks/useAnimation.ts
- `ShimmerButton()` --calls--> `useAnimation()`  [EXTRACTED]
  src/animations/buttons/ButtonEffects.tsx → src/hooks/useAnimation.ts

## Import Cycles
- None detected.

## Communities (56 total, 5 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.06
Nodes (44): dependencies, framer-motion@^11.3.19, lucide-react@^0.417.0, react@^18.3.1, react-dom@^18.3.1, devDependencies, autoprefixer@^10.4.19, eslint@^9.9.0 (+36 more)

### Community 1 - "Community 1"
Cohesion: 0.08
Nodes (22): App(), DashboardContent(), ErrorBoundary, FAQ, Features, LoadingFallback(), ModuleDef, ModuleRenderer() (+14 more)

### Community 2 - "Community 2"
Cohesion: 0.08
Nodes (32): accordionExpand, auroraShift, barGrow, bottomSheet, checkmarkDraw, confettiBurst, curtainWipe, digitalRain (+24 more)

### Community 3 - "Community 3"
Cohesion: 0.12
Nodes (26): activityColors, activityIcons, AnimatedNumber(), LineChart(), MiniBarChart(), OverviewModule(), StatCard(), TaskRow() (+18 more)

### Community 4 - "Community 4"
Cohesion: 0.11
Nodes (19): lucide-react, react, Gallery, Testimonials, Gallery(), Testimonials(), SettingsPanel(), Modal() (+11 more)

### Community 5 - "Community 5"
Cohesion: 0.09
Nodes (19): Contact, Wizard, Contact(), handleSubmit(), validate(), Errors, FormState, Newsletter() (+11 more)

### Community 6 - "Community 6"
Cohesion: 0.07
Nodes (26): concurrency, cancel-in-progress, group, GEMINI_API_KEY, if, runs-on, steps, timeout-minutes (+18 more)

### Community 7 - "Community 7"
Cohesion: 0.10
Nodes (7): framer-motion, useMagneticEffect(), useTilt(), MagneticButton(), Props, Props, TiltCard()

### Community 8 - "Community 8"
Cohesion: 0.14
Nodes (22): matrixLoad, progressFill, pulsePlaceholder, skeletonShimmer, spinnerBars, spinnerDots, spinnerOrbital, spinnerRotate (+14 more)

### Community 9 - "Community 9"
Cohesion: 0.18
Nodes (21): useTheme(), brutalistHover, elasticBounce, floodFill, glowPulse, iconMorph, liftHover, tiltHover (+13 more)

### Community 10 - "Community 10"
Cohesion: 0.13
Nodes (17): TopBar(), CartDrawer(), Navbar(), NavbarProps, Products(), Pagination(), PaginationProps, Tooltip() (+9 more)

### Community 11 - "Community 11"
Cohesion: 0.17
Nodes (22): AnimationThemeProvider(), ToastContainer(), AnimationShowcase(), CATEGORIES, DataVizShowcase, EntranceShowcase, FeedbackShowcase, GestureShowcase (+14 more)

### Community 12 - "Community 12"
Cohesion: 0.16
Nodes (17): ActionButton(), AnimationControlPanel(), Row(), SPEEDS, THEMES, Toggle(), AnimationContext, AnimationContextValue (+9 more)

### Community 13 - "Community 13"
Cohesion: 0.11
Nodes (16): BaseButtonProps, DepthButton(), ElasticButton(), GlowBorderButton(), GlowButtonProps, GradientButtonProps, LoadingButtonProps, MagneticButton() (+8 more)

### Community 14 - "Community 14"
Cohesion: 0.10
Nodes (19): BounceIconProps, BounceInIcon(), BurstProps, CheckmarkDraw(), CheckmarkProps, ErrorShake(), ErrorShakeProps, SingleToast() (+11 more)

### Community 15 - "Community 15"
Cohesion: 0.14
Nodes (18): BaseRevealProps, BlurReveal(), ClipPathReveal(), ClipRevealProps, ClipShape, FadeInReveal(), ParallaxLayerProps, ProgressBarProps (+10 more)

### Community 16 - "Community 16"
Cohesion: 0.13
Nodes (17): BaseProps, CountingNumber(), CountingProps, GlitchProps, GradientProps, HighlightProps, HighlightText(), NeonProps (+9 more)

### Community 17 - "Community 17"
Cohesion: 0.15
Nodes (19): BlockGridProps, BlockGridTransition(), BlurTransition(), CircularRevealProps, CircularRevealTransition(), CurtainProps, CurtainTransition(), FadeTransition() (+11 more)

### Community 18 - "Community 18"
Cohesion: 0.13
Nodes (17): BaseProps, BlurProps, BlurSharpImage(), ColorOverlayImage(), CurtainProps, CurtainRevealImage(), DistortionImage(), FadeScaleImage() (+9 more)

### Community 19 - "Community 19"
Cohesion: 0.18
Nodes (18): blurIn, brutalistIn, clipRevealCircle, clipRevealLeft, clipRevealTop, fadeInDown, fadeInLeft, fadeInRight (+10 more)

### Community 20 - "Community 20"
Cohesion: 0.13
Nodes (15): Accordion(), AccordionProps, BaseProps, BorderGradientCard(), BorderGradientProps, FlipCard(), FlipCardProps, GlassCardProps (+7 more)

### Community 21 - "Community 21"
Cohesion: 0.14
Nodes (15): AuthPanel(), AuthPanelProps, FlipAuthPanel(), FlipAuthProps, FloatLabelInput(), FloatLabelProps, getStrength(), PasswordInput() (+7 more)

### Community 22 - "Community 22"
Cohesion: 0.13
Nodes (12): EasingName, easings, counterVariant, scrollBlurIn, scrollClipReveal, scrollFadeIn, scrollScaleIn, stickyReveal (+4 more)

### Community 23 - "Community 23"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, isolatedModules, jsx, lib, module, moduleDetection, moduleResolution (+9 more)

### Community 24 - "Community 24"
Cohesion: 0.12
Nodes (15): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleDetection, moduleResolution, noEmit (+7 more)

### Community 25 - "Community 25"
Cohesion: 0.18
Nodes (10): BaseProps, CircularProgressProps, LinearProgress(), OverlayLoader(), OverlayLoaderProps, ProgressProps, SkeletonProps, Spinner() (+2 more)

### Community 26 - "Community 26"
Cohesion: 0.18
Nodes (11): ThemeContext, ThemeContextValue, ThemeConfig, themeList, ThemeName, themes, cinematicIn, DarkEditorialThemeDemo() (+3 more)

### Community 27 - "Community 27"
Cohesion: 0.25
Nodes (12): SpringName, springs, fadeIn, CrossfadeDemo(), CurtainWipeDemo(), meta, ScaleFadeDemo(), SharedElementDemo() (+4 more)

### Community 28 - "Community 28"
Cohesion: 0.24
Nodes (11): errorShake, warningPulse, CheckmarkDemo(), ConfettiDemo(), ErrorShakeDemo(), FeedbackShowcase(), meta, ModalDemo() (+3 more)

### Community 29 - "Community 29"
Cohesion: 0.24
Nodes (11): TriggerBtn(), GlitchText(), GradientTextDemo(), LetterStagger(), ScrambleDemo(), TextAnimations(), textMeta, TYPEWRITER_STRINGS (+3 more)

### Community 30 - "Community 30"
Cohesion: 0.23
Nodes (10): BounceButton(), ButtonAnimations(), buttonMeta, GlowButton(), GradientShiftButton(), LoadingButton(), LoadState, MagneticButton() (+2 more)

### Community 31 - "Community 31"
Cohesion: 0.20
Nodes (10): staggerContainer(), DemoWrapper(), EntranceShowcase(), GlitchDemo(), LetterRevealDemo(), TypewriterDemo(), WordRevealDemo(), BentoThemeDemo() (+2 more)

### Community 32 - "Community 32"
Cohesion: 0.29
Nodes (10): AccordionDemo(), BottomSheetDemo(), BreadcrumbDemo(), DropdownDemo(), meta, NavigationShowcase(), SidebarDemo(), TabIndicatorDemo() (+2 more)

### Community 33 - "Community 33"
Cohesion: 0.30
Nodes (11): CounterDemo(), meta, ParallaxDemo(), ScrollBlurDemo(), ScrollClipDemo(), ScrollEntranceDemo(), ScrollProgressDemo(), ScrollScaleDemo() (+3 more)

### Community 34 - "Community 34"
Cohesion: 0.31
Nodes (9): BarChartDemo(), CounterDemo(), DataVizShowcase(), DonutChartDemo(), HeatmapDemo(), LineChartDemo(), meta, CategoryHeader() (+1 more)

### Community 35 - "Community 35"
Cohesion: 0.31
Nodes (9): DraggableCardDemo(), DragReorderDemo(), GestureShowcase(), meta, PinchZoomDemo(), PullToRefreshDemo(), SwipeDismissDemo(), Props (+1 more)

### Community 36 - "Community 36"
Cohesion: 0.29
Nodes (9): CardAnimations(), cardMeta, FadeScaleCards(), FlipCard(), ParallaxCard(), SLIDE_ITEMS, SlideInCards(), slideInit() (+1 more)

### Community 37 - "Community 37"
Cohesion: 0.25
Nodes (6): BookmarkDemo(), ConfirmDemo(), DeleteDemo(), SaveDemo(), UIActionsAnimations(), uiActionsMeta

### Community 38 - "Community 38"
Cohesion: 0.29
Nodes (6): AddToCartDemo(), CartItemDemo(), ECommerceAnimations(), ecommerceMeta, FavoriteDemo(), QuantityDemo()

### Community 39 - "Community 39"
Cohesion: 0.31
Nodes (8): Counter(), CountersSection(), ProgressBars(), SkeletonLoader(), TABS, TabTransition(), TransitionEffects(), transitionMeta

### Community 40 - "Community 40"
Cohesion: 0.36
Nodes (7): SectionMeta, AdminPanelDemo(), DashboardAnimations(), dashboardMeta, OrderScreenDemo(), SalesScreenDemo(), UserPanelDemo()

### Community 41 - "Community 41"
Cohesion: 0.33
Nodes (6): SectionHeader(), AuthAnimations(), authMeta, EmailVerifyDemo(), ErrorLoginDemo(), RegisterDemo()

### Community 42 - "Community 42"
Cohesion: 0.39
Nodes (8): AnimatedGradient(), AuroraDemo(), BackgroundEffects(), bgMeta, FloatingParticles(), GridSweep(), MorphingBlob(), PulseRipple()

### Community 43 - "Community 43"
Cohesion: 0.31
Nodes (8): FADE_ITEMS, FadeInGrid(), LIST_ITEMS, ScrollAnimations(), scrollMeta, SLIDE_CARDS, SlideUpCards(), StaggeredList()

### Community 44 - "Community 44"
Cohesion: 0.39
Nodes (7): AnalyticsModule(), BarChart(), DonutChart(), Heatmap(), LineChartFull(), donutData, trafficData

### Community 45 - "Community 45"
Cohesion: 0.48
Nodes (6): DemoCard(), BrandAnimations(), brandMeta, FaviconDemo(), LogoDemo(), LogoTextDemo()

### Community 46 - "Community 46"
Cohesion: 0.33
Nodes (5): toastSlideIn, colors, icons, ToastItem, ToastType

### Community 47 - "Community 47"
Cohesion: 0.40
Nodes (4): organicIn, morphBlob, OrganicWarmThemeDemo(), OrganicWarmThemeDemo

### Community 48 - "Community 48"
Cohesion: 0.50
Nodes (3): boldIn, BoldThemeDemo(), BoldThemeDemo

### Community 49 - "Community 49"
Cohesion: 0.67
Nodes (3): AnimatedCounter(), Stats(), stats

### Community 51 - "Community 51"
Cohesion: 0.50
Nodes (3): EasingName, easings, framingEasings

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `framer-motion` connect `Community 7` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 22`, `Community 25`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 31`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 45`, `Community 46`, `Community 47`, `Community 48`, `Community 49`?**
  _High betweenness centrality (0.329) - this node is a cross-community bridge._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.06105457909343201 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 4` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 5`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 15`, `Community 16`, `Community 17`, `Community 18`, `Community 19`, `Community 20`, `Community 21`, `Community 26`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 45`, `Community 46`, `Community 49`, `Community 50`?**
  _High betweenness centrality (0.226) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.08408408408408409 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Community 4` to `Community 0`, `Community 1`, `Community 2`, `Community 3`, `Community 5`, `Community 7`, `Community 8`, `Community 9`, `Community 10`, `Community 11`, `Community 12`, `Community 13`, `Community 14`, `Community 19`, `Community 21`, `Community 27`, `Community 28`, `Community 29`, `Community 30`, `Community 32`, `Community 33`, `Community 34`, `Community 35`, `Community 36`, `Community 37`, `Community 38`, `Community 39`, `Community 40`, `Community 41`, `Community 42`, `Community 43`, `Community 44`, `Community 45`, `Community 46`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.08067226890756303 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.12413793103448276 - nodes in this community are weakly interconnected._