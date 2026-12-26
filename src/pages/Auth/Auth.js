import clsx from 'clsx';
import styles from './Auth.module.scss';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Auth() {
    const images = [
        'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800',
        'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=800',
        'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800',
        'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=800',
        'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800',
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800',
        'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800',
        'https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800',
    ];

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [haveAccount, setAccount] = useState(false);
    const [isErrorMessage, setErrorMessage] = useState(false);

    const navigate = useNavigate();

    const handleAccountUser = () => setAccount((prev) => !prev);

    const hanldeAuthentication = (e) => {
        e.preventDefault();
        if (username === 'huy' && password === '123') {
            navigate('/');
            setErrorMessage(true);
        } else {
            setErrorMessage(false);
        }
    };

    return (
        <div className={styles.loginPage}>
            {/* LEFT: ASYMMETRIC GRID */}
            <div className={styles.gallery}>
                {images.map((image, index) => (
                    <div key={index} className={clsx(styles.imageItem, styles[`image${index + 1}`])}>
                        <img src={image} alt={`Cinema ${index + 1}`} />
                    </div>
                ))}
            </div>

            {/* RIGHT: LOGIN */}
            <div className={styles.loginContainer}>
                <div className={styles.loginContent}>
                    <div className={styles.logo}>
                        <span>BOOK</span>
                        <span className={styles.logoHighlight}>MY</span>
                        <span>TICKET</span>
                    </div>

                    <div className={styles.heading}>
                        <h1>Xin chào!</h1>
                        <p>Đăng nhập để tiếp tục đặt vé xem phim.</p>
                    </div>

                    <form className={styles.form} onSubmit={hanldeAuthentication}>
                        {haveAccount && (
                            <div className={styles.formGroup}>
                                <label>Liên hệ</label>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="Điền số điện thoại"
                                />
                            </div>
                        )}

                        <div className={styles.formGroup}>
                            <label>Tên đăng nhập</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Điền tên của bạn"
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Nhập mật khẩu"
                            />
                        </div>

                        <div className={styles.forgotPassword}>
                            <a href="#">Quên mật khẩu</a>
                        </div>

                        {!isErrorMessage && <p className={styles.errorMessage}>Tên đăng nhập hoặc mật khẩu sai</p>}

                        <button type="submit" className={styles.loginButton}>
                            {haveAccount ? 'Đăng Ký' : 'Đăng Nhập'}
                        </button>
                    </form>

                    <div className={styles.divider}>
                        <span>OR</span>
                    </div>

                    <p className={styles.registerText}>
                        {haveAccount ? '' : 'Chưa'} Có Tài Khoản?
                        <button onClick={handleAccountUser}>{haveAccount ? 'Đăng Nhập' : 'Đăng Ký'}</button>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Auth;
