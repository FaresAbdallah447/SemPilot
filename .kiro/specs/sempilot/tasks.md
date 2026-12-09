
# SemPilot — Implementation Tasks

Version: 0.1
Platform: Python desktop application

## Development Rules

- Follow requirements.md and design.md.
- Execute one approved task at a time.
- Do not execute every task automatically.
- Ask for approval before resolving open decisions.
- Do not modify approved specifications without consent.
- Explain important technical decisions.
- Test each feature before proceeding.
- Fix errors before adding functionality.
- Avoid unnecessary dependencies.
- Keep source files inside the existing workspace.
- Do not publish or deploy without permission.

## Phase 1 — Development Environment

- [x] 1. Verify prerequisites
  - [x] Verify Python 3.13.
  - [x] Verify pip.
  - [x] Verify Python SQLite support.
  - [x] Verify Git.
  - [x] Verify macOS development environment.
  - [x] Report any missing requirements.

- [x] 2. Initialize the Python project
  - [x] Inspect the existing workspace.
  - [x] Preserve all specification files.
  - [x] Create a Python virtual environment.
  - [x] Install pywebview.
  - [x] Create requirements.txt.
  - [x] Create requirements-dev.txt.
  - [x] Create .gitignore.
  - [x] Initialize Git if needed.
  - [x] Create the necessary initial project structure.

- [x] 3. Verify desktop compatibility
  - [x] Create main.py.
  - [x] Create a minimal HTML interface.
  - [x] Open a pywebview desktop window.
  - [x] Verify JavaScript-Python communication.
  - [x] Verify the application closes correctly.
  - [x] Explain how to launch the application.
  - [x] Obtain owner approval before continuing.

## Phase 2 — Visual Foundation

- [x] 4. Establish the visual system
  - [x] Define CSS colour variables.
  - [x] Define typography and spacing.
  - [x] Create reusable button styles.
  - [x] Create reusable card styles.
  - [x] Implement light appearance.
  - [x] Implement dark appearance.
  - [x] Implement system appearance.
  - [x] Implement sidebar layout.
  - [x] Implement main content layout.
  - [x] Verify window resizing.
  - [x] Preview the desktop application.
  - [x] Obtain visual approval.

- [-] 5. Build the dashboard prototype
  - [ ] Create dashboard navigation.
  - [ ] Create the empty subject state.
  - [ ] Create the Add Subject button.
  - [ ] Create the subject card component.
  - [ ] Create circular readiness indicators.
  - [ ] Preview the interface.
  - [ ] Obtain owner approval.

## Phase 3 — Data and Persistence

- [ ] 6. Implement domain models
  - [ ] Implement Subject.
  - [ ] Implement Chapter.
  - [ ] Implement Subchapter.
  - [ ] Implement StudyMaterial.
  - [ ] Implement CompletionEvent.
  - [ ] Implement stable unique identifiers.
  - [ ] Implement model validation.

- [ ] 7. Implement SQLite persistence
  - [ ] Create database connection module.
  - [ ] Create application data directory.
  - [ ] Define initial database schema.
  - [ ] Enable foreign key constraints.
  - [ ] Implement schema versioning.
  - [ ] Implement repository operations.
  - [ ] Implement transactions.
  - [ ] Implement database error handling.
  - [ ] Create temporary test databases.
  - [ ] Test persistence and restoration.

- [ ] 8. Implement the application bridge
  - [ ] Create the Python API layer.
  - [ ] Create the JavaScript API wrapper.
  - [ ] Handle bridge initialization.
  - [ ] Define success and error responses.
  - [ ] Validate incoming requests.
  - [ ] Test communication between layers.

## Phase 4 — Subject Management

- [ ] 9. Implement subject management
  - [ ] Implement subject repository operations.
  - [ ] Implement SubjectService.
  - [ ] Implement subject creation page.
  - [ ] Implement subject editing page.
  - [ ] Implement input validation.
  - [ ] Implement custom colours.
  - [ ] Implement custom icons.
  - [ ] Implement difficulty selection.
  - [ ] Implement ECTS input.
  - [ ] Implement subject deletion.
  - [ ] Add deletion confirmation.
  - [ ] Connect the dashboard to real data.
  - [ ] Test subject creation, editing and deletion.
  - [ ] Verify persistence after restart.

