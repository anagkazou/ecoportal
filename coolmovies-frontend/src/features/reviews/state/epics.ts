import { Epic, StateObservable } from 'redux-observable';
import { filter, switchMap } from 'rxjs/operators';
import { actions, Movie, SliceAction } from './slice';
import { RootState } from '../../../state/store';
import { EpicDependencies } from '../../../state/types';
import { AllMovieReviewsDocument, AllMovieReviewsQuery, AllMovieReviewsQueryResult, AllMovieReviewsQueryVariables, AllMoviesDocument, AllMoviesQuery, AllMoviesQueryResult, AllMoviesQueryVariables, CreateMovieReviewDocument, CreateMovieReviewMutation, CreateMovieReviewMutationResult, CreateMovieReviewMutationVariables, CurrentUserDocument, CurrentUserQuery, CurrentUserQueryResult, CurrentUserQueryVariables } from "../../../generated/graphql";

export const fetchAllMoviesEpic: Epic<SliceAction[keyof SliceAction], any, RootState, EpicDependencies> = (action$, state$, { client }) => 
  action$.pipe(
    filter(actions.fetchMovies.match),
    switchMap(async ()=> {
      try{
        const response  = await client.query<AllMoviesQuery, AllMoviesQueryVariables>({
          query: AllMoviesDocument,
          fetchPolicy: 'network-only',
        });
        const movies = (response.data?.allMovies?.nodes || [])
        return actions.setMovies(movies as Movie []);
      } catch (error: any) {
        return actions.setFetchMoviewsError((error as Error).message);
      }
    })
);

export const fetchAllMovieReviewsEpic: Epic<SliceAction[keyof SliceAction], any, RootState, EpicDependencies> = 
(action$, state$, { client }) => action$.pipe(
  filter(actions.fetchMovieReviews.match),
  switchMap(async ()=> {
    try{
      const response = await client.query<AllMovieReviewsQuery, AllMovieReviewsQueryVariables>({
        query: AllMovieReviewsDocument,
        fetchPolicy: 'network-only',
      });
      return actions.setMovieReviews((response.data?.allMovieReviews?.nodes || []).filter((review): review is NonNullable<typeof review> => review !== null).map(review => ({ ...review, body: review.body ?? null })) as any);
    } catch (error: any) {
      return actions.setFetchMoviewsError((error as Error).message);
    }
  })
);

export const fetchCurrentUserEpic: Epic<SliceAction[keyof SliceAction], any, RootState, EpicDependencies> = 
(action$, state$, { client }) => action$.pipe(
  filter(actions.fetchCurrentUser.match),
  switchMap(async ()=> {
    try{
      const response = await client.query<CurrentUserQuery, CurrentUserQueryVariables>({
        query: CurrentUserDocument,
        fetchPolicy: 'network-only',
      });
      return actions.setCurrentUser(response.data?.currentUser || null);
    } catch (error) {
      return actions.setCurrentUserError((error as Error).message);
    }
  })
);
  
export const createMovieReviewEpic: Epic<SliceAction[keyof SliceAction], any, RootState, EpicDependencies> = 
(action$, state$, { client }) => action$.pipe(
  filter(actions.createReview.match),
  switchMap(async (action) => {
    if (action.payload.id) {
      return actions.setCreateReviewError(null);
    }
    
    try{
      const response = await client.mutate<CreateMovieReviewMutation, CreateMovieReviewMutationVariables>({
        mutation: CreateMovieReviewDocument,
        variables: {
          input: {
            movieReview: {
              title: action.payload.title,
              body: action.payload.body,
              rating: action.payload.rating,
              movieId: action.payload.movieId,
              userReviewerId: state$.value.reviews.currentUser?.id,
            },
          },
        },
      });
      const movieReview = response.data?.createMovieReview?.movieReview;
      if (!movieReview) {
        return actions.setCreateReviewError('Failed to create review');
      }
    
      return actions.fetchMovieReviews();
    } catch (error: any) {
      return actions.setCreateReviewError((error as Error).message);
    }
  })
);
