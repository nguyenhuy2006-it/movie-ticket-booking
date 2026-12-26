import ShcheduleButton from '~/components/ScheduleButton/ScheduleButton';
import styles from './Booking.module.scss';
import clsx from 'clsx';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarDays, faCaretLeft, faCaretRight, faClock } from '@fortawesome/free-solid-svg-icons';
import moviePoster from '~/assets/testBanner.jpg';
import { useContext, useState } from 'react';
import { authContext } from '~/security/Security';

const weekDays = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
const dateSelected = 21;

function Booking() {
    const num = useContext(authContext);
    console.log(num);

    const [isActive, setIsActive] = useState(0);

    const handleClickActive = (index) => {
        setIsActive(index);
    };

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
                        <ShcheduleButton
                            key={index}
                            day={item}
                            dateSelected={dateSelected}
                            active={isActive === index}
                            onClick={() => handleClickActive(index)}
                        />
                    ))}
                    <button className={styles.iconRight}>
                        <FontAwesomeIcon icon={faCaretRight} />
                    </button>
                </div>
                <div className={styles.bookingContainer}>
                    <div className={styles.moviePanel}>
                        <div className={styles.movieCard}>
                            <img className={styles.poster} src={moviePoster} alt="Áp phích phim Avatar: Fire and Ash" />
                            <div className={styles.movieInfo}>
                                <span className={styles.movieTag}>ĐANG CHIẾU</span>
                                <h2>Avatar: Fire and Ash</h2>
                                <p className={styles.movieDescription}>
                                    Hành trình mới đưa gia đình Sully đến với tộc Tro, nơi họ phải đối mặt với những thử
                                    thách và lựa chọn chưa từng có.
                                </p>
                                <div className={styles.movieMeta}>
                                    <span>Phiêu lưu · Khoa học viễn tưởng</span>
                                    <span>192 phút</span>
                                </div>
                            </div>
                        </div>

                        <div className={styles.panelSection}>
                            <h2 className={styles.sectionTitle}>
                                <FontAwesomeIcon icon={faClock} />
                                Chọn giờ chiếu
                            </h2>
                            <div className={styles.timeList}>
                                <button>12:30</button>
                            </div>
                        </div>

                        <div className={styles.ticketSummary}>
                            <div className={styles.summaryHeading}>
                                <h2 className={styles.sectionTitle}>Vé đã chọn</h2>
                                <span className={styles.ticketCount}>5 vé</span>
                            </div>
                            <p className={styles.summaryDetail}>Vui lòng chọn ngày và giờ chiếu</p>
                            <p className={styles.selectedSeatList}>Chưa chọn ghế</p>
                            <div className={styles.totalRow}>
                                <span>Tổng tiền</span>
                                <strong>40 đ</strong>
                            </div>
                        </div>
                    </div>
                    <div className={styles.seatPanel}>
                        <div className={styles.seatPanelHeader}>
                            <div>
                                <p className={styles.eyebrow}>PHÒNG CHIẾU 01</p>
                                <h2>Chọn ghế</h2>
                            </div>
                            <span className={styles.seatPrice}>80.000đ / ghế</span>
                        </div>

                        <div className={styles.screenArea}>
                            <div className={styles.screen} aria-hidden="true" />
                            <span>MÀN HÌNH</span>
                        </div>

                        <div className={styles.seatMap} aria-label="Sơ đồ ghế">
                            <div className={styles.seatRow}>
                                <span className={styles.rowLabel}>A</span>
                                <button className={styles.seat}>A1</button>
                                <button className={styles.seat}>A2</button>
                                <button className={styles.seat}>A3</button>
                                <button className={styles.seat}>A4</button>
                                <span className={styles.aisle} />
                                <button className={styles.seat}>A5</button>
                                <button className={styles.seat}>A6</button>
                                <button className={clsx(styles.seat, styles.seatBooked)} disabled>
                                    A7
                                </button>
                                <button className={styles.seat}>A8</button>
                                <span className={styles.rowLabel}>A</span>
                            </div>
                            <div className={styles.seatRow}>
                                <span className={styles.rowLabel}>B</span>
                                <button className={styles.seat}>B1</button>
                                <button className={styles.seat}>B2</button>
                                <button className={styles.seat}>B3</button>
                                <button className={clsx(styles.seat, styles.seatSelected)}>B4</button>
                                <span className={styles.aisle} />
                                <button className={styles.seat}>B5</button>
                                <button className={styles.seat}>B6</button>
                                <button className={styles.seat}>B7</button>
                                <button className={styles.seat}>B8</button>
                                <span className={styles.rowLabel}>B</span>
                            </div>
                            <div className={styles.seatRow}>
                                <span className={styles.rowLabel}>C</span>
                                <button className={styles.seat}>C1</button>
                                <button className={styles.seat}>C2</button>
                                <button className={styles.seat}>C3</button>
                                <button className={styles.seat}>C4</button>
                                <span className={styles.aisle} />
                                <button className={styles.seat}>C5</button>
                                <button className={styles.seat}>C6</button>
                                <button className={styles.seat}>C7</button>
                                <button className={styles.seat}>C8</button>
                                <span className={styles.rowLabel}>C</span>
                            </div>
                            <div className={styles.seatRow}>
                                <span className={styles.rowLabel}>D</span>
                                <button className={styles.seat}>D1</button>
                                <button className={`${styles.seat} ${styles.seatBooked}`} disabled>
                                    D2
                                </button>
                                <button className={styles.seat}>D3</button>
                                <button className={styles.seat}>D4</button>
                                <span className={styles.aisle} />
                                <button className={styles.seat}>D5</button>
                                <button className={styles.seat}>D6</button>
                                <button className={styles.seat}>D7</button>
                                <button className={styles.seat}>D8</button>
                                <span className={styles.rowLabel}>D</span>
                            </div>
                            <div className={styles.seatRow}>
                                <span className={styles.rowLabel}>E</span>
                                <button className={styles.seat}>E1</button>
                                <button className={styles.seat}>E2</button>
                                <button className={styles.seat}>E3</button>
                                <button className={styles.seat}>E4</button>
                                <span className={styles.aisle} />
                                <button className={styles.seat}>E5</button>
                                <button className={styles.seat}>E6</button>
                                <button className={styles.seat}>E7</button>
                                <button className={styles.seat}>E8</button>
                                <span className={styles.rowLabel}>E</span>
                            </div>
                        </div>

                        <div className={styles.legend}>
                            <span>
                                <i className={styles.legendAvailable} /> Còn trống
                            </span>
                            <span>
                                <i className={styles.legendSelected} /> Đang chọn
                            </span>
                            <span>
                                <i className={styles.legendBooked} /> Đã đặt
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Booking;
