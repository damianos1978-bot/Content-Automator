# UI Components — DCORE Operating System

Source: `artifacts/dcore-publisher/src/components/ui/`

## Stack

- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **Radix UI** primitives (unstyled, accessible)
- **class-variance-authority (cva)** for variant management
- **tailwind-merge** for class conflict resolution
- **tw-animate-css** for entrance animations
- **@tailwindcss/typography** for prose content

## Available Components (40+)

All built with shadcn/ui patterns, customised for dark navy + orange brand:

| Component | File | Notes |
|-----------|------|-------|
| Accordion | `accordion.tsx` | Collapsible sections |
| Alert / Alert Dialog | `alert.tsx`, `alert-dialog.tsx` | Notifications + confirm dialogs |
| Avatar | `avatar.tsx` | User/brand avatars |
| Badge | `badge.tsx` | Status chips, labels |
| Button | `button.tsx` | Primary, secondary, outline, ghost, link variants |
| Button Group | `button-group.tsx` | Grouped button sets |
| Calendar | `calendar.tsx` | Date picker |
| Card | `card.tsx` | Content containers |
| Carousel | `carousel.tsx` | Media carousel |
| Chart | `chart.tsx` | Recharts wrapper |
| Checkbox | `checkbox.tsx` | |
| Collapsible | `collapsible.tsx` | |
| Command | `command.tsx` | Command palette / search |
| Context Menu | `context-menu.tsx` | Right-click menus |
| Dialog | `dialog.tsx` | Modal dialogs |
| Drawer | `drawer.tsx` | Mobile bottom sheet |
| Dropdown Menu | `dropdown-menu.tsx` | |
| Dropzone | `dropzone.tsx` | Drag-and-drop file upload |
| Empty | `empty.tsx` | Empty state placeholder |
| Form | `form.tsx` | react-hook-form integration |
| Hover Card | `hover-card.tsx` | |
| Input | `input.tsx` | Text inputs |
| Input Group | `input-group.tsx` | Input with prefix/suffix |
| Input OTP | `input-otp.tsx` | One-time password input |
| Item | `item.tsx` | List item primitive |
| Kbd | `kbd.tsx` | Keyboard shortcut display |
| Label | `label.tsx` | Form labels |
| Menubar | `menubar.tsx` | |
| Navigation Menu | `navigation-menu.tsx` | |
| Pagination | `pagination.tsx` | |
| Popover | `popover.tsx` | |
| Progress | `progress.tsx` | Progress bars |
| Radio Group | `radio-group.tsx` | |
| Resizable | `resizable.tsx` | Resizable panels |
| Scroll Area | `scroll-area.tsx` | Custom scrollbar |
| Select | `select.tsx` | Dropdown select |
| Separator | `separator.tsx` | Dividers |
| Sheet | `sheet.tsx` | Side panel / drawer |
| Sidebar | `sidebar.tsx` | Full sidebar layout component |
| Skeleton | `skeleton.tsx` | Loading placeholders |
| Slider | `slider.tsx` | Range slider |
| Sonner | `sonner.tsx` | Toast notifications (sonner) |
| Spinner | `spinner.tsx` | Loading spinner |
| Switch | `switch.tsx` | Toggle switch |
| Table | `table.tsx` | Data tables |
| Tabs | `tabs.tsx` | |
| Textarea | `textarea.tsx` | Multi-line text input |
| Toast / Toaster | `toast.tsx`, `toaster.tsx` | Toast system |
| Toggle / Toggle Group | `toggle.tsx`, `toggle-group.tsx` | |
| Tooltip | `tooltip.tsx` | |

## Key Utilities

- `utils.ts` — `cn()` helper (clsx + tailwind-merge) — **copy this first**
- `theme.css` — complete CSS variable theme (colors, fonts, radius, shadows)

## Usage

```tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
```

## Notes for OS Integration

1. Copy `utils.ts` and `theme.css` first — all components depend on them
2. Install peer deps: `@radix-ui/*`, `class-variance-authority`, `tailwind-merge`, `clsx`
3. The `hover-elevate` and `active-elevate` utility classes are defined in `theme.css` — needed for button effects
4. Dark mode is forced (no light mode) — `color-scheme: dark` on body
