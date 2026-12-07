# The Fount of Knowledge and Wisdom: GCSE Sociology

A free revision site for AQA GCSE Sociology: flashcards, quizzes, 12-mark practice, exam skills, mock papers and arcade games, covering key concepts, theories, research methods, families, education, crime and deviance, and social stratification.

It's a static site with no build step and no accounts. Progress is saved in each student's browser.

- `index.html`: the page and core app.
- `content.js`: question cards. `content-extra.js`: exam-skills material.
- `extras.js`: arcade games, escape rooms, Rare Find, 12-mark practice, mock papers and parent mode.
- After editing any of those three `.js` files, run `python3 tools/stamp-content.py` so browsers fetch the new copy.

- **Year groups:** `SCHEDULE` in `index.html` sets when each topic joins Year 10's games (Stratification is Year 11 only).
- **Teachers:** `TEACHER_NAMES` in `index.html` lists the teachers students pick when sending a progress report.

- **Exam countdown:** add dates to `EXAMS` in `index.html`.
- **Mock-topic mode:** set `MOCK_END` in `index.html` to your mock date.
- **Parent guide:** `guide.html`.
