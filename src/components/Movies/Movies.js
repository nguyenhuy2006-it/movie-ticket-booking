import clsx from 'clsx';
import styles from './Movies.module.scss';

import testBanner from '~/assets/testBanner.jpg'
import Button from '../Button/Button';

function Movies() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.thumb} style={{ backgroundImage: `url(${testBanner})`, }}></div>
            <div className={styles.infor}>
                <div className={styles.name}>
                    Name movie
                </div>
                <div className={styles.genre}>
                    Genre movie
                </div>
                <Button content={"Đặt vé ngay"}/>
            </div>
        </div>
    );
}

export default Movies;
