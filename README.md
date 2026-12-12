# Anushka Jadhav — Personal Portfolio

A responsive personal portfolio built with HTML, CSS and JavaScript, with a Node.js/Express backend and MySQL contact-message storage.

## Included
- Responsive portfolio with About, Skills, Projects, Experience, Research and Contact sections.
- Mobile navigation and contact form.
- Express API: `GET /api/health` and `POST /api/contact`.
- MySQL table for saving contact messages.
- LinkedIn profile: https://www.linkedin.com/in/anushka-jadhav-066882348/

## Requirements
Install:
1. Node.js (LTS): https://nodejs.org/
2. MySQL Community Server: https://dev.mysql.com/downloads/mysql/
3. Visual Studio Code (optional): https://code.visualstudio.com/

## Run on Windows (beginner steps)

### 1. Extract and open
- Download and extract the ZIP.
- Open VS Code.
- Select **File → Open Folder** and choose the extracted `Anushka-Jadhav-Portfolio` folder.
- In VS Code, select **Terminal → New Terminal**.

### 2. Install project packages
Run:
```powershell
npm install
```

### 3. Create the database
- Open MySQL Workbench and connect to your local MySQL server.
- Open `database.sql`.
- Click the lightning-bolt Execute button.
- This creates the `anushka_portfolio` database and `contact_messages` table.

### 4. Add your database settings
- In the project root, make a copy of `.env.example`.
- Rename the copy to `.env` (exactly `.env`, not `.env.txt`).
- Open `.env` and enter your MySQL username and password.
- Example:
```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_actual_mysql_password
DB_NAME=anushka_portfolio
```
Do not share your `.env` file or upload it to GitHub.

### 5. Start the website
Run:
```powershell
npm run dev
```
Open this address in Chrome:
http://localhost:3000

Keep the terminal running while you use the website.

### 6. Test the backend
Open:
http://localhost:3000/api/health

Expected when MySQL is configured:
```json
{"status":"ok","database":"connected"}
```
Submit a test message through the Contact form. In MySQL Workbench, check:
```sql
USE anushka_portfolio;
SELECT * FROM contact_messages ORDER BY created_at DESC;
```

## Before submitting / publishing
1. The LinkedIn profile link is already added in `public/index.html`; verify it opens the correct profile.
2. Add a professional email only if you want it publicly displayed. The contact form does not display or require your personal email.
3. Replace project-profile links with each exact repository URL when those repositories are available.
4. Check that every statement accurately reflects your own contribution. The Thiranex internship is shown as current/project-based, not completed.
5. Test the site on mobile and desktop.
6. Deploy the Node app to a host that supports Node.js and connect a hosted MySQL database. A static-only host such as basic GitHub Pages will not run the Express API.

## Project structure
```text
Anushka-Jadhav-Portfolio/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── .env.example
├── .gitignore
├── database.sql
├── package.json
├── README.md
└── server.js
```

## Important notes
- The contact form saves messages to MySQL; it does not send email notifications.
- The website is a starter deliverable and must be run and tested with your own MySQL credentials before claiming the database integration is working.
- Never commit `.env`, passwords, API keys or private personal information.
