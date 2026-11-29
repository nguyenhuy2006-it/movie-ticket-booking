import clsx from "clsx";
import Carousel from "./Carousel/Carousel";
import styles from './HomePage.module.scss'
import TopMovies from "./TopMovies/TopMovies";
import Movies from "~/components/Movies/Movies";

function Home() {
    return ( 
        <div className={clsx(styles.wrapper)} >
            <Carousel />
            <TopMovies />
            <Movies />
        </div>
    );
}

export default Home;
