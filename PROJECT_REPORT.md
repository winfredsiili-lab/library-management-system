LIBRARY MANAGEMENT SYSTEM
Capstone Project Report
Project Theme: Improving Access to Learning Resources Through Digital Library Management
Sustainable Development Goal: SDG 4 – Quality Education
Project Team: group 110
Course/Programme: Software Engineer
Project Repository: https://github.com/winfredsiili-lab/library-management-system.git
Live Application: https://library-management-system-ashen-chi-77.vercel.app
Live API: https://library-management-system-sdr6.onrender.com

1. EXECUTIVE SUMMARY
The Library Management System is a web-based application developed to improve access to library resources and study facilities through a centralised digital platform.
Traditional library management processes may involve manual book records, borrowing requests, return tracking, fine calculations, and study-space reservations. These processes can become difficult to manage, leading to delays, inconsistent records, and scheduling conflicts.
The proposed system provides a digital platform where library patrons can discover books, submit borrowing requests, monitor borrowing statuses, view applicable fines, reserve study spaces, and review books. Librarians can manage books, genres, users, borrowing requests, and study-space bookings.
The system was developed using NestJS, TypeScript, Prisma, PostgreSQL, React, and Tailwind CSS. It uses JWT-based authentication and role-based access control to distinguish between patrons and librarians.
The project supports United Nations Sustainable Development Goal 4 (Quality Education) by promoting access to learning materials and organised study environments.
2. INTRODUCTION
2.1 Background
Libraries play an important role in supporting education by providing access to books, reference materials, and suitable study environments.
However, managing library resources manually can create challenges when tracking available books, handling borrowing requests, calculating overdue fines, and coordinating shared study spaces.
The Library Management System was developed to address these challenges by introducing a centralized digital platform that supports library operations and improves the experience of both patrons and librarians.
2.2 Problem Statement
Manual or poorly coordinated library management processes can make it difficult for patrons to identify available books and access study facilities. Librarians may also experience challenges when managing borrowing records, tracking overdue books, calculating fines, and preventing conflicting study-space reservations.
These challenges create a need for a digital solution that improves resource management, provides clearer borrowing information, and supports fair access to library facilities.
2.3 Project Objectives
The main objective is to develop a web-based Library Management System that improves the management and accessibility of library resources.
Specific objectives are to:
Develop a digital catalogue that allows patrons to search and browse available books.
Implement secure registration, login, and role-based access.
Develop a borrowing management process that tracks requests, approvals, and returns.
Automate overdue fine calculations.
Provide study-space booking and prevent overlapping reservations.
Allow eligible patrons to submit book reviews and star ratings.
Provide librarians with tools to manage library resources and activities.
2.4 Project Scope
The project covers:
User registration and authentication.
Patron and librarian roles.
Book and genre management.
Book search, filtering, and pagination.
Borrowing requests and status management.
Overdue fine calculations.
Study-space management and reservations.
Book reviews and star ratings.
Administrative management of library activities.
The project focuses on the core operations of a digital library. Additional integrations and advanced features may be considered in future versions.
3. ALIGNMENT WITH SUSTAINABLE DEVELOPMENT GOAL 4
The project aligns with SDG 4: Quality Education, which promotes inclusive and equitable quality education and lifelong learning opportunities.
The system contributes to this goal by:
Making library catalogues easier to access.
Helping learners identify available learning materials.
Supporting organised access to study spaces.
Encouraging reading through book reviews and ratings.
Helping librarians manage resources more efficiently.
By improving the organisation and accessibility of learning resources, the system supports an environment that encourages learning and knowledge sharing.

4. SYSTEM REQUIREMENTS
4.1 Functional Requirements
The system provides the following functional requirements:
User
Functional requirement
Patron
Register and log in securely
Patron
Browse and search books
Patron
Filter books by genre
Patron
Submit and monitor borrowing requests
Patron
View borrowing status and applicable fines
Patron
Reserve study spaces
Patron
Submit eligible book reviews and ratings
Librarian
Add, update, and delete books
Librarian
Manage genres
Librarian
Manage users
Librarian
Approve, reject, and update borrowing requests
Librarian
Manage study-space bookings

4.2 Non-Functional Requirements
The system is designed to support:
Security: Password hashing, JWT authentication, and role-based access.
Usability: A responsive interface that supports straightforward navigation.
Maintainability: A modular backend and organised frontend structure.
Reliability: Validation of requests and prevention of conflicting bookings.
Data integrity: Database relationships and controlled borrowing workflows.




5. SYSTEM DESIGN AND ARCHITECTURE
5.1 Technology Stack
Component
Technology
Frontend
React, Vite
Styling
Tailwind CSS
Frontend routing
React Router
State management
Context API and useReducer
Backend
NestJS 11, TypeScript
Database
PostgreSQL
ORM
Prisma 6
Authentication
Passport JWT
Password security
bcrypt
Validation
class-validator
Testing
Jest and Supertest
API testing
Postman
Database hosting
Neon
Backend hosting
Render
Frontend hosting
Vercel

