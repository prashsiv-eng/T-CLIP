# T-CLIP — The Checklist Project

<div align="center">

**Traceable Compliance & Integration for Pre-release**  
*A local-first, schema-driven checklist engine for security reviews, compliance audits, change management, and release sign-offs.*

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19.2-61dafb.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.3-646cff.svg)](https://vitejs.dev/)
[![CI](https://github.com/prashsiv-eng/T-CLIP/actions/workflows/ci.yml/badge.svg)](https://github.com/prashsiv-eng/T-CLIP/actions/workflows/ci.yml)
[![Local--First](https://img.shields.io/badge/Architecture-100%25%20Local--First-emerald.svg)](#architectural-pillars)
[![Zero Telemetry](https://img.shields.io/badge/Telemetry-Zero%20Network%20Calls-purple.svg)](#architectural-pillars)
[![User Guide](https://img.shields.io/badge/Guide-HELP.md-blue.svg)](HELP.md)

[**User & Operating Guide**](HELP.md) • [Features](#features) • [Capability Model](#capability--role-model) • [File Specs](#file-format-reference)

</div>

---

## Overview

**T-CLIP** (The Checklist Project) is an open-source, client-side compliance governance tool. It enables software teams, security leads, compliance officers, and release managers to evaluate, manage, and attest release readiness against rigorous security and compliance frameworks.

Traditional compliance reviews are plagued by brittle spreadsheets, unverified wiki pages, or bloated SaaS platforms that introduce security risks. **T-CLIP** solves this with a portable, schema-driven, single-file architecture (`checklist.json`) paired with cryptographic SHA-256 attestations, fine-grained role governance, and a rich, responsive interface—**running entirely in your web browser with zero backend requirements**.

---

## Architectural Pillars

- **100% Local-First & Zero Telemetry**  
  All parsing, evaluations, validations, and hashes occur client-side via the Web Crypto API. Your compliance data, vulnerability details, and review evidence never leave your browser session. Fonts are bundled (no third-party requests), and production builds ship a strict Content-Security-Policy (`connect-src 'none'`) that makes the browser itself block any outbound network call. Works offline, via static web servers, or from local `file://` distribution.
- **Schema-Driven Declarative Specs**  
  Every checklist is represented by a single, portable, human-readable `checklist.json` document. Controls, dynamic evidence schemas, required fields, and access rules are declared cleanly in JSON.
- **Role-Based Capability Model**  
  Guides the review workflow (who is expected to contribute, decide, and sign off) across 5 progressive capability tiers (`observer`, `contributor`, `reviewer`, `approver`, `editor`). Roles are dynamically resolved at runtime from free-form role strings using customizable pattern matching.
- **Integrity Fingerprint (SHA-256)**  
  T-CLIP computes a SHA-256 hash of the loaded source file so that anyone can confirm the checklist being worked on is the one it claims to be. When all mandatory items are resolved, it generates a `checklist-attestation.json` report that records the source hash alongside actor names, responses, timestamps, and approver sign-offs. The report is a *record*, not a digital signature: see [Trust Model](#trust-model).
- **Live Auto-Save & Direct Disk Synchronization**  
  T-CLIP features a prominent, real-time **Auto-save toggle** on the page. In addition to in-flight browser session persistence across reloads, T-CLIP leverages the modern File System Access API to write responses directly back to your local file on disk without requiring explicit manual exports!

---

## Included Standards & Templates

T-CLIP ships with production-ready templates for premier industry security and AI standards:

| Template | Standard | Controls | Description |
|:---|:---|:---:|:---|
| **OWASP ASVS** | OWASP ASVS v4.0.3 | 286 items | Complete Application Security Verification Standard across all 14 chapters, L1–L3 levels, and CWE mappings. |
| **NIST AI RMF** | NIST AI RMF 1.0 | 72 subcategories | NIST Artificial Intelligence Risk Management Framework (NIST AI 100-1) covering GOVERN, MAP, MEASURE, and MANAGE. |
| **EU Cyber Resilience Act** | Regulation (EU) 2024/2847 | 50 requirements | Mandatory EU regulation covering all requirements across Annex I Part I (Product Properties), Annex I Part II (Vulnerability Handling), Annex II (User Instructions), Annex VII (Technical Dossier), and Chapter II (Manufacturer Obligations & Incident Reporting). |
| **OWASP Agentic AI** | OWASP Agentic AI Top 10 | 10 categories | Autonomous AI system risks including goal hijacking, tool misuse, privilege abuse, execution sandboxing, and multi-agent coordination. |
| **OWASP LLMSVS** | OWASP LLMSVS | Tiered | Technical Large Language Model Security Verification Standard covering prompt guardrails, RAG/vector stores, output sandboxing, and memory. |
| **OWASP LLM Top 10** | OWASP LLM Top 10 (2025) | Top 10 | Official GenAI vulnerability checklist covering prompt injection, sensitive data leakage, supply chain risks, and excessive agency. |
| **Custom / Import** | Custom Schema | Variable | Create custom checklists from scratch, import JSON schemas, or convert spreadsheets (CSV, TSV, XLSX) into templates or active checklists with visual in-line column mapping. |

---

## Features

### 1. Dual Checklist Views
- **Category Accordion View**: Grouped by operational categories with collapsible headers, category progress meters, and quick-filter tags.
- **Data Grid / Table View**: Dense, searchable, sortable multi-column grid powered by `@mui/x-data-grid` for rapid scanning and bulk review.
- **Instant Search & Quick Filters**: Filter by status (`Pass`, `Fail`, `N/A`, `Pending`), assigned items ("Assigned to me"), category multi-select, and mandatory-only items.

### 2. Dynamic Evidence & Response Schema
- Evaluates standard item statuses: `pass`, `fail`, `na`, `pending`.
- Supports dynamic custom fields declared in the template schema:
  - `text` / `textarea` (with configurable character limits)
  - `select` (enumerated dropdown options)
  - `url` (validated links to PRs, Jira tickets, CI artifacts)
  - `boolean` (toggle confirmations)
  - `date` (ISO date picker)
- **Conditional Requirements (`requiredWhen`)**: Fields can dynamically become mandatory based on status (e.g., requiring an evidence URL only when marking `fail` or `pass`).
- **Field-Level Permissions**: Control field visibility (`visibleTo`) and write access (`editableBy`) per capability tier.

### 3. Review Roles & Dual Sign-Off
- **Item History**: Every response records actor name, role, timestamp (ISO 8601 UTC), and field values.
- **Approver Confirmation**: Users with `approver` capability can formally confirm or override reviewer responses, recording a two-party review workflow.
- **Structural Governance**: Users with `editor` capability can add, edit, or delete items, modify categories, edit field schemas, and update project metadata in place.

### 4. Interactive Analytics Dashboard
- **Executive Summary Cards**: Real-time totals, completion rate percentage, pass/fail/na/pending distributions.
- **Visual Breakdown**: Interactive donut charts and category compliance meters.
- **Audit Queues**:
  - *Pending Responses*: Unanswered items grouped by category and assignee.
  - *Pending Approver Confirmation*: Completed items awaiting managerial sign-off.
  - *Action Item Leaderboard*: Ranks team members by outstanding action items.
- **Activity Sparkline**: Visual timeline of recent review velocity.

### 5. Multi-Format Export (JSON, Excel .xlsx, and CSV)
- **Header Export Menu**: Export complete state at any time in multiple formats:
  - **JSON (`.json`)**: Complete schema and session backup for Git and re-importing.
  - **Excel (`.xlsx`)**: Formatted spreadsheet workbook with styled header rows, custom evidence fields, audit notes, and column auto-widths.
  - **CSV (`.csv`)**: Universal tabular format with UTF-8 BOM encoding for seamless Microsoft Excel compatibility.
- **Audit-Ready Attestation Reports**:
  - Exports official machine-readable `checklist-attestation.json`.
  - Multi-sheet executive workbook (`.xlsx`) containing an executive **Sign-off Summary** sheet (metrics, SHA-256 signatures, authority) and a **Verified Controls** sheet.
  - Formatted attestation CSV with sign-off metadata header.
- **Targeted & Filtered Exports**: Export only filtered view items from the checklist toolbar or export selected rows directly from the floating Bulk Action Bar.

### 6. Prominent Auto-Save Toggle & Direct File Synchronization
- **Visible Auto-Save Switch**: Always visible in the sticky top header toolbar, complete with live status indicators (`Saved to Disk`, `Browser session`, `Saving…`, or `OFF`).
- **Direct-to-Disk Saving**: Automatically syncs responses, notes, and evidence directly back to your local file on disk using the File System Access API without downloading separate export files.
- **Resilient In-Flight Recovery**: Browser session persistence safeguards against tab closing or reloading.
- **Instant Toggle & Export**: Flip auto-save on or off with one click; standard Export options remain available anytime.

---

## Trust Model

T-CLIP is a **workflow and record-keeping tool, not an authentication or authorization system.** There is no login, and names and roles are self-declared.

- **Identity, authorization, and approval live in Git.** Who may change the checklist or attestation is decided by your repository's controls: branch protection, required reviewers, CODEOWNERS, signed commits, and so on. The pull request is the real sign-off.
- **Roles and capabilities** shape the UI (what each persona can edit) and make the intended process explicit. They do not stop a determined user from editing the JSON by hand.
- **The SHA-256 hash** is an integrity fingerprint of the file that was loaded. It confirms *which* checklist an attestation refers to. It does not prove *who* produced the attestation. For that, rely on version control history (and signed commits/tags if you need non-repudiation).
- **What is hashed:** the exact bytes of the checklist file as loaded into T-CLIP (for built-in templates, the template as serialized by T-CLIP). Because it covers the raw bytes, any edit to the file, including saved responses when Auto-save writes back to disk, changes the hash. Commit the checklist first, then verify against that committed version.

## Browser Support

T-CLIP runs in current Chrome, Edge, Firefox, and Safari. **Direct-to-disk Auto-save** relies on the File System Access API, which is available in Chromium-based browsers (Chrome, Edge, Brave, Opera) but not in Firefox or Safari. In those browsers T-CLIP keeps working with in-browser session persistence and manual Export.

## Capability & Role Model

T-CLIP uses an ascending 5-tier capability hierarchy:

```
observer  →  contributor  →  reviewer  →  approver  →  editor
 (Read)      (Add Data)     (Decide)    (Sign Off)   (Structure)
```

| Capability | Permissions | Typical Roles |
|:---|:---|:---|
| **`observer`** | Read-only inspection of checklist, evidence fields, history, and dashboard. | Auditor, Stakeholder, Guest |
| **`contributor`** | Can provide evidence, answers, and URLs into custom fields; cannot transition overall item status (`pass`/`fail`). | Developer, Engineer, Author |
| **`reviewer`** | Can evaluate items, change statuses (`pass`/`fail`/`na`), and submit review decisions with evidence. | Security Lead, QA Engineer, Reviewer |
| **`approver`** | All reviewer permissions + can verify, confirm, or override reviewer decisions for release sign-off. | Release Manager, VP Eng, Sign-off Authority |
| **`editor`** | Full permissions + structural editing (add/edit/delete items, categories, field schemas, project metadata, assignments). | Project Owner, Admin, Tech Lead |

> **Role Pattern Matching:** Role names are entered as free-text (e.g., `"Senior Security Reviewer"`). T-CLIP automatically matches roles against customizable rules in the **Settings Panel** (e.g., matching `"lead"` to `reviewer`, `"owner"` to `editor`).

---

## File Format Reference

### `checklist.json` Structure

```json
{
  "version": "1.0",
  "project": "PaymentGateway-Service",
  "branch": "release/v2.4",
  "rules": {
    "structureEditableBy": "editor",
    "enforcedAssignment": false
  },
  "roles": ["Security Reviewer", "Lead Developer", "Release Approver"],
  "fields": [
    {
      "id": "evidence_url",
      "label": "Evidence Link / PR",
      "type": "url",
      "requiredWhen": ["pass", "fail"],
      "editableBy": "contributor",
      "visibleTo": "observer"
    },
    {
      "id": "notes",
      "label": "Review Notes",
      "type": "textarea",
      "requiredWhen": ["fail"],
      "maxLength": 1000
    }
  ],
  "items": [
    {
      "id": "SEC-01",
      "category": "Authentication",
      "description": "Multi-Factor Authentication enforced on administrative endpoints",
      "status": "pending",
      "required": true,
      "assignedTo": {
        "role": "Security Reviewer"
      },
      "statusEditableBy": "reviewer"
    }
  ]
}
```

### `checklist-attestation.json` Format

```json
{
  "schemaVersion": "1.0",
  "project": "PaymentGateway-Service",
  "branch": "release/v2.4",
  "checklistVersion": "1.0",
  "sourceFileHash": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
  "exportedAt": "2026-10-02T12:00:00.000Z",
  "items": [
    {
      "id": "SEC-01",
      "category": "Authentication",
      "description": "Multi-Factor Authentication enforced on administrative endpoints",
      "status": "pass",
      "required": true,
      "history": [
        {
          "actorName": "Alex Chen",
          "role": "Security Reviewer",
          "status": "pass",
          "fieldValues": {
            "evidence_url": "https://github.com/org/repo/pull/142"
          },
          "timestamp": "2026-10-02T11:45:00.000Z"
        }
      ],
      "confirmedBy": {
        "actorName": "Sarah Connor",
        "role": "Release Approver",
        "status": "pass",
        "fieldValues": {},
        "timestamp": "2026-10-02T11:50:00.000Z"
      }
    }
  ]
}
```

---

## Quickstart & Development

### Prerequisites

- **Node.js** 18.x or later
- **npm** 9.x or later

### Installation

```bash
# Clone the repository
git clone https://github.com/prashsiv-eng/T-CLIP.git
cd T-CLIP

# Install dependencies
npm install
```

### Running Locally

```bash
# Start the Vite development server with HMR
npm run dev
```

Visit `http://localhost:5173` in your browser.

### Running Tests

```bash
# Run Vitest test suite
npm test

# Run tests with Vitest UI
npm run test:ui
```

### Building for Production

```bash
# Typecheck and build optimized static assets
npm run build

# Preview production build locally
npm run preview
```

### Code Quality & Linting

```bash
# Run oxlint across the project
npm run lint
```

---

## Recommended CI/CD & GitOps Workflow

Because T-CLIP is 100% file-based and deterministic, it integrates smoothly into Git workflows:

```mermaid
flowchart LR
    A["Template / checklist.json committed to Repo"] --> B["Reviewers complete items in T-CLIP"]
    B --> C["Approver verifies & signs off"]
    C --> D["Export checklist-attestation.json"]
    D --> E["Commit attestation to Release PR / Tag"]
    E --> F["CI Pipeline verifies SHA-256 hash & passes build"]
```

1. **Commit Checklist**: Add `checklist.json` (e.g., standard OWASP ASVS or custom release criteria) to your project repository.
2. **Review & Sign-Off**: Reviewers and Approvers open the file in T-CLIP (or an internal static deployment), provide evidence, and record sign-offs.
3. **Export Attestation**: Once all mandatory items are resolved, export `checklist-attestation.json`.
4. **CI Verification**: In your release pipeline, verify that `sourceFileHash` matches the SHA-256 of the committed `checklist.json` and that all mandatory items have `pass` status. Protect the branch so the attestation can only land through a reviewed pull request.

---

## Repository Structure

```
t-clip/
├── src/
│   ├── components/
│   │   ├── attestation/       # Read-only attestation summary & JSON exporter
│   │   ├── checklist/         # Accordion, data grid table, drawer response editor
│   │   ├── dashboard/         # Visual charts, metrics cards, leaderboards, queues
│   │   ├── editor/            # In-place item and metadata structural editors
│   │   ├── home/              # Hero screen, template chooser, persona selector
│   │   ├── layout/            # Sticky header, navigation tabs
│   │   ├── review/            # Session restore alert banner
│   │   ├── settings/          # Capability mapping & session management drawer
│   │   └── shared/            # Shared form controls & persona components
│   ├── hooks/                 # Custom React hooks (useChecklist, useDashboard, useSettings)
│   ├── schema/                # Schema validator (validateChecklistFile)
│   ├── templates/             # Embedded industry standard JSON templates
│   ├── test/                  # Vitest test specs & test fixtures
│   ├── types/                 # TypeScript interfaces and domain models
│   ├── utils/                 # Capability resolution, hashing, dashboard stats, export
│   ├── App.tsx                # Top-level state machine & phase router
│   ├── main.tsx               # Application root mount
│   └── theme.ts               # Material-UI dark mode design system
├── public/                    # Static assets
├── package.json               # Package definitions and scripts
├── tsconfig.json              # TypeScript configuration
└── vite.config.ts             # Vite build pipeline
```

---

## License

This project is licensed under the [MIT License](LICENSE).
