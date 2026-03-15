## Context

The current Pokemon detail page displays basic information and stats but lacks type effectiveness information critical for strategic gameplay. Users currently need external resources to understand how a Pokemon will perform defensively against different attacking types. The page structure has Info and Radar Chart sections with space available between them for the new component.

Current tech stack: Vue 3, TypeScript, Nuxt 4, Tailwind CSS. Pokemon data includes primary_type and optional secondary_type properties.

## Goals / Non-Goals

**Goals:**
- Display defensive type effectiveness for all 18 Pokemon types
- Support compound calculations for dual-type Pokemon
- Provide intuitive visual categorization (weaknesses/resistances/immunities)
- Maintain responsive design across all screen sizes
- Integrate seamlessly with existing page layout and styling
- Enable quick strategic assessment without external tools

**Non-Goals:**
- Offensive type effectiveness calculations (attacking scenarios)
- Move-specific effectiveness (focus on Pokemon's defensive typing only)
- Terastallization effects (future enhancement)
- Team-wide type coverage analysis
- Historical type effectiveness changes or alternative rulesets

## Decisions

**Component Architecture**: Hierarchical component structure with `TypeEffectiveness.vue` as main component, `TypeEffectivenessCard.vue` for category containers, and `TypeMultiplierBadge.vue` for individual type badges.
- *Rationale*: Promotes reusability, testability, and clear separation of concerns. Each component has a single responsibility.
- *Alternative considered*: Single monolithic component was rejected due to complexity and poor maintainability.

**Data Structure**: Pre-computed type effectiveness chart with static lookup table containing all 18x18 matchups.
- *Rationale*: Better performance than runtime calculation, easier to maintain and test, supports future game mechanic changes.
- *Alternative considered*: Runtime calculation was rejected due to complexity and performance concerns.

**Layout Strategy**: Responsive grid system (3 columns → 2 columns → 1 column) with clear visual separation by effectiveness category.
- *Rationale*: Follows existing design patterns, works well on all screen sizes, provides clear information hierarchy.
- *Alternative considered*: Single horizontal list was rejected due to poor mobile experience and reduced scanability.

**Integration Point**: Insert between Info and Radar Chart sections in existing flex layout.
- *Rationale*: Logical information flow - basic info, then type effectiveness, then detailed stats. Minimal layout disruption.
- *Alternative considered*: Separate tab was rejected to maintain information density and avoid navigation overhead.

**Calculation Logic**: Multiplicative approach for dual-type effectiveness (type1_multiplier × type2_multiplier).
- *Rationale*: Matches official Pokemon game mechanics, handles all edge cases correctly.
- *Alternative considered*: Additive approach was rejected as it doesn't match game rules.

## Risks / Trade-offs

**Performance Impact**: Additional component rendering and calculations on Pokemon page load → Mitigation: Pre-computed lookup table, computed properties for reactivity, conditional rendering for empty categories.

**Mobile Layout Complexity**: Three-category layout challenging on small screens → Mitigation: Progressive responsive design with category priority (weaknesses shown first), vertical stacking on mobile.

**Type Data Dependency**: Component assumes Pokemon has valid type properties → Mitigation: Proper TypeScript interfaces, fallback handling for missing/invalid types.

**Maintenance Overhead**: Type effectiveness chart requires updates if game mechanics change → Mitigation: Centralized data structure with clear documentation, comprehensive test coverage.

**Visual Clutter**: Adding more information to already dense Pokemon page → Mitigation: Clean card-based design, collapsible categories if needed, consistent with existing design system.