# Feature Specification: Bloom Finance MVP

**Feature Branch**: `001-bloom-finance-mvp`
**Created**: 2025-12-23
**Status**: Draft
**Input**: User description: "Build a production-ready Progressive Web App named 'Bloom Finance' – a joyful, beginner-friendly all-in-one personal finance simplifier."

---

**Constitution Reminder:** Bloom Finance builds joyful, beginner-friendly financial tools.
- Use playful, encouraging language (never judgmental or complex)
- Translate financial jargon to simple terms
- Consider gamification opportunities (badges, streaks, progress)
- Ensure accessibility (WCAG 2.1 AA) and security (Supabase RLS, server-side only for Plaid/Stripe)

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Joyful Onboarding Experience (Priority: P1)

New users complete a welcoming, stress-free sign-up process and set their first financial goal within 3 minutes, feeling encouraged and optimistic about managing their money.

**Why this priority**: First impressions are critical. Users must feel welcomed and capable immediately, or they'll abandon the app. This is the gateway to all other features.

**Independent Test**: Can be fully tested by creating a new account, optionally connecting a bank or skipping it, choosing a currency, and setting an initial goal. Delivers a complete onboarding experience with immediate value (first goal created).

**Acceptance Scenarios**:

1. **Given** a new visitor on the landing page, **When** they click "Get Started" and enter email/password, **Then** they see a friendly welcome message and proceed to currency selection
2. **Given** a user on the bank connection screen, **When** they click "Skip for now" or "I'll enter manually", **Then** they see reassuring messaging about privacy and proceed to manual setup
3. **Given** a user on the bank connection screen, **When** they choose to connect their bank, **Then** they see clear privacy explanations before being redirected to the secure bank login flow
4. **Given** a user setting their first goal, **When** they select a goal type (emergency fund, vacation, debt payoff, custom), **Then** they see encouragement and proceed to the main dashboard
5. **Given** a user completing onboarding, **When** they land on the dashboard, **Then** they see a celebration message welcoming them to Bloom Finance

---

### User Story 2 - Clear Financial Overview Dashboard (Priority: P1)

Users instantly understand their current financial status through a colorful, emoji-enhanced dashboard showing their "Safe-to-Spend" amount, spending categories, habit highlights, and daily encouragement.

**Why this priority**: The dashboard is the app's home – users return here daily. It must deliver instant clarity and positivity to build the habit-forming loop.

**Independent Test**: Can be tested by logging in with an account that has transactions (manual or linked). Dashboard displays Safe-to-Spend number, emoji-categorized spending, habit spotlights, and positive highlights independently of other features.

**Acceptance Scenarios**:

1. **Given** a user with recent transactions, **When** they view the dashboard, **Then** they see a large, prominent "Safe-to-Spend" number with a reassuring message
2. **Given** a user with categorized spending, **When** they view the dashboard, **Then** they see emoji-labeled categories (☕ Coffee, 🛍️ Shopping, 🍔 Dining) with friendly visualizations
3. **Given** a user with spending patterns, **When** they view the dashboard, **Then** they see a "Habit Spotlight" card highlighting a specific pattern with encouraging copy (e.g., "Your Coffee Adventure")
4. **Given** any user viewing the dashboard, **When** the page loads, **Then** they see a daily positive highlight or encouragement message
5. **Given** a user with no transactions yet, **When** they view the dashboard, **Then** they see friendly prompts to add their first transaction or connect a bank

---

### User Story 3 - Effortless Transaction Management (Priority: P2)

Users can add transactions manually or see them automatically imported from linked accounts, with smart emoji-based categorization that they can easily adjust if needed.

**Why this priority**: Transactions are the foundation of financial insights. Users need this working before tips, goals, or bill splitting make sense.

**Independent Test**: Can be tested by adding manual transactions, editing categories, or linking a bank account. Delivers immediate value (transaction history with categories) without requiring goals or other features.

**Acceptance Scenarios**:

