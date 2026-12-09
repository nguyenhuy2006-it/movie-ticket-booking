import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home/Home';
import Error from './pages/Error/Error';
import Payment from './pages/Payment/Payment';
import DefaultLayout from './layouts/DefaultLayout/DefaultLayout';
import Auth from './pages/Auth/Auth';
import Booking from './pages/Booking/Booking';

function App() {
    return (
        <BrowserRouter>
            <div className="App">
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
            </div>
        </BrowserRouter>
    );
}

export default App;
