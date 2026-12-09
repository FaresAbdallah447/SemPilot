
# SemPilot — Design Specification

Version: 0.1
Architecture: Python desktop application

## 1. Approved Technology Stack

- Python 3.13
- pywebview
- HTML5
- CSS3
- Vanilla JavaScript
- SQLite
- Python sqlite3 module
- Python venv
- pytest
- PyInstaller
- Git

Python handles application logic, calculations,
validation and database operations.

HTML, CSS and JavaScript handle the interface.

pywebview provides the desktop application
window and JavaScript-Python communication.

SQLite provides permanent local storage.

PyInstaller packages the application for macOS.

No external server, cloud service, separate
database installation or paid API is required.

## 2. Design Principles

SemPilot shall be:

- Minimalist but visually engaging.
- Calm, friendly and lightly gamified.
- Inspired by Duolingo's vertical learning paths.
- Easy to understand without a tutorial.
- Focused on exam preparation.
- Designed for desktop use.

Do not copy Duolingo branding or assets.

Readiness is the main visual priority.

XP remains secondary and is stored internally.

## 3. Application Architecture

The architecture consists of four layers:

### Presentation Layer

HTML, CSS and JavaScript.

Responsibilities:

- Rendering application views
- Displaying readiness
- Handling user interactions
- Navigation
- Forms
- Appearance

### Communication Layer

pywebview JavaScript-Python bridge.

Responsibilities:

- Sending user requests to Python
- Receiving structured responses
- Communicating errors
- Connecting the interface to application logic

### Application Layer

Python.

Responsibilities:

- Domain models
- Subject management
- Learning path management
- Readiness calculations
- Mock examination management
- Grade estimation
- XP management
- Validation

### Persistence Layer

SQLite accessed through Python sqlite3.

Responsibilities:

- Database initialization
- Data storage and retrieval
- Database transactions
- Schema versioning
- Data integrity

Business logic must not be duplicated
in JavaScript.

JavaScript displays the results calculated
by Python.

## 4. Project Structure

SemPilot/
  .kiro/
    specs/
      sempilot/
        requirements.md
        design.md
        tasks.md
    steering/
      development-rules.md
  .venv/
  src/
    sempilot/
      __init__.py
      application.py
      models/
        __init__.py
        subject.py
        chapter.py
        study_material.py
        mock_exam.py
        xp_event.py
      services/
        __init__.py
        subject_service.py
        learning_path_service.py
        readiness_service.py
        grade_service.py
        xp_service.py
        exam_service.py
      database/
        __init__.py
        connection.py
        schema.py
        repositories.py
        migrations/
      bridge/
        __init__.py
        api.py
      utils/
        __init__.py
        validation.py
        date_utils.py
  frontend/
    index.html
    styles/
      variables.css
      layout.css
      components.css
      themes.css
    scripts/
      app.js
      api.js
      navigation.js
      views/
        dashboard.js
        subject_form.js
        subject_workspace.js
        learning_path_editor.js
        settings.js
    assets/
  tests/
  main.py
  requirements.txt
  requirements-dev.txt
  README.md
  .gitignore

This structure is the initial technical design.

Avoid creating unnecessary empty modules
before their implementation is required.

All source code shall remain inside the
existing SemPilot workspace.

The runtime SQLite database shall be stored
in the operating system's application data
directory, not the source-code directory.

## 5. Visual Identity

### Brand Colours

Forest Green: #285C40
Sage Green: #88B99A
Cream: #F5F6F2
Charcoal: #141916
Amber: #E5A34D
Bonus Purple: #9473B4

Subject-specific colours remain independent
of the main brand palette.

### Typography

- Clean sans-serif typography
- Clear visual hierarchy
- Comfortable spacing
- Consistent font sizes
- Prominent readiness percentages

### Components

- Rounded subject cards
- Circular progress indicators
- Accessible buttons
- Consistent icons
- Subtle borders
- Clear interaction states

Complex animations are postponed.

## 6. Application Layout

### 6.1 Desktop Window

The application shall open in a dedicated,
resizable desktop window.

Use the SemPilot application name.

The operating system shall provide standard
window management controls.

Bundle all required interface assets locally.

Do not load remote fonts, scripts or other
assets required for offline functionality.

### 6.2 Sidebar

The left sidebar shall contain:

- SemPilot branding
- Subjects
- Settings

Future destinations:

- Activity
- Archive

Unimplemented destinations shall be hidden
or clearly disabled.

### 6.3 Subject Dashboard

The dashboard shall contain:

- Your subjects heading
- Add subject button
- Vertical list of subject cards

Each card contains:

- Circular readiness indicator
- Subject name
- Subject icon
- Subject colour
- Examination countdown, when configured
- Estimated grade, when available
- Navigation affordance

The entire card shall open the corresponding
subject workspace.

The initial dashboard contains no subjects.

Display a friendly empty state and a clear
Add Subject action.

### 6.4 Subject Creation and Editing

Use dedicated pages rather than large modals.

Include fields for:

- Subject name
- ECTS credits
- Difficulty
- Colour
- Icon
- Optional examination information
- Grading thresholds

Provide Save and Cancel actions.

Validate all inputs before saving.

### 6.5 Subject Workspace

The workspace shall contain:

- Back navigation
- Subject name
- Prominent readiness indicator
- Edit Path button
- Vertical learning path

The learning path shall display:

1. Regular chapters
2. Mock examinations
3. Additional preparation
4. Final examination information

Chapters shall be expandable.

Expanded chapters shall display materials
or subchapters.

All chapters remain accessible.

### 6.6 Repetition Controls

Each study material shall have a repetition
control with five possible states:

- Level 0: 0%
- Level 1: 55%
- Level 2: 70%
- Level 3: 85%
- Level 4: 100%

Left-click advances the level.

Right-click decreases the level.

Suppress the context menu on repetition
controls.

Completed materials shall not reset
automatically.

Provide keyboard-accessible alternatives.

### 6.7 Learning Path Editor

Use a dedicated editing page.

Provide controls for:

- Adding and removing chapters
- Adding and removing subchapters
- Renaming items
- Rearranging items
- Changing importance ratings
- Managing study materials
- Managing mock examinations
- Managing additional preparation

Enforce the valid chapter hierarchy.

Provide Save and Cancel actions.

### 6.8 Mock Examination Interface

Each mock examination shall display:

- Name
- Repetition level
- Maximum points
- Achieved points
- Allowed duration
- Actual completion time

Use manual result-entry controls.

Do not implement an integrated timer.

### 6.9 Final Examination Section

Display:

- Examination countdown
- Date and time
- Duration
- Room
- Examination instructions

Full examination attempt management is
outside V0.1.

## 7. Appearance System

Support:

- System appearance
- Light appearance
- Dark appearance

System appearance is the default.

Use CSS custom properties to manage themes.

Store the selected preference in SQLite.

All screens must remain readable in both
light and dark appearance.

## 8. Domain Models

### Subject

- id
- name
- ects
- difficulty
- colour
- icon
- exam_information
- grading_thresholds
- created_at
- updated_at

### Chapter

- id
- subject_id
- name
- importance
- position

A chapter may contain direct materials
or subchapters, but not both.

### Subchapter

- id
- chapter_id
- name
- importance
- position

### StudyMaterial

- id
- chapter_id or subchapter_id
- name
- type
- repetition_level
- position

Allowed material types:

- theory
- practical

Allowed repetition levels:

- 0
- 1
- 2
- 3
- 4

### CompletionEvent

- id
- material_id
- previous_level
- new_level
- timestamp

### MockExam

- id
- subject_id
- name
- repetition_level
- position

### MockExamResult

- id
- mock_exam_id
- repetition_level
- maximum_points
- achieved_points
- allowed_duration
- actual_duration
- recorded_at

### AdditionalPreparation

- id
- subject_id
- name
- progress
- position

Exact progress calculation requires approval.

### ExamInformation

- subject_id
- date
- start_time
- duration
- room
- instructions

### GradingThresholds

- subject_id
- passing_score
- highest_grade_score

### XPEvent

- id
- subject_id
- material_id
- xp_amount
- timestamp

### ApplicationSettings

- appearance_preference
- schema_version

Use stable unique identifiers.

Use consistent serializable date formats.

## 9. Database Design

Use SQLite through Python's built-in
sqlite3 module.

The database shall be stored under:

~/Library/Application Support/SemPilot/

Database filename:

sempilot.db

Provide tables for:

- subjects
- chapters
- subchapters
- study_materials
- completion_events
- mock_exams
- mock_exam_results
- additional_preparation
- exam_information
- grading_thresholds
- xp_events
- application_settings

Database requirements:

- Enable foreign key constraints.
- Use parameterized SQL statements.
- Use transactions for related changes.
- Enforce appropriate value constraints.
- Handle database errors explicitly.
- Maintain a schema version.
- Preserve data during application updates.
- Never silently overwrite corrupted data.

Only one valid parent relationship shall
exist for each regular study material.

Use database constraints and Python
validation to enforce the hierarchy.

Repositories shall handle persistence.

Services shall handle business logic.

Frontend code must not access the database
directly.

## 10. JavaScript-Python Communication

Expose a limited application API through
the pywebview bridge.

Proposed operations:

- get_subjects
- get_subject
- create_subject
- update_subject
- delete_subject
- get_learning_path
- save_learning_path
- increase_repetition
- decrease_repetition
- get_readiness
- save_mock_result
- get_settings
- update_settings

Only implement operations needed for the
currently approved task.

Frontend calls shall wait for the pywebview
bridge to become available.

Responses shall use consistent structures
for success, returned data and errors.

Validate all incoming requests in Python.

Do not expose unrestricted file access,
database execution or shell commands
through the bridge.

## 11. Readiness Engine

All readiness calculations shall be
implemented in Python.

### 11.1 Repetition Factors

Level 0 = 0.00
Level 1 = 0.55
Level 2 = 0.70
Level 3 = 0.85
Level 4 = 1.00

