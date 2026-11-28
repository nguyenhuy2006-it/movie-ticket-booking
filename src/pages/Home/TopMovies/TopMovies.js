import clsx from 'clsx';
import styles from './TopMovies.module.scss';

import testBanner from '~/assets/testBanner.jpg'

function TopMovies() {
    const topMovies = [
        {
            id: 1,
            name: 'AVATAR: FIRE AND ASH',
            genre: 'Hành động, Phiêu lưu',
            duration: '192 phút',
            background: testBanner,
        },
        {
            id: 2,
            name: 'ZOOTOPIA 2',
            genre: 'Hoạt hình, Hài',
            duration: '108 phút',
            background: testBanner,
        },
        {
            id: 3,
            name: 'NOW YOU SEE ME',
            genre: 'Hành động, Tội phạm',
            duration: '112 phút',
            background: testBanner,
        },
        {
            id: 4,
            name: 'WICKED',
            genre: 'Nhạc kịch, Giả tưởng',
            duration: '160 phút',
            background: testBanner,
        },
        {
            id: 5,
            name: "FIVE NIGHTS AT FREDDY'S",
            genre: 'Kinh dị',
            duration: '104 phút',
            background: testBanner,
        },
    ];
    return (
        <div className={styles.wrapper}>
            <h2 className={styles.heading}>TOP 5 PHIM HOT TUẦN NÀY</h2>

            <div className={styles.movieList}>
                {topMovies.map((movie, index) => (
                    <div className={styles.movieItem} key={movie.id}>
                        <div className={styles.poster}>
                            <img src={movie.background} alt={movie.name} />
                        </div>

                        <div className={styles.movieInfo}>
                            <span className={styles.rank}>{index + 1}</span>

                            <div className={styles.details}>
                                <h3>{movie.name}</h3>
                                <p>{movie.genre}</p>
                                <span>{movie.duration}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default TopMovies;
