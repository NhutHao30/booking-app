import { CONFIG_APP } from '../utils/constants.js'
import '../assets/front/fontawesome-free-6.6.0/fontawesome-free-6.6.0-web/css/all.min.css'
import '../css/login-style.css'
import { useState } from 'react'

function LoginPage() {
    const [selectedButton, setSelectedButton] = useState('buttonSelected');
    const [showPassword, setShowPassword] = useState(false);

    const [account, setAccount] = useState("");
    const [password, setPassword] = useState("");

    const [errors, setErrors] = useState({});

    const handleSwitchTab = (tab) => {
        setSelectedButton(tab);
        setAccount("");
        setErrors({});
    }

    const validateForm = () => {
        const newErrors = {};

        if (!account.trim()) {
            newErrors.account =
                selectedButton === "buttonSelected"
                    ? "Vui lòng nhập email của bạn"
                    : "Vui lòng nhập số điện thoại của bạn";
        } else if (selectedButton === "buttonSelected") {
            // Kiểm tra định dạng Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(account)) {
                newErrors.account = "Email không đúng định dạng (ví dụ: ten@sanxanh.vn)";
            }
        }
        else {
            // Kiểm tra định dạng Số điện thoại Việt Nam (10 số, bắt đầu bằng 03, 05, 07, 08, 09)
            const phoneRegex = /^(0[3|5|7|8|9])+([0-9]{8})$/;
            if (!phoneRegex.test(account.replace(/\s+/g, ""))) {
                newErrors.account = "Số điện thoại phải gồm 10 chữ số hợp lệ";
            }
        }
        // Kiểm tra Mật khẩu
        if (!password) {
            newErrors.password = "Vui lòng nhập mật khẩu";
        } else if (password.length < 6) {
            newErrors.password = "Mật khẩu phải có ít nhất 6 ký tự";
        }
        setErrors(newErrors);
        // Trả về true nếu không có lỗi nào
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault(); // Chặn trình duyệt tải lại trang

        if (validateForm()) {
            // Dữ liệu đã hợp lệ -> Thực hiện gọi API đăng nhập tại đây
            alert("Dữ liệu hợp lệ! Đang tiến hành đăng nhập...");
        }
    };

    return (
        <div className="loginPage">
            <div className="loginPage-main">
                <div className='loginPage-header'>
                    <icon>
                        <i className="fa-regular fa-calendar"></i>
                    </icon>
                    <span>{CONFIG_APP.NAME}</span>
                </div>
                <section className="loginPage-main__section mt-10">
                    <h1 className='display-lg'>Chào mừng trở lại</h1>
                    <p>Đăng nhập để quản lý lịch đặt sân của bạn</p>
                    <div className="buttonGroup">
                        <button onClick={() => { setSelectedButton("buttonSelected") }}
                            className={`${selectedButton === 'buttonSelected' ? 'buttonSelected' : ''}`}>
                            Email
                        </button>
                        <button onClick={() => { setSelectedButton("owner") }}
                            className={`${selectedButton === 'owner' ? 'buttonSelected' : ''}`}>
                            Số điện thoại
                        </button>
                    </div>
                    <form onSubmit={handleSubmit} noValidate>
                        {/* 1. Tự động đổi chữ trên Label */}
                        <label htmlFor="accountid">
                            {selectedButton === 'buttonSelected' ? 'Email' : 'Số điện thoại'}
                        </label>

                        <div className={`inputBlockAcountId ${errors.account ? "input-error" : ""}`}>
                            {selectedButton === 'buttonSelected'
                                ? (<i className="fa-regular fa-envelope"></i>)
                                : (<i className="fa-solid fa-phone"></i>)
                            }
                            {/* 2. Thêm key={selectedButton} để React tự động xóa chữ cũ khi đổi tab */}
                            <input
                                key={selectedButton}
                                type={selectedButton === 'buttonSelected' ? 'email' : 'tel'}
                                id="accountid"
                                value={account}
                                onChange={(e) => {
                                    setAccount(e.target.value);
                                    // Xóa thông báo lỗi ngay khi người dùng bắt đầu gõ sửa lại
                                    if (errors.account) setErrors({ ...errors, account: "" });
                                }}
                                placeholder={
                                    selectedButton === 'buttonSelected'
                                        ? 'Nhập email của bạn'
                                        : 'Nhập số điện thoại của bạn'
                                }
                            />
                        </div>
                        {errors.account && <p className="error-text">{errors.account}</p>}

                        <label htmlFor="passwordid">Mật khẩu</label>
                        <div className={`inputBlockPassword ${errors.password ? "input-error" : ""}`}>
                            <i className="fa-solid fa-lock"></i>
                            <input
                                type={showPassword ? "text" : "password"}
                                id="passwordid"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    if (errors.password) setErrors({ ...errors, password: "" });
                                }}
                                placeholder="Nhập mật khẩu của bạn"
                            />
                            <button
                                type='button'
                                style={{ border: 'none', backgroundColor: 'transparent', cursor: 'pointer' }}
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? (<i className="fa-regular fa-eye"></i>) : (<i className="fa-regular fa-eye-slash"></i>)}
                            </button>
                        </div>
                        {errors.password && <p className="error-text">{errors.password}</p>}

                        {/* Ghi nhớ & Quên mật khẩu */}        
                        <div style={{ display: 'flex', justifyContent: 'space-between', margin: '10px 0' }}>
                            <div className="checkbox">
                                <input type="checkbox" id="remember" />
                                <label style={{ cursor: 'pointer' }} htmlFor="remember">Ghi nhớ đăng nhập</label>
                            </div>
                            <a className="forgotPassword" href="/forgot-password">Quên mật khẩu?</a>
                        </div>

                        <button type="submit" className="btn-login">Đăng nhập</button>
                    </form>
                    <div style={{ display: 'flex', justifyContent: 'center', width: '100%', alignItems: 'center', gap: '4px', margin: '16px 0' }}>
                        <line></line>
                        <span id="or">hoặc</span>
                        <line></line>
                    </div>
                    <button className="btn-google">
                        <img src="../src/assets/images/google.png" alt="Google"></img>
                        <span>Tiếp tục với Google</span>
                    </button>
                    <button className="btn-facebook">
                        <img src="../src/assets/images/facebook.png" alt="Facebook"></img>
                        <span>Tiếp tục với Facebook</span>
                    </button>
                    <div style={{ display: 'flex', justifyContent: 'center', width: '100%', alignItems: 'center', gap: '8px', margin: '10px 0' }}>
                        <span style={{ fontSize: '16px', opacity: '0.6' }}>Bạn chưa có tài khoản?</span>
                        <a href="/signup" className="btnSignUp">Đăng ký ngay</a>
                    </div>
                </section>
                <footer className="footer">
                    <p>&copy; 2026 SânXanh</p>
                    <div>
                        <a href="">Điều khoản</a>
                        <a href="">bảo mật</a>
                    </div>
                </footer>
            </div>
            <div className='loginPage-aside'>
                <div className="banner-overlay">
                    <img src="../src/assets/images/badminton.png" alt="SânXanh"></img>
                    <section className='loginPage-aside__section'>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span className="dot"></span>
                            <span style={{ fontSize: '14px', fontWeight: '600', textTransform: 'uppercase', color: 'var(--accent-lime)' }}>Đặt sân thể thao số 1</span>
                        </div>
                        <span style={{}}>Hơn 120 sân • 15.000 lượt đặt mỗi tháng</span>
                        <div className="rating">
                            <ul className="rating-list">
                                <li className="rating-item">
                                    <span style={{ color: 'var(--accent-lime)' }}>120+</span>
                                    <span>Sân tiêu chuẩn</span>
                                </li>
                                <li className="rating-item">
                                    <span>15.000+</span>
                                    <span>Lượt đặt / tháng</span>
                                </li>
                                <li className="rating-item">
                                    <span>4.9★</span>
                                    <span>Đánh giá người chơi</span>
                                </li>
                            </ul>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}

export default LoginPage