## ADDED Requirements

### Requirement: Type effectiveness calculation
The system SHALL calculate defensive type effectiveness for Pokemon based on their primary and secondary types against all 18 attacking types using official Pokemon game mechanics.

#### Scenario: Single-type Pokemon calculation
- **WHEN** a Pokemon has only a primary type (e.g., Fire)
- **THEN** system calculates effectiveness for all 18 attacking types using single-type lookup

#### Scenario: Dual-type Pokemon calculation
- **WHEN** a Pokemon has both primary and secondary types (e.g., Fire/Flying)
- **THEN** system multiplies effectiveness values from both types (type1_multiplier × type2_multiplier)

#### Scenario: Effectiveness categorization
- **WHEN** effectiveness multiplier is calculated
- **THEN** system categorizes as: immune (0x), resistant (0.25x, 0.5x), neutral (1x), or weak (2x, 4x)

### Requirement: Type effectiveness display component
The system SHALL display type effectiveness information in a dedicated component on the Pokemon detail page between the Info and Radar Chart sections.

#### Scenario: Component placement
- **WHEN** user views Pokemon detail page
- **THEN** type effectiveness component appears between Info section and Radar Chart

#### Scenario: Responsive layout
- **WHEN** viewed on desktop (≥768px)
- **THEN** displays three-column grid (weaknesses, resistances, immunities)

#### Scenario: Tablet layout
- **WHEN** viewed on tablet (640px-767px)
- **THEN** displays two-column grid with third category spanning full width

#### Scenario: Mobile layout
- **WHEN** viewed on mobile (<640px)
- **THEN** displays single-column stack layout

### Requirement: Type badge display
The system SHALL display each attacking type as a badge showing type icon, name, and damage multiplier.

#### Scenario: Weakness badge display
- **WHEN** attacking type deals increased damage (2x or 4x)
- **THEN** badge displays in red color scheme with multiplier text

#### Scenario: Resistance badge display
- **WHEN** attacking type deals reduced damage (0.25x or 0.5x)
- **THEN** badge displays in green color scheme with multiplier text

#### Scenario: Immunity badge display
- **WHEN** attacking type deals no damage (0x)
- **THEN** badge displays in gray color scheme with "0×" text

### Requirement: Interactive features
The system SHALL provide hover tooltips with detailed type effectiveness information.

#### Scenario: Badge hover tooltip
- **WHEN** user hovers over a type badge
- **THEN** tooltip displays detailed effectiveness explanation (e.g., "Fire moves deal 2× damage")

#### Scenario: Category sorting
- **WHEN** displaying type badges within each category
- **THEN** badges are sorted by multiplier value in descending order

### Requirement: Empty category handling
The system SHALL handle cases where effectiveness categories may be empty.

#### Scenario: No immunities
- **WHEN** Pokemon has no type immunities
- **THEN** immunity card is hidden or shows empty state message

#### Scenario: No weaknesses
- **WHEN** Pokemon has no type weaknesses
- **THEN** weakness card is hidden or shows empty state message

### Requirement: Data validation
The system SHALL validate Pokemon type data before calculating effectiveness.

#### Scenario: Invalid primary type
- **WHEN** Pokemon has invalid or missing primary type
- **THEN** component displays error state or fallback content

#### Scenario: Invalid secondary type
- **WHEN** Pokemon has invalid secondary type
- **THEN** system ignores secondary type and calculates as single-type Pokemon