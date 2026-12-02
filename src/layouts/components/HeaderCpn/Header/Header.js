import clsx from "clsx";
import styles from "./Header.module.scss"
import Logo from "~/layouts/components/HeaderCpn/Logo/Logo";
import HeaderNavItem from "~/layouts/components/HeaderCpn/HeaderNavItem/HeaderNavItem";
import Search from "~/layouts/components/HeaderCpn/Search/Search";

import Tippy from '@tippyjs/react';
import 'tippy.js/dist/tippy.css';

const arrHeaderNavItem = [
    {id: 1, title: "Home"},
    {id: 2, title: "Upcoming Movies"},
    {id: 3, title: "City"},
    {id: 4, title: "Your Tickets"},
    {id: 5, title: "Theatres"}
]

function Header() {
    return ( 
        <div className={clsx(styles.wrapper)}>
            <Logo />
            <div className={clsx(styles.navItem)}>
                {
                    arrHeaderNavItem.map((item) => <HeaderNavItem key={item.id} title={item.title}/>)
                }
            </div>
            <div className={clsx(styles.actions)}>
                <Search />
                <div className={clsx(styles.actionsBtn)}>
                    <Tippy content="Thông báo">
                        <i className={clsx(styles.icon, "fa-solid fa-bell")}></i>
                    </Tippy>
                    <Tippy content="Thông tin cá nhân">
                        <i className={clsx(styles.icon, "fa-regular fa-circle-user")}></i>
                    </Tippy>
                </div>
            </div>
        </div>
    );
}

export default Header;