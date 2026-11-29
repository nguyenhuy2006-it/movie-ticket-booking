import clsx from 'clsx';
import styles from './Button.module.scss';

function Button({ content }) {
    return (
        <div className={clsx(styles.wrapper)}>
            <div className={styles.bookingBtn}>{content}</div>
        </div>
    );
}

export default Button;
