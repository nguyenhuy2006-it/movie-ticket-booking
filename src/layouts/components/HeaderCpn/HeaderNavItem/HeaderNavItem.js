import clsx from 'clsx';
import styles from './HeaderNavItem.module.scss'


function HeaderNavItem({ id, title }) {
    return ( 
        <button className={clsx(styles.btn)}>{title}</button>
    );
}

export default HeaderNavItem;