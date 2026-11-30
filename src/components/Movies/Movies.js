import styles from './Movies.module.scss';

import testBanner from '~/assets/testBanner.jpg';
import Button from '../Button/Button';

function Movies() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.thumb} style={{ backgroundImage: `url(${testBanner})` }}></div>
            <div className={styles.infor}>
                <div className={styles.name}>Name movie</div>
                <div className={styles.genre}>Genre movie</div>
                <div className={styles.action}>
                    <Button content={'Đặt vé ngay'} />
                    <Button content={'Chi tiết'} size={'small'} />
                </div>
            </div>
        </div>
    );
}

export default Movies;
