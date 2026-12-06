import clsx from 'clsx';
import styles from './Auth.module.scss'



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

    return (
        <div className={styles.loginPage}>
            {/* LEFT: ASYMMETRIC GRID */}
            <div className={styles.gallery}>
                {images.map((image, index) => (
                    <div
                        key={index}
                        className={clsx(
                            styles.imageItem,
                            styles[`image${index + 1}`]
                        )}
                    >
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
                        <h1>Welcome Back!</h1>
                        <p>Sign in to continue your movie experience.</p>
                    </div>

                    <div className={styles.form}>
                        <div className={styles.formGroup}>
                            <label>Email Address</label>
                            <input type="email" placeholder="Enter your email" />
                        </div>

                        <div className={styles.formGroup}>
                            <label>Password</label>
                            <input type="password" placeholder="Enter your password" />
                        </div>

                        <div className={styles.forgotPassword}>
                            <a href="#">Forgot password?</a>
                        </div>

                        <button className={styles.loginButton}>
                            SIGN IN
                        </button>
                    </div>

                    <div className={styles.divider}>
                        <span>OR</span>
                    </div>

                    <button className={styles.googleButton}>
                        <span>G</span>
                        Continue with Google
                    </button>

                    <p className={styles.registerText}>
                        Don't have an account?
                        <a href="#"> Sign up</a>
                    </p>
                </div>
            </div>
        </div>
    );
    // return ( 
    //     <div className={styles.wrapper}>
            
    //     </div>
    // );
}

export default Auth;