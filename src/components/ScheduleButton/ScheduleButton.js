import styles from './ScheduleBtn.module.scss'



function ShcheduleButton() {
    return ( 
        <div className={styles.wrapper}>
            <button className={styles.btn}>
                <span className={styles.day}>Mon</span>
                <span className={styles.dateBooking}>12</span>
            </button>
        </div>
    );
}

export default ShcheduleButton;