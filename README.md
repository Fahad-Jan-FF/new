# Smart College Management System

A Windows desktop CMS starter built with Electron, HTML/CSS/JavaScript, Node.js/Express and MySQL.

## Included in this delivery

- Electron desktop shell for Windows
- Express API server
- MySQL schema for the core college modules
- Login with bcrypt password hashing and JWT sessions
- Role field on accounts and authorization middleware foundation
- Admin dashboard with live database counts
- Generic create/read/update/delete screens for 24 operational data modules
- Audit log entries for data changes
- AI assistant placeholder endpoint (no third-party data is transmitted)
- Electron Builder Windows installer configuration

## Important scope and production notes

This is a runnable first release foundation, not a fully audited production ERP. The modules have working generic record management, but advanced workflows such as biometric attendance, payment gateway reconciliation, parent/student self-service authorization, payroll calculations, transcript rules, timetable conflict solving, SMS delivery, and live AI provider integration require institution-specific rules and additional implementation/testing. Do not use it for real student records until security review, backups, access controls and local legal/privacy requirements have been addressed.

The generic data API is currently available to authenticated users. Before production deployment, implement per-role/per-record authorization policies and field-level validation for every module. The UI uses browser localStorage for the short-lived JWT; consider a hardened session strategy for a production release.

## Requirements

- Windows 10/11
- Node.js 20 LTS or newer
- MySQL 8.0 or newer
- Visual Studio Code (optional)

## Setup using Windows Command Prompt

1. Install Node.js and MySQL Server.
2. Extract this ZIP to a folder, for example `D:\My-Projects\Smart_College_Management_System`.
3. Open Command Prompt in that folder.
4. Install packages:

```cmd
npm install
```

5. Create a MySQL database user. Open MySQL command line or Workbench and run:

```sql
CREATE DATABASE smart_college_cms CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'cms_user'@'localhost' IDENTIFIED BY 'Choose-A-Strong-Password';
GRANT ALL PRIVILEGES ON smart_college_cms.* TO 'cms_user'@'localhost';
FLUSH PRIVILEGES;
```

6. Copy `.env.example` to `.env`:

```cmd
copy .env.example .env
```

7. Edit `.env` and set your MySQL password and a long random `JWT_SECRET`. Keep `.env` private.
8. Initialize tables:

```cmd
npm run db:init
```

9. Create the first administrator. Replace the example password with your own strong password (12+ characters):

```cmd
npm run admin:create -- admin YourStrongPassword123! "College Administrator"
```

10. Start the application:

```cmd
npm start
```

The desktop window opens and loads the local application. For browser development, run `npm run server` and visit `http://localhost:3000`.

## Build a Windows installer

After setup and testing on a Windows machine:

```cmd
npm run dist
```

The installer will be generated in the `release` folder. The MySQL server must be installed/configured separately unless you later choose to bundle or provision a database service.

## Module list

Students, Teachers, Departments, Programs & Courses, Subjects, Classes & Sections, Admissions, Attendance, Timetable, Examinations, Results & Grades, Assignments, Fees, Accounts & Finance, HR & Employees, Payroll, Leave Management, Library, Library Loans, Transport, Hostel, Inventory & Assets, Notices, Complaints & Support.

## Security checklist before real deployment

- Replace the sample JWT secret.
- Use HTTPS/TLS if accessed over a network.
- Add per-role route and field permissions.
- Add server-side validation and pagination.
- Configure encrypted, tested backups and restore procedures.
- Restrict MySQL network access and use least-privilege DB credentials.
- Add rate limiting, session revocation and password reset workflows.
- Review audit-log retention and access.
- Configure AI only after approval of provider, data residency and privacy controls.
