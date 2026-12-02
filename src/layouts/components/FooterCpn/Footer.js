import clsx from 'clsx';
import styles from './Footer.module.scss';
import Tippy from '@tippyjs/react';

function Footer() {
    return (
        <div className={styles.wrapper}>
            <div className={styles.container}>
                <div className={styles.contactNumber}>
                    <p>Hotline: 00000000000</p>
                </div>
                <div className={styles.contactIcon}>
                    <Tippy content="Liên hệ qua Instagram">
                        <i className={clsx(styles.icon, 'fa-brands fa-instagram')}></i>
                    </Tippy>
                    <Tippy content="Liên hệ qua Facebook">
                        <i className={clsx(styles.icon, 'fa-brands fa-facebook')}></i>
                    </Tippy>
                </div>
            </div>
        </div>
    );
}

export default Footer;
