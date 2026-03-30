
# Project Blueprint

## Overview

This project is a comprehensive ERP (Enterprise Resource Planning) system built with Next.js and TypeScript. It provides a suite of tools for managing various aspects of a business, including sales, accounting, customer relationships, and more. The application is designed to be modular, with each business function residing in its own dedicated page.

## Features

*   **Dashboard:** A central hub for viewing key metrics and recent activity.
*   **Sales:** Track sales performance, manage orders, and analyze sales trends.
*   **Accounting:** Manage financial transactions, track income and expenses, and view financial overviews.
*   **Customers:** Maintain a database of customer information.
*   **Inventory:** (Future development)
*   **Payroll:** (Future development)
*   **Product Management:** (Future development)
*   **Report Generation:** (Future development)
*   **Tasks:** (Future development)
*   **Workflow:** (Future development)

## Styling and Design

*   **Framework:** Tailwind CSS for a utility-first approach to styling.
*   **Motion:** Framer Motion for animations and transitions.
*   **Icons:** React Icons for a consistent and modern icon set.
*   **Charts:** Recharts for creating interactive and responsive charts.
*   **Fonts:** The application uses the default Next.js font configuration.
*   **Color Palette:** A professional and clean color scheme is used throughout the application, with a focus on readability and a modern aesthetic. The palette includes a range of grays, blues, greens, and reds to convey information effectively.
*   **Layout:** A consistent and responsive layout is used across all pages, with a sidebar for navigation and a main content area.

## Plan and Steps for Current Change (Error Resolution)

**Goal:** Resolve all linting and rendering errors in the application.

**Plan:**

1.  **Analyze Errors:** The initial analysis revealed that the primary error was "Cannot create components during render." This was caused by defining a `CustomTooltip` component within the main page components.
2.  **Create Reusable Component:** To fix this, I created a new, reusable `CustomTooltip` component in its own file: `src/components/CustomTooltip.tsx`.
3.  **Update Pages:** I updated all pages that were using the inline `CustomTooltip` component (`accounting`, `sales`, and `dashboard`) to import and use the new reusable component.
4.  **Resolve Other Errors:** I also fixed a "no-unused-vars" error in the `customers` page by removing an unused state setter.
5.  **Final Linting:** After implementing these fixes, I ran the linter multiple times to ensure that all errors were resolved and that the codebase was clean and stable.
