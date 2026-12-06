import Footer from '~/layouts/components/FooterCpn/Footer';
import Header from '~/layouts/components/HeaderCpn/Header/Header';
import styles from './DefaultLayout.module.scss'

function DefaultLayout({ children }) {
    return ( 
        <div className={styles.wrapper}>
            <Header />
            <div className={styles.content}>
                {children}
            </div>
            <Footer />
        </div>
    );
}

export default DefaultLayout;