import clsx from 'clsx';
import styles from './Logo.module.scss';

import '@fortawesome/fontawesome-free/css/all.min.css';

function Logo() {
    return (
        <div className={clsx(styles.wrapper)}>
            <div className={clsx(styles.logoText)}>
                <span>Book</span>

                <span className={clsx(styles.myText)}>
                    <i className={clsx(styles.logoIcon, 'fa-solid fa-ticket-simple')}></i>
                    <span className={clsx(styles.my)}>my</span>
                </span>

                <span>Ticket</span>
            </div>
        </div>
    );
}

export default Logo;
