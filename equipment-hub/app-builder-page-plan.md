# Genpage Plan

## User Requirements
Manage equipment inventory, assignments and maintenance

## Working Directory
/workspaces/PowerPlatformCodingAgentTest/equipment-hub

## Plugin Root
/home/codespace/.copilot/installed-plugins/power-platform-skills/model-apps

## Environment
- URL: https://cegekapowerstudios.crm.dynamics.com/
- App: equipmenthub
- Languages: en
- Solution: eh_equipmenthub
- Publisher Prefix: eh
- Mode: app-builder

## Pages
| Page | Key | File | Purpose | Entities |
|------|-----|------|---------|----------|
| Inventory Overview | inventory-overview | inventory-overview.tsx | Generative page | eh_equipment |

## Entity Creation Required
No entity creation required — all entities already exist.

## Existing Entities
eh_equipment

## Connector Bindings
No connector bindings.

## Design Preferences
- Styling: Fluent UI V9 defaults; clean, content-first layout
- Features: Search, sorting and filtering where the page lists records
- Accessibility: WCAG AA (ARIA labels, keyboard navigation, semantic HTML)

## Relevant Samples
| Page | Sample | Reason |
|------|--------|--------|
| Inventory Overview | 9-list-with-caching.tsx | Dataverse-bound page: queryTable + DataTable rows with the on-mount de-dupe cache |

## Per-Page Specifications

### Inventory Overview
- **Key:** inventory-overview
- **File:** inventory-overview.tsx
- **Purpose:** Generative page
- **Entities:** eh_equipment
- **Needs caching:** true
- **Key Features:** Present the page data and its primary actions
- **Components:** Fluent UI V9 (unsized Regular/Filled icons only)
- **Layout:** Responsive flexbox/grid with relative units (never 100vh/100vw)
- **Data Binding:** dataApi.queryTable / retrieveRow over the entities above
- **Interactions:** In-page interactions only (no cross-page navigation)
