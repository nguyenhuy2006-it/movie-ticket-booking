import { useState } from 'react';
import styles from './ScheduleBtn.module.scss';
import clsx from 'clsx';

function ShcheduleButton({ day, dateSelected }) {
    const [btnSelected, setBtnSelected] = useState(false);

    const handleClickActive = () => {
        setBtnSelected((prev) => !prev);
    };

    return (
        <div className={clsx(styles.wrapper, { [styles.active]: btnSelected })}>
            <button className={styles.btn} onClick={handleClickActive}>
                <span className={styles.day}>{day}</span>
                <span className={styles.dateSelected}>{dateSelected}</span>
            </button>
        </div>
    );
}

export default ShcheduleButton;
