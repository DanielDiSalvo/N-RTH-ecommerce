# NØRTH — Streetwear E-commerce

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black)
![Sass](https://img.shields.io/badge/Sass-CC6699?logo=sass&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)
![CI](https://github.com/DanielDiSalvo/N-RTH-ecommerce/actions/workflows/ci.yml/badge.svg)

A modern, responsive streetwear e-commerce application built with React, TypeScript, Firebase, and Cloudinary.

NØRTH demonstrates a complete frontend shopping experience, combining modular architecture, predictable state management, cloud-based persistence, authentication, image optimization, and automated deployment.

The visual identity is inspired by contemporary streetwear, featuring a minimalist black-and-white palette with neon accents.

## Live Demo

**[Explore NØRTH](https://n-rth-ecommerce.vercel.app/)**

This application is a portfolio project. All purchases are simulated, and no real payments or shipments are processed.

## Features

### Product Catalog

- Cloud Firestore integration
- Category-based product navigation
- Featured products
- Individual product detail pages
- Product size and quantity selection
- Real-time client-side search
- Accent-insensitive and special-character search normalization

### Shopping Cart

- Global cart state using Context API and useReducer
- Size-based product selection
- Quantity management
- Automatic subtotal calculation
- Dynamic cart counter
- Persistent cart using localStorage
- Cart hydration from the Firestore product catalog

### Authentication

- Firebase Authentication
- Email and password registration
- User login and logout
- Authentication-aware navigation
- Protected account and order pages
- Checkout destination preservation after login

### Favorites

- User-specific favorites
- Cloud Firestore persistence
- Dedicated favorites page
- Authentication-aware favorite controls

### Checkout and Orders

- Shipping information form
- Order summary and validation
- Simulated payment flow
- Persistent order creation
- Order confirmation page
- User-specific order history
- Historical product and price snapshots

### User Interface

- Responsive layouts
- Mobile navigation menu
- Reusable UI components
- Component-scoped Sass Modules
- Accessible form controls
- Loading, empty, and error states
- Automatic scroll reset on route navigation

## Tech Stack

| Technology              | Purpose                                  |
| ----------------------- | ---------------------------------------- |
| React 19                | Component-based user interface           |
| TypeScript              | Static typing and domain models          |
| Vite 8                  | Development and build tooling            |
| React Router 7          | Client-side routing                      |
| Context API             | Shared application state                 |
| useReducer              | Predictable cart state transitions       |
| Firebase Authentication | User identity management                 |
| Cloud Firestore         | Product, favorite, and order persistence |
| Cloudinary              | Image delivery and optimization          |
| Sass Modules            | Component-scoped styling                 |
| Lucide React            | UI icons                                 |
| localStorage            | Client-side cart persistence             |
| ESLint                  | Static code analysis                     |
| GitHub Actions          | Continuous integration                   |
| Vercel                  | Application hosting and deployment       |

## Application Architecture

The application follows a modular, layered architecture with a clear separation between presentation, state management, business logic, and external services.

**Presentation Layer**

Pages and reusable components are responsible for rendering the interface and handling user interactions.

**State Management Layer**

Context providers manage authentication, products, shopping cart state, and favorites.

**Business Logic Layer**

Custom hooks, reducers, and utility functions encapsulate reusable application logic.

**Service Layer**

Dedicated service modules handle communication with Firebase and Cloud Firestore.

**Infrastructure Layer**

Firebase provides authentication and database services, Cloudinary handles image delivery, and Vercel hosts the application.

## Project Structure

```text
N-RTH-ecommerce/
├── .github/
│   └── workflows/
├── public/
├── scripts/
├── src/
│   ├── components/
│   ├── config/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── reducers/
│   ├── services/
│   ├── styles/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── .env.example
├── firestore.rules
├── package.json
└── README.md
```

## State Management

The application uses React Context API to share domain-specific state across the component tree.

| Provider          | Responsibility                           |
| ----------------- | ---------------------------------------- |
| AuthProvider      | Authentication state and user operations |
| ProductsProvider  | Shared product catalog                   |
| CartProvider      | Shopping cart state and persistence      |
| FavoritesProvider | User-specific favorite products          |

### Shopping Cart

The shopping cart uses useReducer to centralize state transitions and separate business logic from presentation components.

Supported actions:

```typescript
ADD_ITEM;
REMOVE_ITEM;
UPDATE_QUANTITY;
CLEAR_CART;
```

Instead of persisting complete product objects, the cart stores product identifiers, selected sizes, and quantities in localStorage.

During initialization, cart items are reconstructed using the product catalog retrieved from Firestore.

This approach reduces duplicated data and allows persisted cart items to use updated catalog information.

## Database Architecture

Cloud Firestore stores the product catalog and user-specific data.

```text
Firestore
├── products/
│   └── {productId}
└── users/
    └── {userId}/
        ├── favorites/
        │   └── {productId}
        └── orders/
            └── {orderId}
```

Orders preserve product names, images, prices, selected sizes, and quantities at the time of purchase.

This prevents subsequent catalog changes from altering historical order information.

## Security

Firestore security rules are version-controlled in `firestore.rules`.

The security model includes:

- Public read-only access to the product catalog.
- User-specific access to favorites and orders.
- Authentication and ownership validation.
- Required field and data type validation.
- Shipping information validation.
- Immutable orders from the client application.
- Default denial of access to undefined collections.

Firebase Admin credentials and local environment configuration are excluded from version control.

## Image Optimization

Product, category, and hero images are delivered through Cloudinary.

Image transformations include:

- Automatic format selection.
- Automatic quality optimization.
- Width-based resizing.
- CDN-based image delivery.

Example transformation:

```text
f_auto,q_auto,w_800
```

During development, the combined transfer size of four product images was reduced from approximately 2.3 MB to 305 KB in a browser network measurement, representing an approximate 87% reduction.

Actual transfer sizes may vary depending on browser support and image transformations.

## Getting Started

### Prerequisites

- Node.js 22.12 or later within the Node.js 22 release line
- npm
- Firebase project with Authentication and Cloud Firestore enabled

### Installation

Clone the repository:

```bash
git clone https://github.com/DanielDiSalvo/N-RTH-ecommerce.git
cd N-RTH-ecommerce
```

Install dependencies:

```bash
npm ci
```

Create a local environment configuration:

```bash
cp .env.example .env.local
```

Configure the Firebase environment variables:

```dotenv
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

Enable email and password authentication in Firebase Console and publish the security rules provided in `firestore.rules`.

### Seed the Product Catalog

To initialize an empty Firestore product catalog, obtain a Firebase Admin service account credential and save it locally as `serviceAccountKey.json` in the project root.

Run:

```bash
node scripts/seedProducts.mjs
```

The seed script uses create-only operations to prevent accidental overwriting of existing products.

Never commit Firebase Admin credentials to version control.

### Start the Application

```bash
npm run dev
```

Open the local development URL:

http://localhost:5173

## Available Scripts

| Command                       | Description                                         |
| ----------------------------- | --------------------------------------------------- |
| npm run dev                   | Start the development server                        |
| npm run build                 | Run TypeScript checks and create a production build |
| npm run preview               | Preview the production build                        |
| npm run lint                  | Run ESLint                                          |
| node scripts/seedProducts.mjs | Initialize an empty product catalog                 |

## Continuous Integration and Deployment

GitHub Actions runs automated validation on pushes and pull requests targeting the main branch.

The CI workflow includes:

1. Repository checkout.
2. Node.js environment setup.
3. Dependency installation.
4. ESLint validation.
5. TypeScript checks and production build.

The application is deployed to Vercel through GitHub integration.

Firebase environment variables are configured independently in the Vercel deployment environment.

## Engineering Decisions

- **Context API over additional state management libraries:** sufficient for the current application scope while minimizing dependencies.
- **Reducer-based cart management:** centralized and predictable state transitions.
- **Service abstraction:** separates Firebase operations from UI components.
- **Catalog hydration:** avoids persisting duplicated product objects in browser storage.
- **Order snapshots:** preserves historical purchase information.
- **Cloudinary integration:** reduces image transfer sizes and improves asset delivery.
- **Sass Modules:** provides scoped styling and reusable design variables.
- **Version-controlled security rules:** makes database access policies explicit and reviewable.

## Scope and Limitations

NØRTH is designed as a frontend engineering portfolio project rather than a production commerce platform.

- Payments and shipping are simulated.
- Inventory is not automatically decremented after purchases.
- Order pricing is calculated on the client and is not independently validated by a trusted backend.
- No administrative dashboard is included.
- CI currently covers linting and compilation rather than automated unit or end-to-end tests.

A production implementation would require trusted server-side pricing and inventory validation, transactional order processing, payment integration, and additional automated security and functional tests.

Use fictional personal and shipping information when testing the application.

## Author

**Daniel Di Salvo**

Senior Frontend Engineer

React · TypeScript · React Native

[GitHub Profile](https://github.com/DanielDiSalvo)

---

**NØRTH — Beyond Limits.**
