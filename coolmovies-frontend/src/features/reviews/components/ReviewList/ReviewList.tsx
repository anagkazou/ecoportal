import { css } from '@emotion/react';
import {
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Rating,
  Typography,
} from '@mui/material';
import { useAppDispatch, useAppSelector } from '../../../../state';
import { memo, useEffect } from 'react';
import { actions, MovieReview } from '../../state/slice';

const ReviewList = () => {
    const dispatch = useAppDispatch();
    const { movieReviews: reviews } = useAppSelector((state) => state.reviews);
    console.log(reviews);
  const { fetchMoviewsError } = useAppSelector((state) => state.reviews);

  useEffect(() => {
    dispatch(actions.fetchMovieReviews());
}, [dispatch]); 

  if (fetchMoviewsError) {
    return (
      <div css={styles.loadingContainer}>
        <CircularProgress aria-label="Loading reviews" />
        <Typography variant="body1" css={styles.loadingText}>
          Loading reviews...
        </Typography>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <Card css={styles.emptyCard}>
        <CardContent>
          <Typography variant="body1" color="text.secondary" align="center">
            No reviews yet. Be the first to add a review!
          </Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <div css={styles.container}>
      {reviews.map((review) => (
        <Card key={review.id} css={styles.reviewCard} elevation={2}>
          <CardContent>
            <div css={styles.header}>
              <Typography variant="h6" component="h3" css={styles.title}>
                {review.title}
              </Typography>
              {review.rating !== null && review.rating !== undefined && (
                <div css={styles.ratingContainer}>
                  <Rating
                    value={review.rating}
                    readOnly
                    max={5}
                    size="small"
                    aria-label={`Rating: ${review.rating} out of 5`}
                  />
                  <Chip
                    label={`${review.rating}/5`}
                    size="small"
                    css={styles.ratingChip}
                  />
                </div>
              )}
            </div>

            {review.movieByMovieId && (
              <div css={styles.movieInfo}>
                {review.movieByMovieId.imgUrl && (
                  <CardMedia
                    component="img"
                    image={review.movieByMovieId.imgUrl || ''}
                    alt={`Poster for ${review.movieByMovieId.title}`}
                    css={styles.movieImage}
                  />
                )}
                <div css={styles.movieDetails}>
                  <Typography variant="subtitle1" component="h4">
                    {review.movieByMovieId.title}
                  </Typography>
                  {review.movieByMovieId.releaseDate && (
                    <Typography variant="caption" color="text.secondary">
                      Released: {new Date(review.movieByMovieId.releaseDate).getFullYear()}
                    </Typography>
                  )}
                </div>
              </div>
            )}

            {review.body && (
              <Typography
                variant="body2"
                color="text.secondary"
                css={styles.body}
              >
                {review.body}
              </Typography>
            )}

            <div css={styles.footer}>
              <Typography variant="caption" color="text.secondary">
                Reviewed by:{' '}
                {review.userByUserReviewerId?.name || 'Unknown'}
              </Typography>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

const styles = {
  container: css({
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
  }),
  loadingContainer: css({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 48,
    gap: 16,
  }),
  loadingText: css({
    marginTop: 16,
  }),
  emptyCard: css({
    marginTop: 24,
  }),
  reviewCard: css({
    marginBottom: 16,
  }),
  header: css({
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 16,
    flexWrap: 'wrap',
  }),
  title: css({
    flex: 1,
    minWidth: 200,
  }),
  ratingContainer: css({
    display: 'flex',
    alignItems: 'center',
    gap: 8,
  }),
  ratingChip: css({
    height: 24,
  }),
  movieInfo: css({
    display: 'flex',
    gap: 16,
    marginBottom: 12,
    alignItems: 'flex-start',
  }),
  movieImage: css({
    width: 80,
    height: 120,
    objectFit: 'cover',
    borderRadius: 4,
  }),
  movieDetails: css({
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
  }),
  body: css({
    marginTop: 12,
    marginBottom: 12,
    whiteSpace: 'pre-wrap',
  }),
  footer: css({
    marginTop: 8,
    paddingTop: 8,
    borderTop: '1px solid rgba(0, 0, 0, 0.12)',
  }),
};

export default memo(ReviewList);

