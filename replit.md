# Dakota Cazadora - E-commerce de Bijouterie Italiana

## Overview
Dakota Cazadora is a luxury e-commerce platform for artisanal Italian jewelry. The project aims to provide a minimalist, elegant, and exclusive online shopping experience. Key capabilities include a product catalog, shopping cart, secure authentication, payment processing via Mercado Pago, and a comprehensive administration panel for managing users, products, orders, and images. The business vision is to offer high-quality, handcrafted Italian jewelry, targeting a discerning market segment with a focus on sophistication and unique design.

## User Preferences
I prefer simple language and detailed explanations. I want iterative development and for you to ask before making major changes. Do not make changes to the folder `Z` or the file `Y`.

### Social Media
- Only display Instagram icon in the footer (removed Facebook and Pinterest)

## System Architecture

### UI/UX Decisions
- **Design Philosophy**: Minimalist, elegant, and exclusive.
- **Color Palette**:
    - Primary Background: Cream (`#F5F5DC`)
    - Containers/Cards: Beige (`#E1C699`)
    - Subtle Accents: Light Brown/Sand (`#D2B48C`)
    - Secondary Accents: Nude/Soft Skin Tone (`#FFE5B4`)
    - Text/Important Elements: Deep Brown (`#5C4033`)
- **Typography**:
    - Titles: Playfair Display (Serif)
    - Body Text: Montserrat (Sans-serif)
- **Responsiveness**: Fully responsive design.

### Technical Implementations
- **Frontend**: Next.js 15, React 19, Tailwind CSS 4 (with `@theme` configuration).
- **Backend**: Node.js, Express.js.
- **Database**: PostgreSQL with Drizzle ORM for TypeScript/JavaScript.
- **Authentication**: JWT-based with bcrypt for password hashing.
- **State Management**: React Context API for global state (AuthContext, CartContext).
- **Image Management**: Integrated image upload and serving using Replit Object Storage (Google Cloud Storage) with Uppy for UI.
- **Payment Gateway**: Mercado Pago SDK integration for payment processing, including webhook functionality for order status updates.
- **Admin Panel**: Dedicated protected routes and UI for CRUD operations on users, products, and orders.
- **Project Structure**: Organized into `components`, `context`, `pages` (Next.js), `server` (Express backend), `shared`, and `styles`.

### Feature Specifications
- **User Authentication**: Registration, Login, Protected User Profile, Order History.
- **Product Catalog**: Display products, detailed product pages with image galleries, descriptions, and quantity selection.
- **Shopping Cart**: Add/remove items, update quantities, persist cart content across sessions.
- **Checkout Flow**: Order creation, Mercado Pago integration, payment status tracking (successful, failed, pending).
- **Admin Features**: Dashboard with statistics, User Management (CRUD, role editing), Product Management (CRUD), Order Management (status updates, deletion), Image Management (upload, register, list, delete).
- **Informational Pages**: "About Us" and "Care Guide" pages.

### System Design Choices
- **Monorepo-like Structure**: Frontend and backend within the same repository.
- **API Routes (Next.js)**: Used as proxies to the Express backend for certain functionalities.
- **Middleware**: Custom Express middleware for JWT verification (`verificarToken`) and admin role checking (`verificarAdmin`).
- **Database Schema**: Defined using Drizzle ORM, including tables for users, orders, order items, products, and images with appropriate relationships.
- **Environment Variables**: Managed for sensitive information (DB URL, session secret, Mercado Pago token, URLs).

## External Dependencies
- **Mercado Pago SDK**: Payment gateway integration.
- **Replit Object Storage**: For storing and serving product images (built on Google Cloud Storage).
- **Uppy**: Frontend library for file uploading with S3 compatibility.
- **bcryptjs**: For password hashing.
- **jsonwebtoken**: For JWT-based authentication.