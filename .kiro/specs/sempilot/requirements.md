
# SemPilot — Requirements Specification

Version: 0.1
Product: SemPilot
Tagline: Your semester. Your progress.
Language: English
Platform: Desktop application

## 1. Product Vision

SemPilot is a personal exam-readiness tracker
designed for university students.

It replaces traditional paper study checklists
with an organized, interactive and lightly
gamified learning experience.

Its primary purpose is to help students organize
study materials, track repetitions and measure
their preparation for examinations.

## 2. Application Requirements

- SemPilot shall be a standalone desktop application.
- macOS on Apple Silicon is the primary platform.
- Windows compatibility is a future objective.
- The application shall operate completely offline.
- No account or internet connection is required.
- No cloud infrastructure or hosting is required.
- All user data shall remain on the device.
- The application shall have its own window and icon.
- The interface shall support window resizing.
- The packaged application shall not require
  users to install Python separately.

## 3. Subject Management

### 3.1 Subject Creation

The user shall be able to create a subject with:

- Subject name
- ECTS credits
- Difficulty rating from 1 to 5
- Custom colour
- Custom icon
- Optional examination date
- Optional examination start time
- Optional examination duration
- Optional examination room
- Optional examination instructions
- Optional grading thresholds

### 3.2 Subject Operations

The user shall be able to:

- Create subjects.
- Edit subjects.
- Delete subjects with confirmation.
- Open individual subject workspaces.

The application must start with an empty dashboard.

No demonstration subjects shall be created
automatically.

### 3.3 Subject Dashboard

Each subject card shall display:

- Subject name
- Subject icon
- Subject colour
- Current readiness percentage
- Examination countdown, when configured
- Estimated grade, when sufficient evidence exists

## 4. Learning Path

### 4.1 Structure

Each subject shall contain a vertical learning path
inspired by the organization of Duolingo.

The learning path shall include:

- Chapters
- Subchapters, when needed
- Theory materials
- Practical materials
- Mock examinations
- Additional preparation
- Final examination information

### 4.2 Hierarchy

A chapter may contain either:

- Study materials directly; or
- Subchapters containing study materials.

A chapter must not contain both direct materials
and subchapters simultaneously.

Subchapters contain study materials.

Chapter and subchapter readiness is derived from
their contents rather than manually assigned.

### 4.3 Accessibility

All chapters shall remain accessible at all times.

The application shall not enforce a fixed learning
order or lock unfinished chapters.

### 4.4 Learning Path Editor

A dedicated editing page shall allow the user to:

- Add chapters and subchapters.
- Rename chapters and subchapters.
- Delete chapters and subchapters.
- Rearrange the learning path.
- Add, edit and delete study materials.
- Assign chapter and subchapter importance
  ratings from 1 to 5.
- Manage mock examinations.
- Manage additional preparation materials.

Changes must trigger readiness recalculation.

## 5. Study Materials

### 5.1 Material Types

Regular study materials are categorized as:

- Theory
- Practical

An entire exercise sheet may be represented as
one practical material.

All materials are entered manually.

### 5.2 Repetition System

Every regular study material supports four
repetitions.

| Repetition level | Completion |
|------------------|------------|
| 0                | 0%         |
| 1                | 55%        |
| 2                | 70%        |
| 3                | 85%        |
| 4                | 100%       |

### 5.3 Repetition Interaction

- Left-click increases the repetition level.
- Right-click decreases the repetition level.
- Repetition levels cannot exceed four.
- Repetition levels cannot fall below zero.
- Completed materials must not reset automatically.
- Multiple repetitions may occur on the same day.
- Completion timestamps must be recorded.
- Keyboard-accessible alternatives shall exist.

## 6. Readiness Calculation

### 6.1 General Principles

Readiness measures completed preparation.

Readiness depends on:

- Material repetition levels
- Chapter importance
- Subchapter importance
- Theory and practical weighting
- Mock examination preparation
- Additional preparation

Readiness shall update immediately after changes.

Time passing alone shall never reduce readiness.

Subject difficulty and examination proximity
shall not directly reduce readiness.

### 6.2 Mock Examination Allocation

| Number of mock exams | Core readiness allocation |
|----------------------|---------------------------|
| 0                    | 0%                        |
| 1                    | 30%                       |
| 2                    | 34%                       |
| 3                    | 37%                       |
| 4 or more            | 40%                       |

The remaining core readiness allocation belongs
to regular chapters.

### 6.3 Chapter Importance

Chapter allocation shall be distributed
proportionally according to importance ratings
from 1 to 5.

Subchapter allocation shall follow the same
proportional distribution principle.

### 6.4 Material Weighting

When both categories are present:

- Theory receives 20% of the parent allocation.
- Practical receives 80% of the parent allocation.