1. **Given** a user on the transactions page, **When** they click "Add Transaction" and enter amount, merchant, and date, **Then** the system suggests a category with an emoji and saves the transaction
2. **Given** a user viewing an auto-categorized transaction, **When** they click the category label, **Then** they can change it to a different emoji category with one tap
3. **Given** a user with linked bank accounts, **When** new transactions are imported, **Then** they appear with automatic emoji categories and friendly merchant names
4. **Given** a user viewing their transaction list, **When** they filter by category emoji, **Then** they see only transactions in that category
5. **Given** a user with manual and imported transactions, **When** they view their history, **Then** they see a unified, chronological list with clear labels for manual vs. imported

---

### User Story 4 - Personalized Encouraging Tips (Priority: P2)

Users receive friendly, actionable tips based on their spending behavior, presented on the dashboard and optionally via push notifications, helping them feel supported without being judged.

**Why this priority**: Tips create the "coach in your pocket" feeling that builds trust and engagement. They must follow transactions to have behavioral data.

**Independent Test**: Can be tested by creating spending patterns over time and viewing generated tips. Delivers value (actionable insights) independently of goals or bill splitting.

**Acceptance Scenarios**:

1. **Given** a user with spending data, **When** they view the dashboard, **Then** they see a daily or weekly tip card with encouraging language and an actionable suggestion
2. **Given** a user who skipped a recurring expense (e.g., coffee), **When** a tip is generated, **Then** it celebrates their choice with specific savings amount (e.g., "Great job this week! Skipping one takeaway saved you $18 🌟")
3. **Given** a user who has enabled push notifications, **When** a new tip is available, **Then** they receive a friendly notification with the tip preview
4. **Given** a user viewing a tip, **When** they tap "Learn More", **Then** they see expanded context about why this tip matters for their goals
5. **Given** a user who dismisses a tip, **When** they refresh, **Then** the system shows a different tip the next time

---

### User Story 5 - Motivating Goal Journeys (Priority: P3)

Users create and track financial goals through playful visual journeys (e.g., "Grow Your Money Tree", "Build Your Dream Island"), earning badges, maintaining streaks, and completing challenges to stay motivated.

**Why this priority**: Goals provide long-term motivation but aren't essential for day 1 value. Users need transaction tracking and tips first.

**Independent Test**: Can be tested by creating goals of different types, making progress, and earning badges. Delivers value (goal visualization and gamification) independently of other features.

**Acceptance Scenarios**:

1. **Given** a user on the goals page, **When** they click "Create Goal" and select a goal type, **Then** they see a themed visual journey begin (e.g., sapling for "Grow Your Money Tree")
2. **Given** a user with an active goal, **When** they add money to it, **Then** the visual journey advances with encouraging animation and progress percentage
3. **Given** a user reaching a milestone, **When** their goal hits 25%, 50%, 75%, or 100%, **Then** they earn a badge and see a celebration screen
4. **Given** a user adding to a goal daily, **When** they maintain this for 7 consecutive days, **Then** they earn a "streak" badge and see encouragement to keep going
5. **Given** a free-tier user with 3 active goals, **When** they try to create a 4th goal, **Then** they see a friendly upgrade prompt explaining premium benefits

---

### User Story 6 - Fair Bill Splitting (Priority: P3)

Users can split bills with friends by uploading receipt photos or manually entering items, generating fair split suggestions and shareable summary links.

**Why this priority**: Nice-to-have social feature that adds utility but isn't core to solo financial management. Can be built last.

**Independent Test**: Can be tested by uploading a receipt, adding participants, reviewing split suggestions, and generating a shareable link. Delivers value (fair bill calculation) independently of other features.

**Acceptance Scenarios**:

1. **Given** a user on the bill splitter, **When** they upload a receipt photo, **Then** the system extracts line items and total amount with visual confirmation
2. **Given** a user viewing extracted items, **When** they manually adjust or add items, **Then** changes are reflected in the total immediately
3. **Given** a user with bill items entered, **When** they add participant names, **Then** the system suggests an even split with per-person amounts
4. **Given** a user reviewing a split, **When** they assign specific items to specific people (e.g., "Sarah had the pasta"), **Then** per-person totals update accordingly
5. **Given** a user finalizing a split, **When** they click "Share Split", **Then** they get a shareable link showing the breakdown in a friendly, easy-to-read format

