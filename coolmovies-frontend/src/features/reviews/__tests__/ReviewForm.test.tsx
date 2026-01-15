import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import ReviewForm from '../components/ReviewForm/ReviewForm';
import reviewsReducer, { Movie } from '../state/slice';

const createMockStore = (initialState: any) => {
  const defaultState = {
    movies: [],
    movieReviews: [],
    createReviewLoading: false,
    createReviewError: null,
    fetchMoviewsError: null,
    currentUser: null,
    currentUserError: null,
    loadingMovies: true,
    loadingMovieReviews: true,
    loadingCurrentUser: true,
  };

  const mergedState = { ...defaultState, ...initialState };

  const store = configureStore({
    reducer: {
      reviews: reviewsReducer,
    },
    preloadedState: {
      reviews: mergedState,
    },
  });
  return store;
};

const mockMovies: Movie[] = [
  {
    id: 'movie-1',
    title: 'The Matrix',
    releaseDate: '1999-03-31',
    imgUrl: 'https://example.com/matrix.jpg',
    movieDirectorByMovieDirectorId: {
      id: 'director-1',
      name: 'Wachowski Brothers',
      age: 50,
    },
    userByUserCreatorId: {
      id: 'user-1',
      name: 'Creator',
    },
  },
  {
    id: 'movie-2',
    title: 'Inception',
    releaseDate: '2010-07-16',
    imgUrl: 'https://example.com/inception.jpg',
    movieDirectorByMovieDirectorId: {
      id: 'director-2',
      name: 'Christopher Nolan',
      age: 50,
    },
    userByUserCreatorId: {
      id: 'user-2',
      name: 'Creator 2',
    },
  },
];

const mockCurrentUser = {
  id: 'user-1',
  name: 'Test User',
};

describe('ReviewForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

 
  it('should display loading state when movies are loading', () => {
    const store = createMockStore({
      movies: [],
      loadingMovies: true,
      currentUser: mockCurrentUser,
      createReviewLoading: false,
      createReviewError: null,
      movieReviews: [],
      fetchMoviewsError: null,
      currentUserError: null,
      loadingMovieReviews: false,
      loadingCurrentUser: false,
    });

    render(
      <Provider store={store}>
        <ReviewForm />
      </Provider>
    );

    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('should render form fields', async () => {
    const store = createMockStore({
      movies: mockMovies,
      loadingMovies: false,
      currentUser: mockCurrentUser,
      createReviewLoading: false,
      createReviewError: null,
      movieReviews: [],
      fetchMoviewsError: null,
      currentUserError: null,
      loadingMovieReviews: false,
      loadingCurrentUser: false,
    });

    render(
      <Provider store={store}>
        <ReviewForm />
      </Provider>
    );

    const { actions } = require('../state/slice');
    store.dispatch(actions.setMovies(mockMovies));

    await waitFor(() => {
      expect(screen.getByText('Add a Review')).toBeInTheDocument();
    }, { timeout: 2000 });

    expect(screen.getByLabelText(/Movie/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Review Title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Review Body/i)).toBeInTheDocument();
    expect(screen.getByText('Rating')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Submit Review/i })).toBeInTheDocument();
  });

  it('should populate movie select with available movies', async () => {
    const store = createMockStore({
      movies: mockMovies,
      loadingMovies: false,
      currentUser: mockCurrentUser,
      createReviewLoading: false,
      createReviewError: null,
      movieReviews: [],
      fetchMoviewsError: null,
      currentUserError: null,
      loadingMovieReviews: false,
      loadingCurrentUser: false,
    });

    render(
      <Provider store={store}>
        <ReviewForm />
      </Provider>
    );

    const { actions } = require('../state/slice');
    store.dispatch(actions.setMovies(mockMovies));

    await waitFor(() => {
      const movieSelect = screen.getByLabelText(/Movie/i);
      fireEvent.mouseDown(movieSelect);
    });

    await waitFor(() => {
      expect(screen.getByText('The Matrix')).toBeInTheDocument();
      expect(screen.getByText('Inception')).toBeInTheDocument();
    });
  });




 



  it('should disable submit button when loading', async () => {
    const store = createMockStore({
      movies: mockMovies,
      loadingMovies: false,
      currentUser: mockCurrentUser,
      createReviewLoading: true,
      createReviewError: null,
      movieReviews: [],
      fetchMoviewsError: null,
      currentUserError: null,
      loadingMovieReviews: false,
      loadingCurrentUser: false,
    });

    render(
      <Provider store={store}>
        <ReviewForm />
      </Provider>
    );

    const { actions } = require('../state/slice');
    store.dispatch(actions.setMovies(mockMovies));

    await waitFor(() => {
      const submitButton = screen.getByRole('button', { name: /Submitting.../i });
      expect(submitButton).toBeDisabled();
    });
  });

});
