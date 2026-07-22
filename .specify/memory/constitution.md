<!--
Sync Impact Report
- Version change: template (unratified) -> 1.0.0
- Modified principles: placeholder principles -> eight project-specific principles
- Added sections: Product and Quality Standards; Delivery and Review Gates
- Removed sections: none (template placeholders replaced)
- Templates requiring updates:
  - ✅ .specify/templates/plan-template.md
  - ✅ .specify/templates/spec-template.md
  - ✅ .specify/templates/tasks-template.md
- Command guidance reviewed: ✅ .agents/skills/speckit-*/SKILL.md; no changes required
- Runtime guidance reviewed: ✅ README.md and AGENTS.md; no conflicting principle references
- Deferred items: none
-->
# Little Minds Learning Store Constitution

## Core Principles

### I. Learning-Centred User Value

Every feature MUST make it easier for parents, teachers, schools, or caregivers to
discover, evaluate, trust, purchase, or use educational products. Specifications MUST
identify the served audience, their primary journey, and a measurable outcome. Product
information MUST clearly state learning purpose, suitable age or developmental stage,
materials, contents, safety-relevant facts, and usage guidance when applicable. Claims
about learning, development, safety, sustainability, or product quality MUST be accurate,
supportable, and never exaggerated. Children's wellbeing and educational integrity MUST
take precedence over engagement, conversion, or merchandising goals.

Rationale: The store earns durable trust by helping adults choose products that genuinely
support children's learning through play.

### II. Simple, Transparent Commerce

Journeys MUST use clear language, predictable navigation, honest pricing, explicit stock
and delivery information, and visible order consequences before confirmation. The product
MUST NOT use hidden costs, preselected paid options, false urgency, disguised advertising,
misleading scarcity, confirm-shaming, obstructive cancellation, or other dark patterns.
Guest browsing MUST remain available, and account creation MUST be required only where a
documented user or security need justifies it. Teams MUST choose the simplest design and
technical solution that satisfies tested requirements; added abstraction, dependency,
service, state, or configuration requires a recorded reason and a rejected simpler option.

Rationale: Transparent, low-friction decisions improve trust and reduce costly complexity.

### III. Mobile-First, Premium, and Consistent Experience

Every customer-facing journey MUST be designed from the smallest supported viewport
upward and verified across representative mobile, tablet, and desktop sizes. Interfaces
MUST use the shared design system for colour, typography, spacing, layout, imagery,
components, interaction states, and content patterns. Visual hierarchy MUST be calm,
clean, readable, and appropriate for a premium educational retailer; decoration MUST NOT
compete with product understanding or task completion. New UI patterns MUST extend an
existing reusable component or document why no existing pattern is suitable. Loading,
empty, error, offline or degraded, and success states MUST be explicitly designed.

Rationale: Consistency and responsive clarity make a broad catalogue feel approachable
and dependable on the devices customers actually use.

### IV. Accessibility Without Exception

All user-facing experiences MUST conform to WCAG 2.2 Level AA. Every feature MUST specify
and test semantic structure, keyboard operation, visible focus, accessible names, form
instructions and errors, status announcements, contrast, text resizing, reflow, target
size, motion preferences, and meaningful alternatives for non-text content as applicable.
No critical journey MAY depend solely on colour, pointer hover, fine motor precision,
audio, animation, or perfect vision. Automated accessibility checks MUST be complemented
by keyboard and screen-reader testing for changed critical journeys. Accessibility
defects that block discovery, cart, checkout, account, or support are release blockers.

Rationale: Inclusive access is a product requirement and a condition of customer trust.

### V. Secure and Privacy-Preserving by Default

Features MUST minimize collection, exposure, retention, and access to personal and payment
data. Inputs and outputs MUST be validated and encoded at trust boundaries; authorization
MUST be enforced server-side with least privilege; secrets MUST remain outside source and
client bundles; sensitive data MUST be encrypted in transit and at rest where stored.
Authentication, sessions, checkout, payments, uploads, webhooks, and administrative actions
MUST include explicit threat analysis, safe failure behaviour, rate or abuse controls, and
auditable security events proportionate to risk. Payment data MUST be delegated to a
compliant provider wherever possible. Security dependencies MUST be maintained, and no
known critical vulnerability or unresolved high-risk finding MAY ship.

Rationale: Families and schools must be able to transact without avoidable privacy or
security risk.

### VI. Fast, Discoverable, and Resilient

Public catalogue and content pages MUST be crawlable and use correct metadata, canonical
URLs, semantic headings, descriptive links, indexation controls, sitemaps, and valid
structured data where relevant. Performance budgets MUST be declared in each applicable
specification. At minimum, production user journeys MUST target the Core Web Vitals "good"
thresholds at the 75th percentile: LCP at or below 2.5 seconds, INP at or below 200
milliseconds, and CLS at or below 0.1, segmented by mobile and desktop. Images, fonts,
scripts, and data fetching MUST be budgeted and optimized; nonessential work MUST NOT block
primary content or interaction. Critical commerce flows MUST handle slow networks,
timeouts, retries, duplicate submissions, and dependency failure without data corruption
or misleading confirmation.