Materials within their respective categories
share the allocated weight.

Theory-only branches receive their entire
parent allocation.

Practical-only and empty branch behaviour
requires final approval.

### 6.5 Recalculation

Readiness shall be recalculated when:

- Repetitions change.
- Materials are added or removed.
- Chapters are added or removed.
- Importance ratings change.
- Mock examinations are added or removed.
- Additional preparation changes.

Previously earned XP shall remain separate
from recalculated readiness.

## 7. Mock Examinations

The user shall be able to manually add and
manage mock examinations.

Each mock examination supports four rounds:

1. Familiarization and normal practice.
2. Independent timed attempt.
3. Timed repetition and performance comparison.
4. Final timed examination simulation.

The user shall be able to record:

- Maximum available points
- Achieved points
- Allowed examination duration
- Actual completion time

An integrated examination timer is outside
the V0.1 scope.

Exact performance adjustment and evidence
weighting formulas require approval.

## 8. Additional Preparation

The user shall be able to add optional
preparation outside the regular chapter structure.

Examples:

- Textbook exercises
- Additional worksheets
- External learning resources
- Extra practice

Additional preparation contributes immediately
when progress is recorded.

It may contribute a maximum of 10 additional
readiness percentage points.

Maximum total readiness: 110%.

The exact bonus allocation formula requires
approval before implementation.

## 9. Grade Estimation

The application shall display a single
estimated German examination grade once
the approved visibility conditions are met.

The user shall be able to configure:

- Minimum passing score
- Score required for grade 1.0

An editable approximate default grading
scale shall be available.

Grade estimation shall consider:

- Preparation evidence
- Mock examination performance
- Subject difficulty

Examination proximity shall not directly
determine the estimated grade.

The following require approval:

- Final grade calculation formula
- Difficulty adjustment
- Default grading thresholds
- Grade visibility conditions

The estimated grade shall not be presented
as a guarantee of actual examination results.

## 10. Examination Information

Examination information shall be optional
and editable.

Countdown formatting:

- 10 or more days: days
- Less than 10 days: days and hours
- Less than 24 hours: hours and minutes

Subjects without an examination date are
considered unscheduled.

Date-only and past-examination countdown
behaviour requires approval.

## 11. XP and Completion History

XP shall be stored internally.

Conversion rate:

22 XP = 1 readiness percentage point.

XP history and current readiness shall be
maintained separately.

Structural changes must not automatically
erase previously earned XP.

Completion timestamps shall be stored.

Advanced XP visualization and streak tracking
are postponed.

The XP treatment of undone repetitions and
repeated completion after undo requires
final approval.

## 12. User Interface

The application shall provide:

- A clean and minimalist interface
- Left sidebar navigation
- Vertical subject cards
- Circular readiness indicators
- Dedicated subject creation page
- Dedicated subject editing page
- Dedicated learning path editor
- Vertical learning path
- Expandable chapter content
- Custom subject icons and colours
- Light and dark appearance
- Resizable desktop window

System appearance shall be used by default,
with a manual override available.

Readiness shall remain the primary visual
indicator.

Avoid unnecessary clutter, intrusive rewards
and forced learning sequences.

## 13. Data Persistence

All application data shall be stored locally
using an SQLite database.

Data must survive:

- Application closure
- Application restart
- Computer restart
- Application updates

Persisted data shall include:

- Subjects
- Chapters and subchapters
- Study materials
- Repetition levels
- Importance ratings
- Mock examination results
- Additional preparation
- Examination information
- Grading thresholds
- Completion timestamps
- XP history
- Appearance preferences

Database access shall be handled by Python.

The database shall be stored separately
from the application installation files.

Application updates must not overwrite
existing user data.

Saving failures must be reported clearly.

## 14. Features Outside V0.1

Do not implement:

- AI assistant
- AI-generated study plans
- Advanced streak tracking
- Weekly XP graphs
- Motivational notifications
- Mascot
- Friends and competitions
- Full examination attempt history
- Advanced subject archiving
- Preparation outlook predictions
- Integrated mock examination timer
- Cloud synchronization
- User accounts
- Native desktop widgets
- Mobile applications

## 15. Acceptance Conditions

V0.1 is functional when:

- Subjects can be created, edited and deleted.
- Learning paths can be constructed and edited.
- Repetitions can be recorded and undone.
- Readiness follows approved calculation rules.
- Readiness updates correctly after edits.
- Examination information can be managed.
- Mock examination results can be recorded.
- Data persists after application restart.
- Light and dark appearance work correctly.
- Implemented calculation rules pass tests.
- The application runs in its own desktop window.
- The packaged application operates offline.

Unresolved requirements must be approved
before their functionality is implemented.
