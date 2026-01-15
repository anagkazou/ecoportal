import { combineEpics } from 'redux-observable';
import { createMovieReviewEpic, fetchAllMovieReviewsEpic, fetchAllMoviesEpic, fetchCurrentUserEpic } from './epics';

export { default as reviewsSlice } from './slice';
export { fetchAllMoviesEpic, fetchAllMovieReviewsEpic, fetchCurrentUserEpic, createMovieReviewEpic } from './epics';
export { actions as reviewsActions } from './slice';
export const reviewsEpics = combineEpics(fetchAllMoviesEpic, fetchAllMovieReviewsEpic, fetchCurrentUserEpic, createMovieReviewEpic);