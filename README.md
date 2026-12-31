# Northstar — Semantic HTML5 & Accessible Component Architecture

A responsive, multi-page enterprise dashboard built with semantic HTML5, accessible form controls, and lightweight vanilla JavaScript.

## Pages
- `index.html` — overview, metrics, recent activity table, progress, upcoming events, and quick-add dialog.
- `reports.html` — report filters and project performance table.
- `team.html` — team directory and invitation dialog.
- `settings.html` — workspace settings and notification preferences.

## Accessibility features
- Semantic `header`, `nav`, `main`, `section`, `article`, `aside`, and `footer` landmarks.
- Skip link and meaningful heading hierarchy.
- Explicit form labels, fieldsets/legends, required fields, native validation, and accessible button names.
- Data tables with captions and scoped column/row headers.
- Native `<dialog>` modal windows with labelled titles.
- Keyboard-visible focus styles, live status announcements, responsive navigation state via `aria-expanded`, and reduced-motion support.

## Run locally
Open `index.html` in a browser, or serve this folder with a local static server.

## Validation
Before publishing, validate each HTML page at https://validator.w3.org/nu/ and fix any reported issues. This project is structured to use standard HTML5 markup; external validation is still required for a verified zero-error result.
