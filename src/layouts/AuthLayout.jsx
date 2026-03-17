import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
    return (
        <div style={styles.container}>
            <Outlet />
        </div>
    );
};

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(circle at top left, #2c3e50, #0f172a)',
    }
};

export default AuthLayout;
