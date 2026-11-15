import clsx from "clsx";
import styles from './Search.module.scss'

function Search() {
    return ( 
        <div className={clsx(styles.wrapper)}>
            <div className={clsx(styles.searchInput)}>
                <i className={clsx(styles.searchIcon, "fa-solid fa-magnifying-glass")}></i>
                <input className={clsx(styles.searchText)} placeholder="Search here..."/>
            </div>
        </div>
    );
}

export default Search;