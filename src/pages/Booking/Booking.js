import ShcheduleButton from '~/components/ScheduleButton/ScheduleButton';
import styles from './Booking.module.scss';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarDays, faCaretLeft, faCaretRight } from '@fortawesome/free-solid-svg-icons';

const weekDays = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const dateSelected = 21;

function Booking() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.content}>
                <div className={styles.pageHeader}>
                    <div>
                        <p className={styles.eyebrow}>ĐẶT VÉ XEM PHIM</p>
                        <h1>Chọn suất chiếu</h1>
                    </div>
                    <div className={styles.dateCaption}>
                        <FontAwesomeIcon icon={faCalendarDays} />
                        <span>Ngay chon</span>
                    </div>
                </div>
                <div className={styles.schedule}>
                    <button className={styles.iconLeft}>
                        <FontAwesomeIcon icon={faCaretLeft} />
                    </button>
                    {weekDays.map((item, index) => (
                        <ShcheduleButton key={index} day={item} dateSelected={dateSelected} />
                    ))}
                    <button className={styles.iconRight}>
                        <FontAwesomeIcon icon={faCaretRight} />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Booking;
