# equipmenthub — design

Manage equipment inventory, assignments and maintenance

Generated from `app-spec.json` by `scripts/write-app-spec-doc.js`. **Regenerate rather than
hand-edit** — `app-spec.json` is the source of truth, so a manual edit here is lost on the next
run and silently disagrees with what actually builds.

## Environment

| Setting | Value |
|---|---|
| Environment | https://cegekapowerstudios.crm.dynamics.com/ |
| Solution | eh_equipmenthub |
| Publisher prefix | eh |

## Jobs to be done

| Persona | Job to be done | Surfaces that satisfy it |
|---|---|---|
| Equipment Manager | Add equipment — Add new equipment items with serial number, purchase date, and status | eh_equipment |
| Equipment Manager | Update status — Update equipment status (Available, In Use, Under Repair) | eh_equipment |
| Equipment Manager | Assign equipment — Assign equipment to staff members | eh_equipment |

## Data model

### Equipment `eh_equipment`

| Column | Type | Notes |
|---|---|---|
| Name | Text | primary name |
| Name | Text | required |
| Serial Number | Text | required |
| Model | Text | — |
| Purchase Date | DateTime | — |
| Status | Choice | choices: Available, In Use, Under Repair, Retired |
| Location | Text | — |
| Notes | Memo | — |

## Surfaces

### Generative pages

| Page | Key | Purpose | Reads | Navigates to | State |
|---|---|---|---|---|---|
| Inventory Overview | `inventory-overview` | — | eh_equipment | — | intent (code not yet generated) |

### Forms

_No forms._

### Views

_No views._

## Navigation

- **(area)** — icon: A clipboard with a wrench representing equipment management
  - Main
    - Equipment → table `eh_equipment` — icon: the table's own
    - Overview → page `inventory-overview`

## Security

### Role: Equipment Manager

The app is granted to this role, so it opens for this persona.

| Table | Access | Scope |
|---|---|---|
| eh_equipment | create, read, write, delete, append, appendTo | user |
