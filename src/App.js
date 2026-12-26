import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home/Home';
import Auth from './pages/Auth/Auth';
import Error from './pages/Error/Error';
import Security, { authContext } from './security/Security';
import Payment from './pages/Payment/Payment';
import Booking from './pages/Booking/Booking';
import DefaultLayout from './layouts/DefaultLayout/DefaultLayout';
import { useContext } from 'react';

function App() {
    return (
        <div className="App">
            <Security>
                <BrowserRouter>
                    <Routes>
                        <Route path="/Thanh-toan" element={<Payment />} />
                        <Route path="/login" element={<Auth />} />
                        <Route path="/booking" element={<Booking />} />
                        <Route
                            path="/"
                            element={
                                <DefaultLayout>
                                    <Home />
                                </DefaultLayout>
                            }
                        />
                        <Route path="*" element={<Error />} />
                    </Routes>
                </BrowserRouter>
            </Security>
        </div>
    );
}

export default App;
