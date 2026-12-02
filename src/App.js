import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home/Home';
import Error from './pages/Error/Error';
import Payment from './pages/Payment/Payment';
import Footer from './layouts/components/FooterCpn/Footer';
import Header from './layouts/components/HeaderCpn/Header/Header';

function App() {
    return (
        <BrowserRouter>
            <div className="App">
                <Header />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/Thanh-toan" element={<Payment />} />
                    <Route path="*" element={<Error />} />
                </Routes>
                <Footer />
            </div>
        </BrowserRouter>
    );
}

export default App;
