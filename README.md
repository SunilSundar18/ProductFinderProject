# Product Finder Web Application

## Tech Stack

* Frontend: React (Hooks, Axios)
* Backend: ASP.NET Core Web API
* Database: SQL Server

## Features

* Dynamic product filtering (Brand, RAM, Price)
* Selected filter chips
* Product details page with vendor info
* Clean UI with split layout

## Database Design

* Products table
* Vendors table
* ProductVendors (many-to-many)
* Dynamic attributes like RAM

## Setup Instructions

### Backend

1. Open ProductFinderAPI in Visual Studio
2. Run the project
3. Ensure SQL Server is running

### Frontend

1. Go to product-finder folder
2. Run:
   npm install
   npm start

## API Endpoints

* GET /api/Product
* GET /api/Product/{id}
* GET /api/Product/filter

## Design Decisions

* Used normalized database structure
* Implemented dynamic filtering using React state
* Used REST APIs for scalability