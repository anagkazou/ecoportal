import { css } from '@emotion/react';
import {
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
  TextField,
  Typography,
} from '@mui/material';
import { useState, FormEvent, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../../state';
import { reviewsActions } from '../../state';
import { actions, Movie, MovieReview } from '../../state/slice';
import { memo } from 'react';

const ReviewForm = () => {
  const dispatch = useAppDispatch();
  const { createReviewLoading, loadingMovies, createReviewError, currentUser } = useAppSelector(
    (state) => state.reviews
  );
  const { movies } = useAppSelector((state) => state.reviews);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [rating, setRating] = useState<number | null>(null);
  const [movieId, setMovieId] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (!body.trim()) {
      newErrors.body = 'Review body is required';
    }
    if (!rating || rating < 1 || rating > 5) {
      newErrors.rating = 'Please select a rating between 1 and 5';
    }
    if (!movieId) {
      newErrors.movieId = 'Please select a movie';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    console.log("got here", validate(), currentUser);
    e.preventDefault();

    if (!validate() || !currentUser) {
      return;
    }
    console.log("got here 2");
    dispatch(
      reviewsActions.createReview({
        title: title.trim(),
        body: body.trim(),
        rating: rating!,
        movieId,
      } as MovieReview)
    );
  };

  useEffect(() => {
    dispatch(actions.fetchMovies());
  }, []);

  if (loadingMovies) {
    return (
      <div css={styles.card}>
        <CardContent>
          <CircularProgress aria-label="Loading movies" />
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
        <form onSubmit={handleSubmit} aria-label="Create movie review form">
          <FormControl
            fullWidth
            margin="normal"
            error={!!errors.movieId}
            required
          >
            <InputLabel id="movie-select-label">Movie</InputLabel>
            <Select
              labelId="movie-select-label"
              id="movie-select"
              value={movieId}
              label="Movie"
              onChange={(e) => {
                setMovieId(e.target.value);
                setErrors((prev) => ({ ...prev, movieId: '' }));
              }}
              aria-required="true"
              aria-invalid={!!errors.movieId}
              aria-describedby={errors.movieId ? 'movie-error' : undefined}
            >
              {movies?.map((movie) => (
                <MenuItem key={movie.id} value={movie.id}>
                  {movie.title}
                </MenuItem>
              ))}
            </Select>
            {errors.movieId && (
              <FormHelperText id="movie-error">
                {errors.movieId}
              </FormHelperText>
            )}
          </FormControl>

          <TextField
            fullWidth
            margin="normal"
            label="Review Title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setErrors((prev) => ({ ...prev, title: '' }));
            }}
            error={!!errors.title}
            helperText={errors.title}
            required
            aria-required="true"
            aria-invalid={!!errors.title}
            aria-describedby={errors.title ? 'title-error' : undefined}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Review Body"
            value={body}
            onChange={(e) => {
              setBody(e.target.value);
              setErrors((prev) => ({ ...prev, body: '' }));
            }}
            error={!!errors.body}
            helperText={errors.body}
            multiline
            rows={4}
            required
            aria-required="true"
            aria-invalid={!!errors.body}
            aria-describedby={errors.body ? 'body-error' : undefined}
          />

          <div css={styles.ratingContainer}>
            <Typography component="legend" css={styles.ratingLabel}>
              Rating
            </Typography>
            <Rating
              name="review-rating"
              value={rating}
              onChange={(_, newValue) => {
                setRating(newValue);
                setErrors((prev) => ({ ...prev, rating: '' }));
              }}
              max={5}
              aria-required="true"
              aria-invalid={!!errors.rating}
              aria-describedby={errors.rating ? 'rating-error' : undefined}
            />
            {errors.rating && (
              <FormHelperText error css={styles.ratingError}>
                {errors.rating}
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
            aria-label="Submit review"
          >
            {createReviewLoading ? 'Submitting...' : 'Submit Review'}
          </Button>
        </form>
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

