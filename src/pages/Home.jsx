import "./home.css";
import student from "/img/student.png";

function Home() {
  return (
    <div className="profile-container">
      <div className="profile-card">
        <img
          src={student} // เปลี่ยนเป็น path รูปนักศึกษาของคุณ
          alt="student"
          className="profile-image"
        />
        <div className="profile-info">
          <h2>รหัสนักศึกษา: 67117379</h2>
          <h3>ชื่อ-สกุล: นายณัฐพงศ์ จุลละรุจิ</h3>
          <p>ชั้นปีที่ 2 / สาขาวิทยาการคอมพิวเตอร์ / คณะเทคโนโลยีสารสนเทศ / มหาวิทยาลัยศรีปทุม</p>
          <div className="profile-description">
            <p>
              คนใดที่ถูกเจียว คือคนเดียวที่ถูกใจ 🚀
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;