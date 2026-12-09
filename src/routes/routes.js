import Home from '~/pages/Home/Home';
import Auth from '~/pages/Auth/Auth';
import Error from '~/pages/Error/Error';
import Booking from '~/pages/Booking/Booking';

const routes = {
    home: '/',
    login: '/login',
    signup: '/signup',
    booking: '/booking',
    error: '*',
};

const publicRouters = [
    { path: routes.home, component: Home },
    { path: routes.login, component: Auth },
    { path: routes.signup, component: Auth },
    { path: routes.booking, component: Booking },
    { path: routes.error, component: Error },
];

const privateRouters = [];

export { publicRouters, publicRouters };