## Phase 5 — Learning Path

- [ ] 10. Implement subject workspace
  - [ ] Implement subject header.
  - [ ] Implement readiness display.
  - [ ] Implement vertical learning path.
  - [ ] Implement chapter expansion.
  - [ ] Implement subchapter display.
  - [ ] Implement Edit Path navigation.
  - [ ] Preview the subject workspace.

- [ ] 11. Implement learning path editor
  - [ ] Implement chapter management.
  - [ ] Implement subchapter management.
  - [ ] Implement material management.
  - [ ] Implement rearrangement.
  - [ ] Implement importance ratings.
  - [ ] Implement theory and practical categories.
  - [ ] Enforce valid chapter hierarchy.
  - [ ] Implement Save and Cancel.
  - [ ] Connect editing operations to SQLite.
  - [ ] Test editing and persistence.

## Phase 6 — Repetition and Readiness

- [ ] 12. Implement repetition controls
  - [ ] Implement levels zero through four.
  - [ ] Implement left-click advancement.
  - [ ] Implement right-click undo.
  - [ ] Prevent invalid repetition levels.
  - [ ] Prevent automatic resetting.
  - [ ] Record completion timestamps.
  - [ ] Implement keyboard alternatives.
  - [ ] Persist repetition changes.
  - [ ] Test repetition boundaries.

- [ ] 13. Implement the readiness engine
  - [ ] Create Python ReadinessService.
  - [ ] Implement repetition factors.
  - [ ] Implement dynamic mock examination allocation.
  - [ ] Implement chapter importance weighting.
  - [ ] Implement subchapter importance weighting.
  - [ ] Implement theory and practical weighting.
  - [ ] Implement theory-only allocation.
  - [ ] Resolve practical-only branch behaviour.
  - [ ] Resolve empty branch behaviour.
  - [ ] Implement approved edge cases.
  - [ ] Connect calculations to the frontend.
  - [ ] Recalculate readiness after edits.
  - [ ] Create automated calculation tests.

## Challenge Milestone

The first working feature shall be the
exam-readiness tracker.

- [ ] Verify subject creation and management.
- [ ] Verify learning path management.
- [ ] Verify repetition progression.
- [ ] Verify weighted readiness calculations.
- [ ] Verify local database persistence.
- [ ] Verify the desktop application workflow.
- [ ] Record actual test results.
- [ ] Obtain owner approval.

Do not delay the challenge milestone
for unresolved optional calculations.

## Phase 7 — Initial Desktop Packaging

- [ ] 14. Package the working prototype
  - [ ] Install PyInstaller in the virtual environment.
  - [ ] Configure packaging.
  - [ ] Include all frontend assets.
  - [ ] Generate a macOS application bundle.
  - [ ] Launch the packaged application.
  - [ ] Verify offline operation.
  - [ ] Verify database location.
  - [ ] Verify persistence after restart.
  - [ ] Document launch instructions.

## Phase 8 — Examination Features

- [ ] 15. Implement examination information
  - [ ] Implement examination data model.
  - [ ] Implement database persistence.
  - [ ] Add examination date.
  - [ ] Add examination start time.
  - [ ] Add examination duration.
  - [ ] Add examination room.
  - [ ] Add examination instructions.
  - [ ] Implement countdown formatting.
  - [ ] Resolve date-only behaviour.
  - [ ] Resolve past-examination behaviour.
  - [ ] Test countdown calculations.

- [ ] 16. Implement mock examinations
  - [ ] Implement mock examination data model.
  - [ ] Implement mock examination result model.
  - [ ] Implement database tables.
  - [ ] Implement mock examination management.
  - [ ] Implement four preparation rounds.
  - [ ] Implement manual result entry.
  - [ ] Validate points and durations.
  - [ ] Persist examination results.
  - [ ] Resolve performance adjustment formula.
  - [ ] Resolve evidence weighting formula.
  - [ ] Implement approved calculations.
  - [ ] Test mock examination behaviour.

