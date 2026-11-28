import clsx from "clsx";
import styles from "./Carousel.module.scss";

import testBanner from '~/assets/testBanner.jpg'

function Carousel() {
    return (
        <div className={clsx(styles.wrapper)}>
            <div className={clsx(styles.carousel)}>
                <div className={clsx(styles.slide)} style={{ backgroundImage: `url(${testBanner})`, }}></div>
                <div className={clsx(styles.content)}>
                    <span className={clsx(styles.subtitle)}>
                        PHIM ĐANG CHIẾU
                    </span>

                    <h1>Movie name</h1>

                    <p className={clsx(styles.description)}>
                        Movie description
                    </p>

                    <div className={clsx(styles.information)}>
                        <span>Movie genre</span>
                        <span>Movie duration</span>
                    </div>

                    <button className={clsx(styles.bookingBtn)}>
                        Đặt vé ngay
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Carousel;
