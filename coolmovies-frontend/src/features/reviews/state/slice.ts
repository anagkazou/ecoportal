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
    imgUrl?: string;
    releaseDate?: string;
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
  createReviewSuccess: boolean;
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
  createReviewSuccess: false,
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
    fetchMovies: (state) => {
      state.loadingMovies = true;
      state.fetchMoviewsError = null;
    },
    setMovies: (state, action: PayloadAction<Movie[]>) => {
      state.movies = action.payload;
      state.loadingMovies = false;
    },
    fetchMovieReviews: (state) => {
      state.loadingMovieReviews = true;
      state.fetchMoviewsError = null;
    },
    setMovieReviews: (state, action: PayloadAction<MovieReview[]>) => {
      state.movieReviews = action.payload;
      state.loadingMovieReviews = false;
      if (state.createReviewLoading) {
        state.createReviewLoading = false;
        state.createReviewSuccess = true;
      }
    },
    setCreateReviewError: (state, action: PayloadAction<string | null>) => {
      state.createReviewError = action.payload;
      state.createReviewLoading = false;
      state.createReviewSuccess = false;
    },
    setCreateReviewSuccess: (state, action: PayloadAction<boolean>) => {
      state.createReviewSuccess = action.payload;
    },
    createReview: (state, action: PayloadAction<MovieReview>) => {
      if (!action.payload.id) {
        state.createReviewLoading = true;
        state.createReviewError = null;
      }
    },
    setFetchMoviewsError: (state, action: PayloadAction<string | null>) => {
      state.fetchMoviewsError = action.payload;
      state.loadingMovies = false;
      state.loadingMovieReviews = false;
    },
    fetchCurrentUser: (state) => {
      state.loadingCurrentUser = true;
      state.currentUserError = null;
    },
    setCurrentUser: (state, action: PayloadAction<User | null>) => {
      state.currentUser = action.payload;
      state.loadingCurrentUser = false;
    },
    setCurrentUserError: (state, action: PayloadAction<string | null>) => {
      state.currentUserError = action.payload;
      state.loadingCurrentUser = false;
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