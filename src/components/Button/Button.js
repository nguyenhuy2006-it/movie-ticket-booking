import clsx from 'clsx';
import styles from './Button.module.scss';

function Button({ content, size="medium" }) {
    return (
        <div className={clsx(styles.wrapper)}>
            <button className={clsx(styles.bookingBtn, styles[size])}>{content}</button>
        </div>
    );
}

export default Button;
