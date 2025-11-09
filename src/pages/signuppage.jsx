import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function SignUpPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState(''); // ✅ 비밀번호 재확인

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }

    try {
      const response = await axios.post('/v1/auth/signup', {
        name,
        email,
        userId,
        password,
      });

      console.log('✅ 회원가입 성공:', response.data);
      alert('회원가입이 완료되었습니다!');
      navigate('/');
    } catch (error) {
      console.error('❌ 회원가입 실패:', error);
      alert('회원가입에 실패했습니다.');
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
      fontSize: '44px',
      fontWeight: '700',
      marginTop: '0px',
    },
    viet: {
      color: '#1976d2',
    },
    subtitle: {
      marginTop: '8px',
      marginBottom: '32px',
      fontSize: '18px',
      color: '#555',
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
    image: {
      width: '60px',
      height: '60px',
      marginBottom: '8px',
      display: 'block',
      marginLeft: 'auto',
      marginRight: 'auto',
    },
  };

  return (
    <div style={styles.container}>
      <img src="/chatbot.jpg" alt="chatbot" style={styles.image} />

      <h1 style={styles.title}>
        <span style={styles.viet}>Tiếng Việt</span> Korean chatBot
      </h1>

      <p style={styles.subtitle}>Tham gia thành viên mới</p>

      <form onSubmit={handleSignup} style={styles.form}>
        <label style={styles.label}>tên</label>
        <input
          type="text"
          placeholder="tên"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />

        <label style={styles.label}>e-mail</label>
        <input
          type="email"
          placeholder="example@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <label style={styles.label}>ID</label>
        <input
          type="text"
          placeholder="ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          style={styles.input}
        />

        <label style={styles.label}>mật khẩu</label>
        <input
          type="password"
          placeholder="mật khẩu"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <label style={styles.label}>xác minh mật khẩu</label>
        <input
          type="password"
          placeholder="xác minh mật khẩu"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          tham gia thành viên
        </button>
      </form>
    </div>
  );
}

export default SignUpPage;
