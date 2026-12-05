import { CONFIG_APP } from '../utils/constants.js'
import '../assets/front/fontawesome-free-6.6.0/fontawesome-free-6.6.0-web/css/all.min.css'
import '../css/login-style.css'
import { useState } from 'react'

function LoginPage() {
    const [selectedButton, setSelectedButton] = useState('buttonSelected');

    return (
        <>
            <div className="loginPage">
                <main class="">
                    <header className=''>
                        <icon>
                            <i class="fa-regular fa-calendar"></i>
                        </icon>
                        <span>{CONFIG_APP.NAME}</span>
                    </header>
                    <section class=" mt-10">
                        <h1>Chào mừng trở lại</h1>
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
                        <form>
                            {/* 1. Tự động đổi chữ trên Label */}
                            <label htmlFor="accountid">
                                {selectedButton === 'buttonSelected' ? 'Email' : 'Số điện thoại'}
                            </label>

                            <div className='inputBlockAcountId'>
                                {selectedButton === 'buttonSelected' ? <i class="fa-regular fa-envelope"></i> : <i class="fa-solid fa-phone"></i>}
                                {/* 2. Thêm key={selectedButton} để React tự động xóa chữ cũ khi đổi tab */}
                                <input
                                    key={selectedButton}
                                    type={selectedButton === 'buttonSelected' ? 'email' : 'tel'}
                                    id="accountid"
                                    placeholder={
                                        selectedButton === 'buttonSelected'
                                            ? 'Nhập email của bạn'
                                            : 'Nhập số điện thoại của bạn'
                                    }
                                />
                            </div>

                            <label htmlFor="passwordid">Mật khẩu</label>
                            <div className='inputBlockPassword'>
                                <i class="fa-solid fa-lock"></i>
                                <input type="password" id="passwordid" placeholder="Nhập mật khẩu của bạn" />
                            </div>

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
                            <a href="/register" className="btnSignUp">Đăng ký ngay</a>
                        </div>
                    </section>
                    <footer className="footer">
                        <p>&copy; 2026 SânXanh</p>
                        <div>
                            <a href="">Điều khoản</a>
                            <a href="">bảo mật</a>
                        </div>
                    </footer>
                </main>
                <aside>
                    <div className="banner-overlay">
                        <img src="../src/assets/images/badminton.png" alt="SânXanh"></img>
                        <section>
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
                </aside>
            </div>
        </>
    )
}

export default LoginPage