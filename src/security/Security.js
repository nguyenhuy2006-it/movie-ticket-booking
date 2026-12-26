import { createContext, useState } from 'react';

export const authContext = createContext();

function Security({ children }) {
    const [number, setNumber] = useState(0);

    return <authContext.Provider value={number}>{children}</authContext.Provider>;
}

export default Security;
