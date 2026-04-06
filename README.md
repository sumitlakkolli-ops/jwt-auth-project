# JWT Role-Based Authentication (Next.js)

## Overview
This project implements a basic authentication system using JWT (JSON Web Token) with role-based access control.

## Features
- User login authentication
- JWT token generation and verification
- Role-based access control
- Four roles:
  - Super Admin
  - Admin
  - Teacher
  - Student
- Protected API route
- Logout functionality

## Tech Stack
- Next.js (App Router)
- React
- Tailwind CSS
- JSON Web Token (JWT)

## How to Run

```bash
git clone https://github.com/sumitlakkolli-ops/jwt-auth-project
cd jwt-auth-project
npm install
npm run dev

Open:
http://localhost:3000/login  

## Test Credentials
super@admin.com / 1234  
admin@admin.com / 1234  
teacher@admin.com / 1234  
student@admin.com / 1234  

## Note
Users are stored in-memory (no database).
