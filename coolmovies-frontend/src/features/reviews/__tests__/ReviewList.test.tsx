import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import ReviewList from '../components/ReviewList/ReviewList';
import reviewsReducer, { MovieReview } from '../state/slice';

const createMockStore = (initialState: any) => {
  const store = configureStore({
    reducer: {
      reviews: reviewsReducer,
    },
    preloadedState: {
      reviews: initialState,
    },
  });
  return store;
};

const mockReviews: MovieReview[] = [
  {
    id: '1',
    title: 'Great Movie',
    body: 'This was an amazing film!',
    rating: 5,
    movieId: 'movie-1',
    userByUserReviewerId: {
      id: 'user-1',
      name: 'John Doe',
    },
    movieByMovieId: {
      id: 'movie-1',
      title: 'The Matrix',
      imgUrl: 'https://example.com/matrix.jpg',
      releaseDate: '1999-03-31',
    },
  },
  {
    id: '2',
    title: 'Decent Film',
    body: 'It was okay.',
    rating: 3,
    movieId: 'movie-2',
    userByUserReviewerId: {
      id: 'user-2',
      name: 'Jane Smith',
    },
    movieByMovieId: {
      id: 'movie-2',
      title: 'Inception',
      imgUrl: 'https://example.com/inception.jpg',
      releaseDate: '2010-07-16',
    },
  },
];

describe('ReviewList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

 
 
  it('should display empty state when there are no reviews', () => {
    const store = createMockStore({
      movieReviews: [],
      fetchMoviewsError: null,
      loadingMovieReviews: false,
    });

    render(
      <Provider store={store}>
        <ReviewList />
      </Provider>
    );

    expect(
      screen.getByText('No reviews yet. Be the first to add a review!')
    ).toBeInTheDocument();
  });

  it('should render list of reviews', () => {
    const store = createMockStore({
      movieReviews: mockReviews,
      fetchMoviewsError: null,
      loadingMovieReviews: false,
    });

    render(
      <Provider store={store}>
        <ReviewList />
      </Provider>
    );

    expect(screen.getByText('Great Movie')).toBeInTheDocument();
    expect(screen.getByText('Decent Film')).toBeInTheDocument();
    expect(screen.getByText('This was an amazing film!')).toBeInTheDocument();
    expect(screen.getByText('It was okay.')).toBeInTheDocument();
  });

  it('should display review ratings', () => {
    const store = createMockStore({
      movieReviews: mockReviews,
      fetchMoviewsError: null,
      loadingMovieReviews: false,
    });

    render(
      <Provider store={store}>
        <ReviewList />
      </Provider>
    );

    expect(screen.getByLabelText('Rating: 5 out of 5')).toBeInTheDocument();
    expect(screen.getByText('5/5')).toBeInTheDocument();
    expect(screen.getByText('3/5')).toBeInTheDocument();
  });

  it('should display movie information when available', () => {
    const store = createMockStore({
      movieReviews: mockReviews,
      fetchMoviewsError: null,
      loadingMovieReviews: false,
    });

    render(
      <Provider store={store}>
        <ReviewList />
      </Provider>
    );

    expect(screen.getByText('The Matrix')).toBeInTheDocument();
    expect(screen.getByText('Inception')).toBeInTheDocument();
    expect(screen.getByText('Released: 1999')).toBeInTheDocument();
    expect(screen.getByText('Released: 2010')).toBeInTheDocument();
  });

 

  it('should display reviewer name', () => {
    const store = createMockStore({
      movieReviews: mockReviews,
      fetchMoviewsError: null,
      loadingMovieReviews: false,
    });

    render(
      <Provider store={store}>
        <ReviewList />
      </Provider>
    );

    expect(screen.getByText(/Reviewed by: John Doe/)).toBeInTheDocument();
    expect(screen.getByText(/Reviewed by: Jane Smith/)).toBeInTheDocument();
  });
});