### 11.2 Mock Examination Allocation

0 mock exams: 0%
1 mock exam: 30%
2 mock exams: 34%
3 mock exams: 37%
4 or more: 40%

Chapter allocation =
100% - Mock examination allocation

### 11.3 Chapter Allocation

Chapter weight =
Chapter allocation *
(Chapter importance / Total chapter importance)

Apply the same proportional distribution
within chapters containing subchapters.

### 11.4 Material Allocation

When both material categories exist:

Theory pool = Parent allocation * 0.20

Practical pool = Parent allocation * 0.80

Materials within each category share their
category allocation.

Material contribution =
Material weight * Repetition factor

Theory-only branches receive the entire
parent allocation.

Practical-only and empty branch behaviour
requires approval.

### 11.5 Calculation Example

Four mock examinations are configured.

One chapter contains one theory material
and one practical material.

Allocations:

- Mock examinations: 40%
- Theory: 12%
- Practical: 48%

Theory repetition level: 2

Practical repetition level: 3

Theory contribution = 12 * 0.70 = 8.4

Practical contribution = 48 * 0.85 = 40.8

Chapter contribution = 49.2 percentage points.

### 11.6 Final Readiness

Total readiness =
Chapter contribution
+ Mock examination contribution
+ Additional preparation contribution

Maximum core readiness: 100%.

Maximum bonus readiness: 10%.

Maximum total readiness: 110%.

Maintain internal calculation precision.

Round only for display.

Mock examination performance modifiers
and bonus allocation require approval.

## 12. Grade Estimation

Create a separate Python GradeService.

The eventual grade estimate shall use:

- Approved grading thresholds
- Preparation evidence
- Mock examination performance
- Subject difficulty

Do not invent a grade estimation formula.

Implement only after the remaining
grade estimation decisions are approved.

## 13. XP Architecture

Create a separate Python XPService.

Store XP events separately from readiness.

Conversion rate:

22 XP per readiness percentage point.

Structural edits must not automatically
erase historical XP.

Final XP award, undo and re-completion
policies require approval.

## 14. Validation and Error Handling

Validate:

- Required names
- ECTS input
- Importance ratings from 1 to 5
- Difficulty ratings from 1 to 5
- Repetition levels from 0 to 4
- Examination dates and durations
- Mock examination scores
- Grading thresholds
- Chapter hierarchy
- Database operations

Require confirmation before destructive
user actions.

Provide clear error messages.

Do not discard unsaved changes without
warning.

Do not report successful changes until
the corresponding database operation
has completed successfully.

## 15. Code Quality

- Use Python type hints.
- Use meaningful identifiers.
- Use object-oriented design where appropriate.
- Follow the single responsibility principle.
- Separate UI, services and persistence.
- Avoid duplicated logic.
- Prefer small, testable functions.
- Avoid unnecessary abstractions.
- Avoid unnecessary dependencies.
- Keep secrets and personal data out of Git.

Use a Python virtual environment for
project-specific dependencies.

Record tested dependencies in the appropriate
requirements files.

Exclude the virtual environment, build output,
runtime database and caches from Git.

## 16. Testing Strategy

Use pytest for automated Python tests.

Test:

- Repetition factors
- Repetition boundaries
- Chapter importance weighting
- Subchapter importance weighting
- Theory and practical weighting
- Dynamic mock examination allocation
- Approved additional preparation calculations
- Readiness recalculation
- Maximum readiness limits
- Input validation
- Database operations
- Data persistence
- API responses
- Approved grade calculations

Use temporary test databases.

Tests must never modify the real user database.

Perform manual desktop interface tests for:

- Subject creation and editing
- Learning path editing
- Repetition controls
- Navigation
- Appearance
- Window resizing
- Examination countdown
- Application restart persistence

## 17. Desktop Packaging

Use PyInstaller to produce a standalone
macOS application bundle.

The packaged application shall include:

- Python runtime
- Required Python dependencies
- HTML files
- CSS files
- JavaScript files
- Local interface assets
- Application icon

The application shall run without requiring
a separately installed Python interpreter.

Target macOS Apple Silicon first.

Test the packaged application independently
from the development environment.

The runtime SQLite database must remain
outside the application bundle.

Public distribution, code signing and
notarization are separate future concerns.

## 18. Future Compatibility

Keep the architecture suitable for:

- AI-assisted study guidance
- AWS Bedrock integration
- Local LLM integration
- Cloud synchronization
- Windows packaging
- Mobile or web interfaces

Do not implement these features in V0.1.

## 19. Unresolved Product Decisions

Obtain explicit owner approval for:

- Practical-only chapter allocation
- Empty chapter behaviour
- Mock examination performance adjustment
- Mock examination evidence weighting
- Additional preparation allocation
- Grade estimation formula
- Grade visibility conditions
- Difficulty adjustment
- Default grading thresholds
- XP undo and re-completion policy
- Date-only countdown behaviour
- Past-examination countdown behaviour

Do not silently invent solutions.
