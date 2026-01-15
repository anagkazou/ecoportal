import { css } from '@emotion/react';
import { Paper, Typography } from '@mui/material';
import { memo, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../state/store';
import ReviewList from '../components/ReviewList/ReviewList';
import { actions } from '../state/slice';


const Reviews = () => {
    const dispatch = useAppDispatch();
    const { fetchMoviewsError } = useAppSelector((state) => state.reviews);

  
    
    return (
        <div css={styles.root}>
            <Paper elevation={3} css={styles.navBar}>
                <Typography variant="h6" component="h1">
                    CoolMovies Reviews
                </Typography>
            </Paper>

            <div css={styles.body}>
                <Typography variant="h1" css={styles.heading}>
                    Movie Reviews
                </Typography>
                <Typography variant="subtitle1" css={styles.subtitle}>
                    Browse reviews and share your thoughts on your favorite movies.
                </Typography>

                {fetchMoviewsError && (
                    <Paper css={styles.errorPaper} elevation={1}>
                        <Typography color="error" variant="body1">
                            {fetchMoviewsError}
                        </Typography>
                    </Paper>
                )}

                <div css={styles.content}>
                    <div css={styles.reviewsSection}>
                        <Typography variant="h4" component="h2" css={styles.sectionTitle}>
                            All Reviews
                        </Typography>
                        <ReviewList />
                    </div>

                    <div css={styles.formSection}>
                        {/* <ReviewForm  /> */}
                    </div>
                </div>
            </div>
        </div>
    );
};

const styles = {
    root: css({
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    }),
    navBar: css({
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        height: 64,
        alignSelf: 'stretch',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        borderRadius: 0,
        '& h6': {
            color: 'white',
            fontWeight: 600,
        },
    }),
    body: css({
        alignSelf: 'stretch',
        padding: 32,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        maxWidth: 1200,
        margin: '0 auto',
        width: '100%',
    }),
    heading: css({
        marginTop: 16,
        fontSize: '2.75rem',
        textAlign: 'center',
        fontWeight: 600,
    }),
    subtitle: css({
        fontWeight: 300,
        textAlign: 'center',
        maxWidth: 600,
        margin: '24px 0',
        color: 'rgba(0, 0, 0, 0.6)',
    }),
    errorPaper: css({
        padding: 16,
        marginBottom: 24,
        backgroundColor: '#ffebee',
        width: '100%',
        maxWidth: 800,
    }),
    content: css({
        display: 'grid',
        gridTemplateColumns: '1fr 400px',
        gap: 32,
        width: '100%',
        marginTop: 24,
        '@media (max-width: 960px)': {
            gridTemplateColumns: '1fr',
        },
    }),
    reviewsSection: css({
        minWidth: 0,
    }),
    formSection: css({
        '@media (max-width: 960px)': {
            order: -1,
        },
    }),
    sectionTitle: css({
        marginBottom: 24,
        fontSize: '1.5rem',
        fontWeight: 500,
    }),
};
export default memo(Reviews);

