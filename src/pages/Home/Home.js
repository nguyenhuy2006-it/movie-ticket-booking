import clsx from "clsx";
import styles from './HomePage.module.scss'

function Home() {
    return ( 
        <div className={clsx(styles.wrapper)} >
            <div className={clsx(styles.hero)}></div>
        </div>
    );
}

export default Home;
