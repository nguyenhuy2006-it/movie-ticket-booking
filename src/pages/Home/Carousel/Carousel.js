import clsx from "clsx";
import styles from "./Carousel.module.scss";

import testBanner from '~/assets/testBanner.jpg'
import Button from "~/components/Button/Button";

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

                    <Button content={"Đặt vé ngay"}/>
                </div>
            </div>
        </div>
    );
}

export default Carousel;
