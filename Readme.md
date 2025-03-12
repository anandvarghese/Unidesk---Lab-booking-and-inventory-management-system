# UniDesk Booking System

## Overview

UniDesk is a lab management system built using **Ionic v8** and **Angular v19**. The application allows users to book computers and inventory items within labs. It supports **role-based access control**, distinguishing between **admin users** (who can approve/cancel bookings and manage inventory) and **regular users** (who can book and cancel their own pending reservations). The system is integrated with **Firebase Firestore** for database storage, **Firebase Authentication** for user authentication, and **Capacitor** for mobile app builds.

---

## How to Run the App

### **1. Install Dependencies**

Before running the project, install the required npm dependencies:

`npm install`

### **2. Running on Browser**

To run the project in a browser, use the following command:

`ionic serve`

This will start a local development server, and you can access the app in your web browser.

### **3. Generating Android Build**

To generate an Android build, use the following command:

`ionic cap build android`

This will create an Android build and prepare it for deployment.

### **4. Generating iOS Build**

For iOS builds, run the following command:

`ionic cap build ios`

This will generate an iOS build, which can be opened in Xcode for further development and deployment.

---

## Project Architecture

### **Main Modules & Features**

- **Authentication & Guards:** Uses Firebase Authentication with JWT for secure access control.
- **Routing & Lazy Loading:** Implements lazy-loaded modules for optimized performance.
- **Services:** Manages API calls, Firestore interactions, and booking logic.
- **Component-Based UI:** Modular design with reusable components.

### **Folder Structure**

```
src/app
│── guards/               # Route guards for authentication & admin access
│── pages/                # Main pages (Admin & User views)
│── components/           # Reusable UI components
│── services/             # Angular services for API calls & Firestore interactions
│── models/               # TypeScript interfaces/models
│── app-routing.module.ts # Centralized routing configuration
│── main-layout/          # Layout wrapper for consistent UI
│── environment/          # Firebase & API configurations
```

---

## Libraries Used

### **1. `date-fns`**

The application uses `date-fns` for:

- **Date Formatting:** Ensures consistent display across the app.
- **Date Manipulation:** Handles disabled dates and available time slots.

Example Usage:

```typescript
import { format, addDays } from "date-fns";
const formattedDate = format(new Date(), "yyyy-MM-dd");
const maxBookingDate = addDays(new Date(), 30);
```

### **2. `AngularFire` & Firebase**

The application integrates with Firebase using `AngularFire` for:

- **Firestore Database:** Stores bookings, users, and inventory data.
- **Firebase Authentication:** Handles login/logout and JWT validation.

Example Firestore Query:

```typescript
const q = query(this.bookingCollection, where("userId", "==", uid), orderBy("startDate", "desc"));
return collectionData(q, { idField: "id" });
```

---

## Conclusion

This repository contains a fully functional **Ionic v8 & Angular v19** project that enables lab resource booking with Firebase integration.
