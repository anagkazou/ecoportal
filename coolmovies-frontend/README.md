# CoolMovies Reviews Feature - Submission

## Overview

This submission implements a complete movie reviews feature for the CoolMovies application. Users can view all movie reviews and submit new reviews with ratings. The implementation follows the existing codebase patterns and uses all required tooling: Next.js, MUI, Redux Toolkit, Redux-Observable, and Apollo GraphQL.

## Completed Requirements

### Core Features

1. **Movie Reviews Listing** (`/reviews` page)
   - Displays all movie reviews in a card-based layout
   - Shows review title, body, rating, movie information, and reviewer name
   - Handles loading, empty, and error states
   - Responsive design with proper spacing and typography

2. **Add New Reviews**
   - Form with movie selection, title, body, and rating fields
   - Client-side validation with error messages
   - Success feedback via Material-UI Snackbar
   - Form automatically clears after successful submission
   - Sticky positioning on desktop for better UX

### Additional Enhancements

1. **Custom MUI Theme**: Changed default blue theme color to match design requirements
2. **Environment Variable**: GraphQL URL is configurable via environment variables
3. **Unit Tests**: Comprehensive test coverage for `ReviewForm` and `ReviewList` components (all tests passing)
4. **Accessibility**: Full WCAG 2.2 compliance with proper ARIA attributes, labels, and semantic HTML

## Architecture & Approach

### State Management Strategy

I implemented a **fetch/set action pattern** to prevent infinite loops and ensure clear data flow:

- **Fetch Actions** (`fetchMovies`, `fetchMovieReviews`, `fetchCurrentUser`): Triggered by components, set loading states
- **Set Actions** (`setMovies`, `setMovieReviews`, `setCurrentUser`): Dispatched by epics after successful API calls

This separation ensures that epics listen for fetch actions and dispatch set actions, preventing circular dependencies.

### Redux-Observable Epics

All side effects (GraphQL queries/mutations) are handled through Redux-Observable epics:

- `fetchAllMoviesEpic`: Fetches available movies for the review form
- `fetchAllMovieReviewsEpic`: Fetches all reviews for display
- `fetchCurrentUserEpic`: Fetches current user (called once on page load)
- `createMovieReviewEpic`: Creates a new review, then refetches the reviews list to ensure consistency

The epic pattern keeps components clean and testable, with all async logic centralized.

### Form State Management

I consolidated all form state into a **single state object** instead of multiple `useState` hooks:

```typescript
interface FormState {
  title: string;
  body: string;
  rating: number | null;
  movieId: string;
  errors: Record<string, string>;
}
```

**Benefits:**
- Easier to reset form (single `setFormState` call)
- Better TypeScript type safety
- Cleaner state updates using spread syntax
- Single source of truth

### Success Feedback Pattern

Success feedback is managed through **Redux state** rather than local component state:

1. When `setMovieReviews` is dispatched and `createReviewLoading === true`, the slice sets `createReviewSuccess = true`
2. Component's `useEffect` watches `createReviewSuccess` and clears the form
3. Material-UI Snackbar displays success message
4. User can dismiss, which dispatches `setCreateReviewSuccess(false)`

This approach keeps success state in Redux, making it accessible and testable across the application.

### GraphQL Mutation Handling

I explicitly select only the required fields in the `createMovieReview` mutation to prevent sending GraphQL-specific fields like `__typename` and nested objects that aren't part of the input type:

```typescript
movieReview: {
  title: action.payload.title,
  body: action.payload.body,
  rating: action.payload.rating,
  movieId: action.payload.movieId,
  userReviewerId: state$.value.reviews.currentUser?.id,
}
```

This prevents GraphQL validation errors and ensures clean data submission.

## Key Design Decisions

1. **Feature-Based Structure**: Organized code by feature (`reviews/`) with clear separation: `components/`, `state/`, `templates/`, `api/`, `__tests__/`

2. **Centralized Tests**: All tests in `__tests__/` folder at feature level for easier maintenance and discovery

3. **User Fetching Strategy**: Current user is fetched once on page mount in the `Reviews` template, not in the form component, preventing unnecessary API calls

4. **Refetch After Create**: After creating a review, the epic refetches the entire reviews list to ensure the UI shows the latest data

5. **Sticky Form on Desktop**: Form stays visible while scrolling on desktop for better UX, with responsive fallback to normal flow on mobile

6. **Memoized Components**: Used `memo()` to prevent unnecessary re-renders and improve performance

7. **Accessibility First**: All form controls have proper `aria-label`, `aria-controls`, `aria-describedby`, and semantic HTML for screen readers

## Testing

I wrote comprehensive unit tests using Jest and React Testing Library:

- **ReviewForm Tests**: Form rendering, validation, submission, loading states, error handling
- **ReviewList Tests**: List rendering, empty states, loading states, error handling

All tests pass and follow the existing testing patterns in the codebase. Tests use mocked Redux stores and verify both UI rendering and action dispatching.

## File Structure

```
src/features/reviews/
├── __tests__/              # Centralized test files
│   ├── ReviewForm.test.tsx
│   └── ReviewList.test.tsx
├── api/                     # GraphQL queries/mutations
│   ├── createMovieReview.graphql
│   ├── movies.graphql
│   └── reviews.graphql
├── components/              # Reusable UI components
│   ├── ReviewForm/
│   └── ReviewList/
├── state/                    # Redux state management
│   ├── slice.ts              # State + reducers
│   ├── epics.ts               # Side effects
│   └── index.ts
├── templates/                # Page templates
│   └── reviews.tsx
└── index.tsx
```

## Challenges & Solutions

1. **Infinite Loop Prevention**: Initially had epics listening to their own output actions. Solved by implementing fetch/set action pattern.

2. **GraphQL Mutation Errors**: Mutation was receiving extra fields. Solved by explicitly selecting only required input fields.

3. **Success State Management**: Tried callback pattern initially but found Redux state approach cleaner and more maintainable.

4. **Form State Complexity**: Multiple useState hooks made form management messy. Consolidated into single state object for better maintainability.

## Running the Application

1. Install dependencies: `yarn install`
2. Start the backend GraphQL server
3. Generate GraphQL types: `yarn graphql-types`
4. Start the frontend: `yarn dev`
5. Navigate to `/reviews` to see the feature

## Running Tests

```bash
yarn test
```

All tests should pass. Tests are located in `src/features/reviews/__tests__/`.
