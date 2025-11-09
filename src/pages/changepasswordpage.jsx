import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function ChangePasswordPage() {
  const navigate = useNavigate();
  const userId = parseInt(localStorage.getItem('userId'), 10);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleChangePassword = async (e) => {
  e.preventDefault();

  if (newPassword !== confirmPassword) {
    alert('새 비밀번호가 일치하지 않습니다.');
    return;
  }

  const token = localStorage.getItem('token');

  try {
    await axios.put(
      '/v1/auth/password',
      {
        currentPassword,
        newPassword
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
    alert('비밀번호가 성공적으로 변경되었습니다.');
    navigate('/main');
  } catch (error) {
    console.error('❌ 비밀번호 변경 실패:', error);
    alert('비밀번호 변경에 실패했습니다. 현재 비밀번호를 확인하세요.');
  }
};
/*디자인 구현부분*/
  const styles = {
    container: {
      width: '100%',
      maxWidth: '600px',
      margin: '80px auto',
      fontFamily: 'sans-serif',
      textAlign: 'center',
    },
    title: {
      fontSize: '36px',
      fontWeight: '700',
      marginBottom: '24px',
    },
    form: {
      background: '#fff',
      border: '1px solid #ddd',
      padding: '32px',
      borderRadius: '12px',
      textAlign: 'left',
    },
    label: {
      fontSize: '16px',
      fontWeight: '600',
      marginBottom: '6px',
      display: 'block',
    },
    input: {
      width: '100%',
      padding: '10px',
      marginBottom: '16px',
      fontSize: '17px',
      border: '1px solid #ccc',
      borderRadius: '6px',
    },
    button: {
      width: '100%',
      padding: '12px',
      fontSize: '18px',
      background: '#1976d2',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
    },
    backLink: {
      marginTop: '16px',
      fontSize: '14px',
      textAlign: 'center',
      color: '#1976d2',
      cursor: 'pointer',
      fontWeight: 'bold',
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Chỉnh sửa mật khẩu</h1>
      <form onSubmit={handleChangePassword} style={styles.form}>
        <label style={styles.label}>mật khẩu hiện tại</label>
        <input
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          style={styles.input}
          placeholder="mật khẩu hiện tại"
        />

        <label style={styles.label}>mật khẩu mới</label>
        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          style={styles.input}
          placeholder="mật khẩu mới"
        />

        <label style={styles.label}>Xác nhận mật khẩu mới</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          style={styles.input}
          placeholder="Nhập lại mật khẩu"
        />

        <button type="submit" style={styles.button}>Thay đổi mật khẩu</button>

        <div
          style={styles.backLink}
          onClick={() => navigate('/main')}
        >
          ← trở về chính
        </div>
      </form>
    </div>
  );
}

export default ChangePasswordPage;
