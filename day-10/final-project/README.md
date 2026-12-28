# Final Project — Smart Facility Management Dashboard

This is the working final project. Follow the root README for installation and run commands.

## Scope
- React dashboard, facilities, inspections and complaints pages
- Express REST API
- MySQL schema, foreign keys and sample data
- Angular inspection list and status update page using the same API

## Data flow
React or Angular → HTTP request → Express route/controller → MySQL → JSON response → UI update.

## Main technical decisions
- MySQL is relational because inspections and complaints belong to facilities.
- The API validates required fields and returns HTTP status codes.
- Frontend forms show errors and refresh data after successful changes.
- Angular is kept as a separate app to make the required Angular module independently demonstrable.

## Test checklist
- Create/edit/delete a facility.
- Create/update/delete an inspection.
- Create/update/delete a complaint.
- Refresh each page and confirm persistence.
- Open Angular and update an inspection status.
- Stop the API and confirm the frontend shows an API error rather than crashing.
