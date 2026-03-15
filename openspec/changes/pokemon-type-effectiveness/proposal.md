## Why

Pokemon trainers need to quickly understand type effectiveness when viewing Pokemon details to make strategic decisions. Currently, users must memorize or look up complex type matchup charts externally, creating friction in gameplay analysis and team building.

## What Changes

- Add type effectiveness display component between Info and Radar Chart sections in Pokemon detail page
- Display defensive matchups showing how the Pokemon takes damage from all 18 attacking types
- Categorize matchups into weaknesses (2x/4x), resistances (0.25x/0.5x), and immunities (0x)
- Support compound calculations for dual-type Pokemon
- Implement responsive design for mobile and desktop viewing
- Add hover tooltips with detailed effectiveness information

## Capabilities

### New Capabilities
- `pokemon-type-effectiveness`: Type effectiveness calculation and display system that shows defensive matchups for Pokemon, including compound dual-type calculations and visual categorization of weaknesses, resistances, and immunities

### Modified Capabilities
<!-- No existing capabilities are being modified -->

## Impact

- Pokemon detail page layout (app/pages/pokemon/[id].vue)
- New component files under app/components/pokemon/
- New utility functions for type effectiveness calculations
- Type definitions extending existing Pokemon interfaces
- Responsive CSS styles for mobile and desktop layouts