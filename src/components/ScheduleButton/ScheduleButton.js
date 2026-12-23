import { useState } from 'react';
import styles from './ScheduleBtn.module.scss';
import clsx from 'clsx';

function ShcheduleButton({ day, dateSelected, active, onClick }) {
    return (
        <div className={clsx(styles.wrapper, { [styles.active]: active })}>
            <button className={styles.btn} onClick={onClick}>
                <span className={styles.day}>{day}</span>
                <span className={styles.dateSelected}>{dateSelected}</span>
            </button>
        </div>
    );
}

export default ShcheduleButton;
