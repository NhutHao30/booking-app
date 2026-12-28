import { CONFIG_APP } from '../utils/constants.js'
import '../assets/front/fontawesome-free-6.6.0/fontawesome-free-6.6.0-web/css/all.min.css'
import '../css/signup-style.css'
import { useState } from 'react'

function SignupPage() {

    //mảng sport rỗng dùng để thêm class khi selection
    const [sportSelection, setSportSlection] = useState([]);
    //mảng sport dùng để render giao diện cho việc selection
    const sportList = ['Cầu lông', 'Pickleball', 'Bóng đá mini', 'Tennis'];

    //hàm xử lý selection khi người dùng chọn sport
    const handleSelection = (sport) => {
        if(sportSelection.includes(sport)) {
            setSportSlection(sportSelection.filter((item) => item !== sport));
        }
        else {
            setSportSlection([...sportSelection, sport]);
        }
    }

    return (
        <signupPage>
            <main className='signupPage-main'>
                <header className='signupPage-header'>
                    <icon>
                        <i className="fa-regular fa-calendar"></i>
                    </icon>
                    <span>{CONFIG_APP.NAME}</span>
                </header>
                <section style={{ display: 'flex', flexDirection: 'column', margin: '0 60px', }}>
                    <h1 className='Title display-lg'>Tạo tài khoản miễn phí</h1>
                    <span className='Description'>Đặt sân thể thao yêu thích chỉ trong 30 giây</span>
                    <form style={{ marginTop: '20px', }}>
                        <label htmlFor='inputName' className='LabelInput'>Họ và tên</label>
                        <div className='inputBlock'>
                            <i className="fa-regular fa-user"></i>

                            <input placeholder='Nhập họ và tên' id='inputName' />
                        </div>
                        <label htmlFor='inputPhone' className='LabelInput'>Số điện thoại</label>
                        <div className='inputBlock'>
                            <i className="fa-solid fa-phone"></i>
                            <input placeholder='Nhập số điện thoại' id='inputPhone' />
                        </div>
                        <label htmlFor='inputEmail' className='LabelInput'>Email</label>
                        <div className='inputBlock'>
                            <i className="fa-regular fa-envelope"></i>
                            <input placeholder='Nhập email' id='inputEmail' />
                        </div>
                        <text>Chúng tôi sẽ gửi mã QR đặt sân qua email này.</text>
                        <label htmlFor='inputPassword' className='LabelInput'>Mật khẩu</label>
                        <div className='inputBlock'>
                            <i className="fa-solid fa-lock"></i>
                            <input placeholder='Tạo mật khẩu' id='inputPassword' />
                            <text></text>
                        </div>
                        <label htmlFor='inputConfirmPassword' className='LabelInput'>Xác nhận mật khẩu</label>
                        <div className='inputBlock'>
                            <i className="fa-solid fa-lock"></i>
                            <input placeholder='Xác nhận mật khẩu' id='inputConfirmPassword' />
                            <text></text>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', }}>
                            <label className='labelInput'>Môn bạn hay chơi (tùy chọn)</label>
                            <div className='inputOption'>
                                {sportList.map((item) => {
                                    return(
                                        <button
                                            key={item}
                                            type='button'
                                            style={{cursor: 'pointer'}}
                                            onClick={() => {handleSelection(item)}}
                                            className={sportSelection.includes(item) ? 'activeSignup' : 'notActiveSignup'}
                                        >
                                            {item}
                                        </button>
                                    )
                                })}
                            </div>
                        </div>
                        <div>
                            <div className="checkbox">
                                <input type="checkbox" id="remember" />
                                <label style={{ cursor: 'pointer', fontSize: '13px', }} htmlFor="remember">Tôi đồng ý với
                                    <span style={{ cursor: 'pointer', color: 'var(--primary-40)', margin: '0 4px' }}>
                                        Điều khoản
                                    </span>
                                    và
                                    <span style={{ cursor: 'pointer', color: 'var(--primary-40)', margin: '0 4px' }}>
                                        Chính sách bảo mật
                                    </span>
                                </label>
                            </div>
                        </div>
                        <button type="submit" className="btn-login">Đăng ký</button>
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
                    <div style={{ display: 'flex', justifyContent: 'center', width: '100%', alignItems: 'center', gap: '8px', margin: '10px 0' }}>
                        <span style={{ fontSize: '16px', opacity: '0.6' }}>Đã có tài khoản</span>
                        <a href="/login" className="btnSignUp">Đăng nhập</a>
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
            <div className='signupPage-aside'>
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
        </signupPage>
    )
}

export default SignupPage