import React from 'react';
import ProfileCard from './ProfileCard';
import './ProfileCard.css'; // ต้อง Import CSS เพื่อให้ Dark Mode ทำงานใน Preview

function App() {
    // ข้อมูลโปรไฟล์ตัวอย่าง
    const sampleProfile = {
        name: "ภูริณัฐ เต๋จ๊ะ",
        studentId: "67543210022-9",
        major: "วิศวกรรมซอฟต์แวร์",
        year: 2,
        age: 20,
        gpa: 3.75, // GPA สูงกว่า 3.6 เพื่อให้ได้ Gold Badge (Challenge 2)
        email: "phurinut_te67@live.rmutl.ac.th",
        hobbies: [
            "เขียนโค้ด",
            "เล่นเกม",
            "ดูหนัง",
            "ฟังเพลง",
            "ถ่ายภาพ", // เพิ่มงานอดิเรกให้ครบ 5 ชิ้นเพื่อให้ได้ Green Badge (Challenge 2)
        ],
        skills: [
            "JavaScript",
            "React.js",
            "HTML/CSS",
            "Python",
            "Git",
            "Node.js", // มี 6 skills เพื่อให้ได้ Blue Badge (Challenge 2)
            "Database (SQL)"
        ],
        // *** Challenge 1: เพิ่ม Social Links ***
        socialLinks: [
            { platform: 'GitHub', url: 'https://github.com/Oracle-ama10' },
            { platform: 'LinkedIn', url: 'https://linkedin.com/in/somchai-jaidee' },
            { platform: 'Portfolio', url: 'https://somchai.dev' },
        ],
    };

    return (
        <div style={{ 
            minHeight: '100vh', 
            background: 'linear-gradient(45deg, #f0f2f5 0%, #e8eaf6 100%)',
            padding: '20px',
            boxSizing: 'border-box'
        }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                <h1 style={{ 
                    color: '#333', 
                    fontSize: '32px',
                    margin: '20px 0',
                    fontFamily: 'Arial, sans-serif'
                }}>
                    🎓 Personal Profile Card
                </h1>
                <p style={{ color: '#666', fontSize: '16px', fontFamily: 'Arial, sans-serif' }}>
                    Lab 3.1 - ทำความรู้จักกับ React.js และ JSX (Challenge Complete)
                </p>
            </div>
            
            <ProfileCard profile={sampleProfile} />
        </div>
    );
}

export default App;
