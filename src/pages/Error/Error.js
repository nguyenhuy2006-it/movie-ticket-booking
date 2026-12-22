import { Link } from 'react-router-dom';
import styles from './Error.module.scss';

function Error() {
    return (
        <div className={styles.notFound}>
            <div className={styles.notFound__content}>
                <h1>404</h1>

                <h2>Oops! Page Not Found</h2>

                <p>Trang bạn đang tìm kiếm không tồn tại hoặc đã bị thay đổi địa chỉ.</p>

                <Link to="/" className={styles.notFound__button}>
                    Quay về trang chủ
                </Link>
            </div>
        </div>
    );
}

export default Error;
