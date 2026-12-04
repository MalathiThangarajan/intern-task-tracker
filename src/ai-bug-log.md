# UI Development — AI Bug & Iteration Log

## Bug 1: Form Submission Refreshed the Entire Page
* **Context:** Testing the add-task form by clicking "Add Task" in `App.jsx`.
* **Error / Issue Observed:** Clicking submit caused the browser to reload and wipe out newly added mock tasks.
* **Prompt Sent to AI:** "When I submit my React add-task form, the browser reloads and resets my tasks state. Here is my `handleAddTask` function: [code]. How do I fix this?"
* **AI Fix Applied:** Added `e.preventDefault()` at the top of `handleAddTask` to stop the default HTML form reload behavior.

## Bug 2: Blank Tasks Could Be Added to the List
* **Context:** Clicking "Add Task" while the title input box was empty or contained only spaces.
* **Error / Issue Observed:** Empty cards with status badges were added to the task list.
* **Prompt Sent to AI:** "Users can submit empty tasks with just spaces in my React form. Update `handleAddTask` to block blank titles."
* **AI Fix Applied:** Added `if (!title.trim()) return;` validation before creating the new task object and used `title.trim()` when saving.

## Bug 3: Status Badge Color Did Not Render for "In Progress"
* **Context:** Rendering status badges dynamically from a `badgeColors` object in `App.jsx`.
* **Error / Issue Observed:** Console warning / missing background style because the key was written as `InProgress` instead of `'In Progress'`.
* **Prompt Sent to AI:** "My `badgeColors[task.status]` style is undefined when `task.status` is `'In Progress'`. Here is my object: [code]."
* **AI Fix Applied:** Quoted the object key as `'In Progress'` in `badgeColors` so it matches the exact string value from the dropdown.
