/// <reference types="react" />
import { type RatingProps as MuiRatingProps } from '@mui/material/Rating';
export type RatingProps = MuiRatingProps & {
    shortStyle?: boolean;
    reviewsAmount?: number;
};
/**
 * [API](https://mui.com/material-ui/api/rating/)
 *
 * [Demo](https://mui.com/material-ui/react-rating/)
 *
 * @example
 * <Rating value={5} />
 */
export default function Rating(defaultProps: RatingProps): JSX.Element;
