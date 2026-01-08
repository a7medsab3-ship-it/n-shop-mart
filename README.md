# N Shop Mart - Premium E-Commerce Application

A fully functional, production-ready E-commerce application built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## Features

*   **Authentication**: Complete user flow (Login, Register, Forgot Password) with JWT, handled via React Context.
*   **Product Catalog**: Browse products with filtering, searching, and pagination support.
*   **Categories & Brands**: Dedicated pages for browsing by category or brand.
*   **Product Details**: Rich product pages with image galleries, ratings, and descriptions.
*   **Cart System**: Fully functional cart with persistent state, add/remove/update quantities.
*   **Wishlist**: Save favorite items for later.
*   **Checkout**: Order placement with specialized address management and support for **Cash on Delivery** and **Online Payment (Stripe/Card)**.
*   **Order History**: detailed view of past orders and their status.
*   **Address Management**: CRUD operations for multiple shipping addresses.
*   **Responsive Design**: Mobile-first, beautiful UI with Tailwind CSS and Framer Motion animations.

## Tech Stack

*   **Framework**: Next.js 14 (App Router)
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS, PostCSS
*   **State Management**: React Context API
*   **Form Handling**: Formik + Yup
*   **Icons**: React Icons
*   **HTTP Client**: Axios
*   **UI Components**: Swiper (for sliders), React Spinners, React Hot Toast

## Getting Started

1.  **Clone the repository** (if applicable) or unzip the project.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Run the development server**:
    ```bash
    npm run dev
    ```
4.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
/app              # Next.js App Router pages
  /cart           # Cart page
  /products       # Product listing & details
  /login          # Authentication pages
  ...
/components       # Reusable UI components (Navbar, Footer, ProductCard, etc.)
/context          # React Context providers (Auth, Cart, Wishlist)
/services         # API service functions (Separation of concerns)
/types            # TypeScript interfaces
/utils            # Helper functions and constants
/hooks            # Custom hooks
```

## API

The application connects to the RouteMisr E-commerce API:
`https://ecommerce.routemisr.com/api/v1`

## Deployment

The application is optimized for deployment on **Vercel**.
1. Push to GitHub.
2. Import project in Vercel.
3. Deploy.

---
**Developed by Antigravity**
