# Overview

Commander BLE is a medical implant management system that provides a comprehensive web interface for managing Bluetooth Low Energy (BLE) neural implants. The application allows healthcare professionals to monitor implant status, configure device parameters, manage scheduling, analyze RSSI (Received Signal Strength Indicator) data, and debug system performance in real-time.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built with React and TypeScript using Vite as the build tool. The architecture follows a component-based design with:

- **UI Framework**: React with shadcn/ui components for consistent design
- **Styling**: Tailwind CSS with dark theme support and custom CSS variables
- **State Management**: TanStack Query for server state management and React hooks for local state
- **Routing**: Wouter for client-side routing
- **Form Handling**: React Hook Form with Zod validation
- **Charts**: Recharts for data visualization

The frontend is organized into modular pages (implants, schedule, RSSI tools, debug, settings) with reusable components for forms, tables, and charts.

## Backend Architecture
The backend uses Express.js with TypeScript in ESM format:

- **Framework**: Express.js for REST API endpoints
- **Database Layer**: Drizzle ORM with PostgreSQL support
- **Storage**: Abstracted storage interface with in-memory implementation for development
- **Development**: Vite middleware integration for hot reloading

The API follows RESTful conventions with endpoints for implant management, scheduling, settings, and system metrics.

## Database Schema
PostgreSQL database with five main tables:

- **implants**: Core device information including serial numbers, status, and communication parameters
- **schedules**: Timeline-based scheduling system supporting both global and per-implant configurations
- **access_point_settings**: System-wide RF configuration parameters
- **system_metrics**: Performance monitoring data with timestamps
- **rssi_measurements**: Signal strength measurements linked to specific implants

All tables use UUID primary keys and include proper foreign key relationships.

## Data Validation
Comprehensive validation using Zod schemas that are shared between frontend and backend:

- Type-safe API contracts
- Runtime validation for all data inputs
- Automatic TypeScript type generation from schemas
- Form validation with real-time feedback

## Real-time Features
The application includes simulated real-time capabilities:

- Live RSSI monitoring with chart updates
- System metrics dashboard with periodic refreshes
- Connection status indicators
- Performance monitoring displays

# External Dependencies

## Database
- **@neondatabase/serverless**: PostgreSQL serverless driver for database connectivity
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: Database migration and schema management tools

## UI Framework
- **@radix-ui**: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant management for components
- **lucide-react**: Icon library

## State Management & Forms
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form**: Performant form library
- **@hookform/resolvers**: Form validation resolvers
- **zod**: TypeScript-first schema validation

## Charts & Visualization
- **recharts**: Composable charting library for React
- **embla-carousel-react**: Carousel component library

## Development Tools
- **vite**: Fast build tool and development server
- **tsx**: TypeScript execution engine for Node.js
- **esbuild**: Fast JavaScript bundler for production builds

## Session Management
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## Utilities
- **date-fns**: Date manipulation library
- **clsx**: Utility for constructing className strings
- **nanoid**: URL-safe unique string ID generator