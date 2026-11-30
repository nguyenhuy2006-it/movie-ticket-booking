import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './layouts/components/HeaderCpn/Header/Header';
import Home from './pages/Home/Home';
import Payment from './pages/Payment/Payment';

function App() {
    return (
        <BrowserRouter>
            <div className="App">
                <Header />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/Thanh-toan" element={<Payment />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

export default App;
