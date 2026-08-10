# Notes Application

A responsive digital notebook built for the take-home mini project.

## Requirements covered

| Requirement | Implementation |
|---|---|
| Create new notes | New Note button + note form |
| Display all saved notes | Notes grid on the main page |
| Edit existing notes | Edit button on every note |
| Delete notes | Delete button with confirmation |
| Search by title or keyword | Live search field checks title and content |
| Store using Local Storage | Browser `localStorage` with JSON |
| Responsive interface | CSS media queries for desktop, tablet and mobile |
| Prevent saving empty notes | Form validation before Local Storage write |

## Technologies

- HTML5
- CSS3
- JavaScript
- Browser Local Storage
- Node.js
- Express

## Installation

1. Install Node.js.
2. Open a terminal in this project folder.
3. Run:

```bash
npm install
npm start
```

4. Open `http://localhost:3000`.

## Suggested Git workflow

```bash
git init
git add .
git commit -m "Initial Notes Application"
git branch -M main
```

Create an empty GitHub repository, then connect it:

```bash
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

## Testing checklist

1. Click **New Note**.
2. Try saving with both fields empty — it must be rejected.
3. Enter a title and content — it must save.
4. Refresh the browser — the note must still exist.
5. Create several notes — all should appear.
6. Search for a word in a title — matching notes should appear.
7. Search for a word in content — matching notes should appear.
8. Edit a note — the updated text should appear.
9. Delete a note — confirm deletion and verify it disappears.
10. Resize the browser or test on a phone — layout should remain usable.
11. Close and reopen the browser — saved notes should remain because Local Storage is used.

## Marking evidence

For your submission, take screenshots showing:

- Main notes dashboard with multiple saved notes.
- Create-note form.
- Validation message when attempting to save an empty note.
- Search results.
- Edit operation.
- Delete confirmation.
- Browser Application/Storage tab showing Local Storage.
- Responsive/mobile view.
- GitHub repository and commit history.

## Important

Local Storage belongs to the browser/device. It is not a server database, so notes created in one browser/device will not automatically appear on another device.