## Phase 9 — Additional Preparation and XP

- [ ] 17. Implement additional preparation
  - [ ] Implement data model and persistence.
  - [ ] Add optional preparation materials.
  - [ ] Implement material management.
  - [ ] Resolve bonus allocation formula.
  - [ ] Implement approved bonus calculations.
  - [ ] Enforce maximum 10% bonus.
  - [ ] Enforce maximum 110% total readiness.
  - [ ] Test bonus calculations.

- [ ] 18. Implement internal XP tracking
  - [ ] Implement XP event data model.
  - [ ] Create XPService.
  - [ ] Implement XP event persistence.
  - [ ] Confirm XP award policy.
  - [ ] Confirm undo and re-completion policy.
  - [ ] Implement approved XP calculations.
  - [ ] Preserve XP history after structural edits.
  - [ ] Test XP history preservation.

## Phase 10 — Grade Estimation

- [ ] 19. Define the grade estimation model
  - [ ] Resolve final grade formula.
  - [ ] Resolve difficulty adjustment.
  - [ ] Resolve grade visibility conditions.
  - [ ] Confirm default grading thresholds.
  - [ ] Obtain explicit owner approval.

- [ ] 20. Implement grade estimation
  - [ ] Create GradeService.
  - [ ] Implement editable grading thresholds.
  - [ ] Persist grading thresholds.
  - [ ] Implement approved calculation.
  - [ ] Display the estimated grade.
  - [ ] Test grading boundaries.
  - [ ] Test insufficient evidence handling.

## Phase 11 — Quality Assurance

- [ ] 21. Review the user interface
  - [ ] Review layout consistency.
  - [ ] Review typography.
  - [ ] Review spacing.
  - [ ] Review light appearance.
  - [ ] Review dark appearance.
  - [ ] Review empty states.
  - [ ] Review accessibility.
  - [ ] Review window resizing.
  - [ ] Remove unfinished or unnecessary elements.

- [ ] 22. Perform comprehensive testing
  - [ ] Install pytest if not already installed.
  - [ ] Run all automated tests.
  - [ ] Test subject operations.
  - [ ] Test learning path operations.
  - [ ] Test repetition boundaries.
  - [ ] Test readiness recalculation.
  - [ ] Test approved weighting rules.
  - [ ] Test database integrity.
  - [ ] Test persistence.
  - [ ] Test navigation.
  - [ ] Test invalid inputs.
  - [ ] Review application errors.
  - [ ] Fix discovered defects.

## Phase 12 — Final Desktop Build

- [ ] 23. Finalize desktop packaging
  - [ ] Configure SemPilot application branding.
  - [ ] Configure application icon.
  - [ ] Produce the final Apple Silicon build.
  - [ ] Generate SemPilot.app.
  - [ ] Verify independent application launch.
  - [ ] Verify offline functionality.
  - [ ] Verify database persistence.
  - [ ] Verify application restart.
  - [ ] Document known packaging limitations.

## Phase 13 — Documentation and Submission

- [ ] 24. Prepare project documentation
  - [ ] Explain the student problem.
  - [ ] Explain the proposed solution.
  - [ ] Document implemented features.
  - [ ] Document the architecture.
  - [ ] Document calculation rules.
  - [ ] Document setup instructions.
  - [ ] Document known limitations.
  - [ ] Document actual test results.

- [ ] 25. Prepare the Kiro challenge submission
  - [ ] Identify the completed working feature.
  - [ ] Review the final specifications.
  - [ ] Prepare application screenshots.
  - [ ] Prepare a short demonstration.
  - [ ] Prepare a submission PDF if needed.
  - [ ] Verify challenge submission requirements.
  - [ ] Remove private information.
  - [ ] Obtain owner approval before submission.

## Execution Priority

Complete the working exam-readiness tracker
before expanding optional functionality.

Prioritize a working challenge submission.

If necessary, submit the verified desktop
prototype before completing all V0.1 features.

Never claim that unimplemented functionality
has been completed.