---

### User Story 7 - Seamless Premium Upgrade (Priority: P3)

Users can upgrade from free to premium tier to unlock unlimited goals, advanced AI coaching, and additional features, with clear value communication and frictionless payment.

**Why this priority**: Monetization is critical for sustainability but can be implemented after core free features prove value.

**Independent Test**: Can be tested by viewing premium features, clicking upgrade, and completing payment flow. Delivers value (premium access) independently, though premium features enhance other stories.

**Acceptance Scenarios**:

1. **Given** a free-tier user encountering a premium feature, **When** they click on it, **Then** they see a friendly explanation of what it does and how to unlock it
2. **Given** a user on the upgrade page, **When** they view pricing, **Then** they see clear comparison: free (core categorization, basic tips, 3 goals, bill splitter) vs. premium (unlimited goals, advanced AI, investment ideas, tax helpers, custom themes, ad-free)
3. **Given** a user clicking "Go Premium", **When** they complete the payment flow, **Then** their account upgrades immediately and they see a welcome-to-premium celebration
4. **Given** a premium user, **When** they view the dashboard, **Then** they see premium-only features like advanced AI coaching prompts and custom theme options
5. **Given** a premium user, **When** they create a 4th, 5th, or more goals, **Then** the system allows it without restriction

---

### Edge Cases

- What happens when a user has no transactions after 7 days of signup? System shows friendly prompts to add first transaction or connect bank, avoiding abandonment.
- How does the system handle duplicate transactions from bank imports? System detects potential duplicates by amount, date, and merchant, prompting user to confirm or merge.
- What happens when a user's linked bank account expires or disconnects? User receives a friendly notification to reconnect with clear, non-scary instructions.
- How does Safe-to-Spend calculation work with insufficient data? System uses conservative estimates and clearly communicates assumptions to the user.
- What happens when a receipt photo upload fails to extract items? User can manually enter items with clear fallback instructions.
- How does the system handle users in different timezones for daily tips? Tips are delivered based on user's local time zone, inferred from browser or explicitly set.
- What happens when a user reaches 100% of a goal? System celebrates completion, suggests setting a new goal, and optionally archives the completed goal.
- How does bill splitting work when participants don't use Bloom Finance? Shareable link displays split details without requiring recipients to sign up.
- What happens when a user downgrades from premium to free with >3 active goals? Existing goals remain viewable but locked; user must archive goals down to 3 to create new ones.
- How does the system handle negative account balances? Safe-to-Spend adjusts accordingly with supportive messaging about recovery, not judgment.

---

## Requirements *(mandatory)*

### Functional Requirements

**Onboarding**
- **FR-001**: System MUST allow users to create accounts using email/password or social login providers (Google, Apple)
- **FR-002**: System MUST validate email format and password strength (min 8 characters, mix of letters and numbers)
- **FR-003**: System MUST offer optional bank account linking with clear privacy explanations
- **FR-004**: Users MUST be able to skip bank linking and proceed with manual entry
- **FR-005**: System MUST allow users to select their currency (USD, EUR, GBP, etc.) during setup
- **FR-006**: Users MUST be able to create at least one initial goal during onboarding

**Dashboard**
- **FR-007**: System MUST calculate and display a "Safe-to-Spend" amount based on account balance, bills, and savings goals
- **FR-008**: System MUST categorize spending into emoji-labeled categories (e.g., ☕ Coffee, 🛍️ Shopping, 🍔 Dining)
- **FR-009**: System MUST display "Habit Spotlight" cards highlighting specific spending patterns
- **FR-010**: System MUST show a daily positive highlight or encouragement message
- **FR-011**: Dashboard MUST load within 2 seconds on standard mobile connections