Rationale: Speed, search visibility, and graceful recovery directly affect access,
confidence, and revenue.

### VII. Reusable, Maintainable, and Extensible Architecture

Code MUST be organized around cohesive domain and component boundaries with explicit,
typed contracts and clear ownership. Shared behaviour and visual patterns MUST be reused;
duplication MUST NOT be hidden behind premature generalization. Business rules MUST be
separated from presentation and external-provider details so catalogue, pricing, inventory,
fulfilment, payments, search, and content capabilities can evolve independently. Changes
MUST preserve backward compatibility or include a versioned migration and rollback plan.
Dependencies and architectural layers MUST earn their maintenance cost through a current,
documented requirement. Observability MUST provide actionable errors, structured events,
and health signals without leaking sensitive data.

Rationale: Deliberate boundaries allow the platform to grow without making ordinary
changes risky or slow.

### VIII. Explicit Specifications and Evidence-Based Quality

Every requirement MUST be unambiguous, traceable, and verifiable through acceptance
scenarios or a measurable success criterion. Specifications MUST cover personas, priority,
scope, assumptions, edge cases, failure and recovery states, accessibility, security,
privacy, SEO, performance, analytics, and educational-content implications, marking a
dimension not applicable only with a reason. Implementation MUST include proportionate
automated tests: unit tests for business rules, integration or contract tests at system
boundaries, and end-to-end tests for critical journeys. Defect fixes MUST add a regression
test when practical. Code review and continuous integration MUST pass formatting, static
analysis, tests, accessibility checks, security checks, and production build validation
before merge.

Rationale: Testable intent prevents ambiguity from becoming defects and keeps quality
repeatable as the team and platform scale.

## Product and Quality Standards

- The primary catalogue taxonomy MUST support understandable discovery by product type,
  age or developmental stage, learning goal, skill, and other evidence-backed attributes.
- Product content MUST distinguish factual attributes from editorial guidance and MUST
  identify the source or owner of material claims.
- Search, recommendations, sorting, reviews, promotions, and sponsored placement MUST be
  explainable and MUST NOT compromise educational suitability for commercial advantage.
- Checkout MUST disclose item totals, discounts, delivery cost, taxes, and final payable
  amount before order submission; order submission MUST be idempotent.
- The design system MUST maintain documented tokens, reusable components, interaction
  states, accessibility contracts, and usage guidance. Exceptions require design review.
- Analytics MUST have a named decision purpose, collect the minimum necessary data, honor
  consent and privacy choices, and never expose secrets or sensitive personal information.
- Locale, currency, content, catalogue, pricing, inventory, fulfilment, and payment concerns
  MUST use replaceable contracts where future markets or providers are reasonably expected.

## Delivery and Review Gates

1. A specification MAY enter planning only when its prioritized user journeys, acceptance
   scenarios, measurable outcomes, relevant quality constraints, and assumptions are clear.
2. A plan MUST pass a Constitution Check before research and again after design. Each
   principle MUST be marked compliant, not applicable with evidence, or blocked. A planned
   violation requires an explicit complexity entry and governance approval before work.
3. Tasks MUST trace to requirements and MUST include required testing, responsive UX,
   accessibility, security and privacy, SEO, performance, content integrity, observability,
   documentation, migration, and rollback work where applicable.
4. Pull requests MUST state the user value delivered, linked requirement or task, test
   evidence, accessibility evidence for UI changes, and performance or security evidence
   for affected risk areas. At least one reviewer MUST verify constitutional compliance.
5. Releases MUST pass all applicable automated gates and manual checks for changed critical
   journeys. Known deviations MUST have an owner, severity, expiry date, mitigation, and
   approval recorded; release-blocking rules in this constitution cannot be waived by a
   feature team alone.
6. Post-release monitoring MUST validate defined success and safety signals. Regressions in
   checkout correctness, accessibility, security, privacy, or critical performance MUST
   trigger rollback or an approved incident response.

## Governance

This constitution is the highest-priority project governance document. Specifications,
plans, tasks, code, design decisions, and reviews MUST comply; when another project document
conflicts, this constitution governs.

Amendments MUST be proposed as a documented change that states the motivation, affected
principles and templates, compatibility impact, and migration plan. Approval requires an
authorized project maintainer and review by the owners of materially affected disciplines.
The amendment MUST update dependent templates and include a Sync Impact Report.

Versions follow semantic versioning: MAJOR for removal or incompatible redefinition of a
principle or governance rule; MINOR for a new principle or materially expanded obligation;
PATCH for clarifications that do not change obligations. The ratification date remains the
original adoption date; the last-amended date changes with every approved amendment.

Constitution compliance MUST be reviewed during specification, planning, implementation,
pull request review, and release. Exceptions are temporary and MUST be explicit, risk-
assessed, owned, time-bound, and approved through governance. Simplicity exceptions MUST
record why the simpler alternative fails. A compliance audit SHOULD occur at least once per
quarter and after any material security, privacy, accessibility, or checkout incident.

**Version**: 1.0.0 | **Ratified**: 2026-07-22 | **Last Amended**: 2026-07-22
