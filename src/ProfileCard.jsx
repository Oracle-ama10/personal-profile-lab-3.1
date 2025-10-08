import React, { useState } from 'react'; // *** เพิ่ม useState เข้ามา ***
import './ProfileCard.css';

function ProfileCard({ profile }) {
    
    // ************ Challenge 2 & 3: States ************
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [viewCount, setViewCount] = useState(0);
    const [favoriteHobbies, setFavoriteHobbies] = useState([]);
    const [showContactForm, setShowContactForm] = useState(false);

    // ************ Helper Functions ************
    const getInitials = (name) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase();
    };

    // ************ Challenge 2: Theme Toggle Logic ************
    const toggleTheme = (e) => {
        e.stopPropagation(); // หยุด event bubble up 
        setIsDarkMode(prevMode => !prevMode);
    };

    // ************ Challenge 3: Interactive Logic ************
    const handleCardClick = () => {
        // เพิ่ม View Count เมื่อคลิกที่พื้นที่ว่างของการ์ด
        if (!showContactForm) { // นับวิวเฉพาะเมื่อฟอร์มปิดอยู่
            setViewCount(prevCount => prevCount + 1);
        }
    };
    
    const toggleFavoriteHobby = (hobby) => {
        setFavoriteHobbies(prevFavorites =>
            prevFavorites.includes(hobby)
                ? prevFavorites.filter(h => h !== hobby) // ลบออก
                : [...prevFavorites, hobby] // เพิ่มเข้า
        );
    };

    const handleSkillClick = (skill) => {
        // ใช้ console.log แทน alert เพื่อให้ดีขึ้น
        console.log(`${profile.name} มีความเชี่ยวชาญใน ${skill}!`);
    };

    const handleContactClick = () => {
        // แสดง Contact Form แทน alert
        setShowContactForm(true);
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        // แทนที่ด้วยการส่งข้อมูลจริง
        console.log('Message Sent! (Mock Submission)');
        setShowContactForm(false);
    };
    
    // กำหนด Class สำหรับ Dark Mode
    const cardClassName = `profile-card ${isDarkMode ? 'dark-mode' : ''}`;

    return (
        // Challenge 3: Card Click Event และ Class สำหรับ Dark Mode
        <div className={cardClassName} onClick={handleCardClick}>
            
            {/* Challenge 3: View Counter */}
            <div className="view-counter">
                👁️ Views: {viewCount}
            </div>

            {/* ส่วนหัว - รูปและชื่อ */}
            <div className="profile-header">
                {/* Challenge 2: Theme Toggle Button */}
                <button 
                    className="theme-toggle"
                    onClick={toggleTheme}
                >
                    {isDarkMode ? '☀️ Light' : '🌙 Dark'}
                </button>
                
                <div className="profile-avatar">
                    {getInitials(profile.name)}
                </div>
                <h1 className="profile-name">{profile.name}</h1>
                <div className="student-id">{profile.studentId}</div>
            </div>

            {/* ข้อมูลพื้นฐาน */}
            <div className="profile-info">
                <div className="info-item">
                    <div className="info-label">สาขา</div>
                    <div className="info-value">{profile.major}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">ชั้นปี</div>
                    <div className="info-value">{profile.year}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">อายุ</div>
                    <div className="info-value">{profile.age} ปี</div>
                </div>
                <div className="info-item">
                    <div className="info-label">เกรด</div>
                    <div className="info-value">
                        {profile.gpa.toFixed(2)}
                        {profile.gpa >= 3.5 && ' 🌟'}
                    </div>
                </div>
            </div>

            {/* Challenge 2: Achievement Badges */}
            <div className="profile-section">
                <h3>🏆 Achievements</h3>
                <div className="achievements">
                    {/* Badge 1: Gold - GPA >= 3.6 */}
                    {profile.gpa >= 3.6 && (
                        <span className="achievement-badge gold">
                            🌟 เกียรตินิยมยอดเยี่ยม
                        </span>
                    )}
                    {/* Badge 2: Blue - Skills >= 5 */}
                    {profile.skills.length >= 5 && (
                        <span className="achievement-badge blue">
                            💪 Multi-skilled Pro
                        </span>
                    )}
                    {/* Badge 3: Green - Hobbies >= 5 */}
                    {profile.hobbies.length >= 5 && (
                         <span className="achievement-badge green">
                            🧘 Work-Life Balance
                        </span>
                    )}
                </div>
            </div>

            {/* งานอดิเรก - Challenge 3: Interactive Hobbies */}
            <div className="profile-section">
                <h3>🎯 งานอดิเรก</h3>
                <ul className="hobbies-list">
                    {profile.hobbies.map((hobby, index) => (
                        <li 
                            key={index} 
                            // ใช้ Conditional Class เพื่อ Highlight favorite
                            className={`hobby-item ${favoriteHobbies.includes(hobby) ? 'favorite' : ''}`}
                            onClick={(e) => {
                                e.stopPropagation(); // ป้องกันไม่ให้ไป trigger handleCardClick
                                toggleFavoriteHobby(hobby);
                            }}
                        >
                            {hobby} {favoriteHobbies.includes(hobby) && '💖'}
                        </li>
                    ))}
                </ul>
            </div>

            {/* ทักษะ */}
            <div className="profile-section">
                <h3>💻 ทักษะ</h3>
                <div className="skills">
                    {profile.skills.map((skill, index) => (
                        <div 
                            key={index} 
                            className="skill-tag"
                            onClick={(e) => {
                                e.stopPropagation(); // ป้องกันไม่ให้ไป trigger handleCardClick
                                handleSkillClick(skill);
                            }}
                        >
                            {skill}
                        </div>
                    ))}
                </div>
            </div>

            {/* Challenge 1: Social Links */}
            {profile.socialLinks && profile.socialLinks.length > 0 && (
                <div className="profile-section">
                    <h3>🌐 Social Media</h3>
                    <div className="social-links">
                        {/* TODO: ใช้ .map() แสดงรายการ social links */}
                        {profile.socialLinks.map((link, index) => (
                            <a 
                                key={index} 
                                href={link.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="social-link"
                                onClick={(e) => e.stopPropagation()} // ป้องกัน cardClick
                            >
                                {link.platform}
                            </a>
                        ))}
                    </div>
                </div>
            )}


            {/* Challenge 3: Contact Form (Conditional Rendering) */}
            {showContactForm ? (
                <div className="contact-form-container">
                    <h3>ติดต่อ {profile.name}</h3>
                    <form onSubmit={handleFormSubmit} className="contact-form">
                        <input type="text" placeholder="ชื่อของคุณ" required />
                        <input type="email" placeholder="อีเมลของคุณ" required />
                        <textarea placeholder="ข้อความ" rows="3" required></textarea>
                        <button type="submit" className="contact-button submit-form">
                            ส่งข้อความ 🚀
                        </button>
                        <button 
                            type="button" 
                            className="contact-button close-form"
                            onClick={() => setShowContactForm(false)}
                        >
                            ยกเลิก
                        </button>
                    </form>
                </div>
            ) : (
                /* ปุ่ม Contact (แสดงเมื่อฟอร์มไม่ถูกเปิด) */
                <button 
                    className="contact-button"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleContactClick();
                    }}
                >
                    📧 ติดต่อ {profile.name}
                </button>
            )}

        </div>
    );
}

export default ProfileCard;
