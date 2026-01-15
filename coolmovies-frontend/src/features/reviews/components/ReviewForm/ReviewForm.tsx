import { css } from '@emotion/react';
import {
  Alert,
  Button,
  Card,
  CardContent,
  CircularProgress,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Rating,
  Select,
  Snackbar,
  TextField,
  Typography,
} from '@mui/material';
import { useState, FormEvent, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../../state';
import { reviewsActions } from '../../state';
import { actions, Movie, MovieReview } from '../../state/slice';
import { memo } from 'react';

interface FormState {
  title: string;
  body: string;
  rating: number | null;
  movieId: string;
  errors: Record<string, string>;
}

const ReviewForm = () => {
  const dispatch = useAppDispatch();
  const { createReviewLoading, loadingMovies, createReviewError, createReviewSuccess, currentUser } = useAppSelector(
    (state) => state.reviews
  );
  const { movies } = useAppSelector((state) => state.reviews);
  const [formState, setFormState] = useState<FormState>({
    title: '',
    body: '',
    rating: null,
    movieId: '',
    errors: {},
  });

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formState.title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!formState.body.trim()) {
      newErrors.body = 'Review body is required';
    }
    if (!formState.rating || formState.rating < 1 || formState.rating > 5) {
      newErrors.rating = 'Please select a rating between 1 and 5';
    }
    if (!formState.movieId) {
      newErrors.movieId = 'Please select a movie';
    }

    setFormState((prev) => ({ ...prev, errors: newErrors }));
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate() || !currentUser) {
      return;
    }
    dispatch(
      reviewsActions.createReview({
        title: formState.title.trim(),
        body: formState.body.trim(),
        rating: formState.rating!,
        movieId: formState.movieId,
      } as MovieReview)
    );
  };

  useEffect(() => {
    dispatch(actions.fetchMovies());
  }, [dispatch]);

  useEffect(() => {
    if (createReviewSuccess) {
      setFormState({
        title: '',
        body: '',
        rating: null,
        movieId: '',
        errors: {},
      });
    }
  }, [createReviewSuccess]);

  const handleCloseSuccess = () => {
    dispatch(actions.setCreateReviewSuccess(false));
  };

  if (loadingMovies) {
    return (
      <div css={styles.card}>
        <CardContent>
          <CircularProgress  />
        </CardContent>
      </div>
    );
  }
  return (
    <Card css={styles.card} elevation={3}>
      <CardContent>
        <Typography variant="h5" component="h2" css={styles.title}>
          Add a Review
        </Typography>
        <form onSubmit={handleSubmit} >
          <FormControl
            fullWidth
            margin="normal"
            error={!!formState.errors.movieId}
            required
          >
            <InputLabel id="movie-select-label">Movie</InputLabel>
            <Select
              labelId="movie-select-label"
              id="movie-select"
              value={formState.movieId}
              label="Movie"
              onChange={(e) => {
                setFormState((prev) => ({
                  ...prev,
                  movieId: e.target.value,
                  errors: { ...prev.errors, movieId: '' },
                }));
              }}
              aria-controls="movie-select-listbox"
              aria-invalid={!!formState.errors.movieId}
              aria-describedby={formState.errors.movieId ? 'movie-error' : undefined}
            >
              {movies?.map((movie) => (
                <MenuItem key={movie.id} value={movie.id} aria-controls='movie-select-listbox'>
                  {movie.title}
                </MenuItem>
              ))}
            </Select>
            {formState.errors.movieId && (
              <FormHelperText id="movie-error">
                {formState.errors.movieId}
              </FormHelperText>
            )}
          </FormControl>

          <TextField
            fullWidth
            name="title"
            id="review-title"
            margin="normal"
            label="Review Title"
            value={formState.title}
            onChange={(e) => {
              setFormState((prev) => ({
                ...prev,
                title: e.target.value,
                errors: { ...prev.errors, title: '' },
              }));
            }}
            error={!!formState.errors.title}
            helperText={formState.errors.title}
            required
            aria-invalid={!!formState.errors.title}
            aria-describedby={formState.errors.title ? 'title-error' : undefined}
          />

          <TextField
            fullWidth
            name="body"
            id="review-body"
            margin="normal"
            label="Review Body"
            value={formState.body}
            onChange={(e) => {
              setFormState((prev) => ({
                ...prev,
                body: e.target.value,
                errors: { ...prev.errors, body: '' },
              }));
            }}
            error={!!formState.errors.body}
            helperText={formState.errors.body}
            multiline
            rows={4}
            required
            aria-invalid={!!formState.errors.body}
            aria-describedby={formState.errors.body ? 'body-error' : undefined}
          />

          <div css={styles.ratingContainer}>
            <Typography component="legend" id="rating-label" css={styles.ratingLabel}>
              Rating
            </Typography>
            <Rating
              name="review-rating"
              id="review-rating"
              value={formState.rating}
              onChange={(_, newValue) => {
                setFormState((prev) => ({
                  ...prev,
                  rating: newValue,
                  errors: { ...prev.errors, rating: '' },
                }));
              }}
              max={5}
              aria-invalid={!!formState.errors.rating}
              aria-describedby={formState.errors.rating ? 'rating-error' : undefined}
            />
            {formState.errors.rating && (
              <FormHelperText id="rating-error" error css={styles.ratingError}>
                {formState.errors.rating}
              </FormHelperText>
            )}
          </div>

          {createReviewError && (
            <Typography color="error" css={styles.error}>
              {createReviewError}
            </Typography>
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            css={styles.submitButton}
            disabled={createReviewLoading}
          >
            {createReviewLoading ? 'Submitting...' : 'Submit Review'}
          </Button>
        </form>
        <Snackbar
          open={createReviewSuccess}
          autoHideDuration={6000}
          onClose={handleCloseSuccess}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert onClose={handleCloseSuccess} severity="success" sx={{ width: '100%' }}>
            Review submitted successfully!
          </Alert>
        </Snackbar>
      </CardContent>
    </Card>
  );
};

const styles = {
  card: css({
    marginBottom: 24,
    position: 'relative',
  }),
  title: css({
    marginBottom: 16,
  }),
  ratingContainer: css({
    marginTop: 16,
    marginBottom: 8,
  }),
  ratingLabel: css({
    marginBottom: 8,
  }),
  ratingError: css({
    marginTop: 4,
  }),
  error: css({
    marginTop: 8,
    marginBottom: 8,
  }),
  submitButton: css({
    marginTop: 16,
  }),
};

export default memo(ReviewForm);