5.2 System Architecture
The system follows a client-server architecture.
The React frontend communicates with the NestJS backend through HTTP requests using JSON. The backend validates incoming requests, applies business rules, and uses Prisma to communicate with the PostgreSQL database.
Authentication is handled using JSON Web Tokens, while role-based access control restricts librarian operations to authorised users.
5.3 Main Database Entities
The database includes the following main entities:
User: Stores user account information and roles.
Genre: Organises books into categories.
Book: Stores book details and availability information.
Review: Stores book reviews and star ratings.
BorrowRequest: Tracks borrowing requests and their statuses.
Space: Stores available study-space information.
Booking: Stores study-space reservations.



6. SYSTEM IMPLEMENTATION
6.1 Authentication and User Management
The system supports user registration and login. Passwords are protected using bcrypt hashing, while JWT tokens are used to authenticate requests.
Users are assigned roles, including PATRON and LIBRARIAN. Public registration creates patron accounts, while librarian accounts are created through controlled administrative seeding.
6.2 Book and Genre Management
Patrons can browse the book catalogue, search by title or author, filter by genre, and navigate paginated results.
Librarians can create, update, and delete book and genre records.
6.3 Borrowing and Fine Management
The system supports a borrowing workflow with the following statuses:
PENDING → APPROVED → BORROWED → RETURNED
A request may also move from PENDING to REJECTED.
The borrowing period is 14 days. An overdue fine of KES 50 is charged for every started day after the due date.
Fine calculations are performed by the backend to ensure that the amount is not determined by the browser.
The system also applies borrowing rules to prevent duplicate active requests and borrowing when no copies are available.
6.4 Study-Space Booking
Patrons can reserve available study spaces. The system checks booking time intervals to prevent overlapping reservations.
Librarians can manage study-space records and bookings.
6.5 Reviews and Star Ratings
Eligible patrons can submit reviews and ratings for books they have borrowed. The system supports ratings from one to five stars and maintains one review per patron for each book.

7. TESTING AND QUALITY ASSURANCE
Testing is important to ensure that the system behaves as expected and that its main workflows operate correctly.
The project uses Jest and Supertest for backend testing and Postman for API testing.
The documented testing areas include:
Authentication and authorisation.
Librarian role restrictions.
Book and review services.
Borrowing status transitions.
Overdue fine calculations.
Study-space booking conflicts.
Request validation.
API endpoint responses.
Manual testing should also cover the complete patron and librarian workflows using the deployed application.
Testing results: [Insert the actual test execution results, pass/fail counts, coverage figures, and any manual testing evidence. Do not report unexecuted tests as passed.]
8. DEPLOYMENT
The system uses cloud services to make the application accessible online.
Component
Hosting provider
PostgreSQL database
       Neon
Backend API
       Render
Frontend application
       Vercel

Live frontend: https://library-management-system-ashen-chi-77.vercel.app
Live API: https://library-management-system-sdr6.onrender.com
The production backend uses environment variables for database connectivity, authentication secrets, and frontend origin configuration.
The frontend communicates with the backend through the VITE_API_URL environment variable.
9. TEAM CONTRIBUTIONS
The project was developed collaboratively, with responsibilities assigned according to team roles.
Team member
Assigned role
Winfred Siili
Backend Lead
Junior
Frontend Lead
Benadatah Maina
Team Lead, QA and Documentation

Detailed contributions, GitHub handles, pull requests, testing activities, and individual AI-use declarations are recorded in the project's CONTRIBUTIONS.md file.
10. CHALLENGES AND SOLUTIONS
During development and deployment, the team encountered technical challenges that required investigation and resolution.
Examples included:
Challenge
Solution
API failed to start because JWT_SECRET was empty
Configured a non-empty secret
CORS errors prevented browser requests
Configured the correct CLIENT_URL
Render could not locate dist/main
Updated the NestJS build exclusion configuration
Production database had no sample books
Applied migrations and seeded the production database
Frontend continued using an old API address
Updated VITE_API_URL and redeployed the client
Vercel rejected VITE_API_URL as a secret
Configured it as a public Config variable

Additional deployment issues and troubleshooting instructions are documented in DEPLOYMENT.md and docs/TROUBLESHOOTING.md.

11. CONCLUSION
The Library Management System provides a digital approach to managing library resources, borrowing activities, overdue fines, and study-space reservations.
The project demonstrates how modern web technologies can be combined to improve the organisation of library operations and support access to learning resources.
Through its catalogue, borrowing workflows, booking functionality, and book reviews, the system supports the educational objectives of SDG 4.
The project also provided practical experience in frontend development, backend development, database management, authentication, testing, deployment, teamwork, and technical documentation.
12. RECOMMENDATIONS AND FUTURE IMPROVEMENTS
Future improvements may include:
Email and SMS notifications for borrowing deadlines and booking confirmations.
Enhanced reporting and analytics for librarians.
Integration with additional library catalogues.
Improved accessibility features for users with different needs.
Automated database backup and recovery procedures.
Additional security testing and performance optimisation.
Mobile-friendly enhancements and a dedicated mobile application.
13. REFERENCES AND PROJECT RESOURCES
United Nations Sustainable Development Goal 4: https://sdgs.un.org/goals/goal4
NestJS documentation: https://docs.nestjs.com/
React documentation: https://react.dev/
Prisma documentation: https://www.prisma.io/docs
PostgreSQL documentation: https://www.postgresql.org/docs/
Tailwind CSS documentation: https://tailwindcss.com/docs
Project GitHub repository: [Insert repository URL]
Project README: README.md
Project API documentation: docs/API_CONTRACT.md
Project deployment guide: DEPLOYMENT.md

