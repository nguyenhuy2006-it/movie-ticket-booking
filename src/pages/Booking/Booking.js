import styles from './Booking.module.scss'
import ShcheduleButton from '~/components/ScheduleButton/ScheduleButton';



function Booking() {
    return ( 
        <div className={styles.wrapper}>
            <ShcheduleButton />
            {/* <div className={styles.shchedule}>

            </div> */}
        </div>
    );
}

export default Booking;