**Transactions**
- **FR-012**: Users MUST be able to manually add transactions with amount, merchant, date, and optional notes
- **FR-013**: System MUST automatically categorize transactions using emoji labels
- **FR-014**: Users MUST be able to edit transaction categories with one tap
- **FR-015**: System MUST import transactions from linked bank accounts automatically
- **FR-016**: System MUST detect and flag potential duplicate transactions
- **FR-017**: System MUST display unified transaction history (manual + imported) in chronological order
- **FR-018**: Users MUST be able to filter transactions by emoji category

**Tips**
- **FR-019**: System MUST generate personalized tips based on user spending behavior
- **FR-020**: Tips MUST use encouraging, non-judgmental language
- **FR-021**: System MUST display tips on the dashboard as cards
- **FR-022**: Users MUST be able to enable/disable push notifications for tips
- **FR-023**: System MUST show different tips on each visit to avoid repetition

**Goals**
- **FR-024**: Users MUST be able to create goals with types: emergency fund, vacation, debt payoff, custom
- **FR-025**: System MUST visualize goal progress through themed journeys (e.g., "Grow Your Money Tree")
- **FR-026**: System MUST award badges at 25%, 50%, 75%, and 100% completion milestones
- **FR-027**: System MUST track and display streaks for consecutive daily goal contributions
- **FR-028**: Free-tier users MUST be limited to 3 active goals simultaneously
- **FR-029**: Premium users MUST have unlimited goals

**Bill Splitter**
- **FR-030**: Users MUST be able to upload receipt photos for automatic item extraction
- **FR-031**: Users MUST be able to manually enter bill items if photo upload fails or is skipped
- **FR-032**: Users MUST be able to add participant names to a bill
- **FR-033**: System MUST suggest fair split calculations (even split or item-specific)
- **FR-034**: System MUST generate shareable links displaying split details
- **FR-035**: Shareable links MUST be viewable without requiring recipient signup

**Freemium & Premium**
- **FR-036**: System MUST enforce free-tier limitations (3 goals, basic tips, standard themes)
- **FR-037**: Users MUST be able to view premium feature previews with clear upgrade prompts
- **FR-038**: System MUST process premium subscriptions securely via payment provider
- **FR-039**: Premium users MUST access unlimited goals, advanced AI coaching, investment ideas, tax helpers, custom themes, and ad-free experience
- **FR-040**: System MUST handle subscription lifecycle events (upgrade, downgrade, cancellation)

**Security & Privacy**
- **FR-041**: System MUST encrypt all user financial data at rest and in transit
- **FR-042**: Bank account linking MUST use secure server-side token exchange (no client-side secrets)
- **FR-043**: System MUST provide clear privacy policy accessible from onboarding and settings
- **FR-044**: Users MUST be able to disconnect bank accounts at any time
- **FR-045**: System MUST allow users to delete their account and all associated data

**Progressive Web App**
- **FR-046**: Application MUST be installable as a PWA on mobile and desktop devices
- **FR-047**: Application MUST support offline viewing of previously loaded transactions and dashboard
- **FR-048**: Application MUST display a splash screen during initial load
- **FR-049**: Application MUST request notification permissions for tips and reminders

### Key Entities

- **User**: Represents a Bloom Finance account holder with email, password hash, currency preference, timezone, notification settings, subscription tier (free/premium), and timestamps
- **Transaction**: Represents a financial transaction with amount, merchant name, date, category (emoji label), source (manual/imported), notes, and relationship to user
- **BankAccount**: Represents a linked bank account with institution name, account type, connection status, last sync timestamp, and relationship to user
- **Category**: Represents a spending category with emoji icon, name, color theme, and relationship to transactions
- **Goal**: Represents a financial goal with type (emergency/vacation/debt/custom), target amount, current amount, visual journey theme, creation date, and relationship to user
- **Badge**: Represents a gamification achievement with name, icon, unlock criteria, earned date, and relationship to user
- **Tip**: Represents a personalized financial tip with content, generation date, viewed status, and relationship to user
- **Bill**: Represents a bill splitting session with total amount, line items, participants, split calculation, shareable link token, and relationship to creator user
- **Subscription**: Represents a premium subscription with tier, status (active/cancelled/expired), start date, renewal date, payment method, and relationship to user

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

