import clsx from "clsx";
import Carousel from "./Carousel/Carousel";
import styles from './HomePage.module.scss'
import TopMovies from "./TopMovies/TopMovies";

function Home() {
    return ( 
        <div className={clsx(styles.wrapper)} >
            <Carousel />
            <TopMovies />
        </div>
    );
}

export default Home;
