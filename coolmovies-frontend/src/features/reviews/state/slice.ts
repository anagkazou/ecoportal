import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface Movie {
  id: string;
  title: string;
  releaseDate: string;
  imgUrl: string;
  movieDirectorByMovieDirectorId: {
    id: string;
    name: string;
    age: number;
  };
  userByUserCreatorId: {
    id: string;
    name: string;
  };
}

export interface MovieReview {
  id: string;
  title: string;
  body: string | null;
  rating: number | null;
  movieId: string;
  userByUserReviewerId: {
    id: string;
    name: string;
  };
  movieByMovieId: {
    id: string;
    title: string;
  };
}

interface User {
  id: string;
  name: string;
}
interface ReviewState {
  movies: Movie[];
  movieReviews: MovieReview[];
  createReviewLoading: boolean;
  createReviewError: string | null;
  fetchMoviewsError: string | null;
  currentUser: User | null;
  currentUserError: string | null;
  loadingMovies: boolean;
  loadingMovieReviews: boolean;
  loadingCurrentUser: boolean;
}

const initialState: ReviewState = {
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
}

export const reviewsSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {
    setMovies: (state, action: PayloadAction<Movie[]>) => {
      state.movies = action.payload;
    },
    setMovieReviews: (state, action: PayloadAction<MovieReview[]>) => {
      state.movieReviews = action.payload;
      state.loadingMovieReviews = false;
    },
    setCreateReviewError: (state, action: PayloadAction<string | null>) => {
      state.createReviewError = action.payload;
      state.createReviewLoading = false;
    },
    createReview: (state, action: PayloadAction<MovieReview>) => {
      state.createReviewLoading = true;
      state.createReviewError = null;
      state.movieReviews.push(action.payload);
    },
    setFetchMoviewsError: (state, action: PayloadAction<string | null>) => {
      state.fetchMoviewsError = action.payload;
    },
    setCurrentUser: (state, action: PayloadAction<User | null>) => {
      state.currentUser = action.payload;
    },
    setCurrentUserError: (state, action: PayloadAction<string | null>) => {
      state.currentUserError = action.payload;
    },
    setLoadingMovies: (state, action: PayloadAction<boolean>) => {
      state.loadingMovies = action.payload;
    },
    setLoadingMovieReviews: (state, action: PayloadAction<boolean>) => {
      state.loadingMovieReviews = action.payload;
    },
    setLoadingCurrentUser: (state, action: PayloadAction<boolean>) => {
      state.loadingCurrentUser = action.payload;
    },
  },
});

export const { actions } = reviewsSlice;
export type SliceAction = typeof actions;
export default reviewsSlice.reducer;