**User Engagement**
- **SC-001**: 80% of new users complete onboarding (from signup to first goal creation) within 5 minutes
- **SC-002**: 60% of users return to the app at least 3 times in their first week
- **SC-003**: Users spend an average of 2-4 minutes per session viewing dashboard and transactions
- **SC-004**: 40% of users manually add at least one transaction in their first 3 days

**Feature Adoption**
- **SC-005**: 70% of users set at least one financial goal within their first week
- **SC-006**: 50% of users who link bank accounts successfully import transactions on first sync
- **SC-007**: 30% of users engage with (view or dismiss) at least one personalized tip per week
- **SC-008**: 20% of users utilize the bill splitter feature within their first month

**Performance & Reliability**
- **SC-009**: Dashboard loads completely in under 2 seconds on 4G mobile connections
- **SC-010**: Application remains functional for viewing transactions and dashboard offline
- **SC-011**: Bank account syncing completes successfully 95% of the time without user intervention
- **SC-012**: System handles 10,000 concurrent users without performance degradation

**User Satisfaction**
- **SC-013**: 85% of users report feeling "encouraged" or "positive" about their finances after using the app (via in-app sentiment survey)
- **SC-014**: 90% of onboarding users successfully complete bank linking or manual setup without contacting support
- **SC-015**: User retention rate (users active after 30 days) reaches 50%

**Business Metrics**
- **SC-016**: 5% of free-tier users convert to premium within their first 60 days
- **SC-017**: Premium users exhibit 2x higher retention rates compared to free users
- **SC-018**: Support ticket volume related to confusion or technical issues remains below 5% of active users monthly

**Accessibility & Inclusivity**
- **SC-019**: Application achieves WCAG 2.1 AA compliance for keyboard navigation and screen reader compatibility
- **SC-020**: 95% of users across different age groups (20-35, 35-50) successfully complete onboarding without assistance

---

## Assumptions

1. **Bank Integration**: Bloom Finance will integrate with a third-party banking API provider (e.g., Plaid) for secure bank account linking. Users in supported regions will have access to this feature.

2. **AI-Generated Tips**: Personalized tips will be generated using a combination of rule-based logic and AI-powered insights. Initial implementation will focus on rule-based patterns with AI enhancement in later iterations.

3. **Currency Support**: Initial launch will support major currencies (USD, EUR, GBP, CAD, AUD). Additional currencies can be added based on user demand.

4. **Data Retention**: User data will be retained indefinitely while the account is active. Deleted accounts will have data purged within 30 days per privacy regulations.

5. **Notification Delivery**: Push notifications will be delivered via standard web push APIs. Users must grant notification permissions for this feature.

6. **Payment Processing**: Premium subscriptions will be processed through a secure payment provider (e.g., Stripe). Subscription management (billing, cancellations) will be handled by this provider.

7. **Receipt OCR**: Bill splitter receipt photo extraction will use an OCR service or library. Accuracy will improve over time but may require manual corrections initially.

8. **Safe-to-Spend Calculation**: The "Safe-to-Spend" number will be calculated as: (Current Balance) - (Upcoming Bills in next 30 days) - (Goal Contributions). Users can customize this calculation in settings.

9. **Social Login**: Social login (Google, Apple) will be implemented using OAuth2 standard flows for security and convenience.

10. **Progressive Web App Standards**: The PWA will follow industry standards for installability, offline support, and performance as defined by web.dev and Lighthouse audits.

---

## Out of Scope (Explicitly Excluded from MVP)

- Investment portfolio tracking or recommendations
- Tax filing or advanced tax optimization
- Multi-user household accounts (shared budgets)
- Cryptocurrency tracking
- Business expense tracking or invoicing
- Integration with accounting software (QuickBooks, Xero)
- Advanced budgeting rules engine (beyond goal-based savings)
- Financial advisor matching or human coaching
- Credit score monitoring
- Loan comparison or refinancing tools
