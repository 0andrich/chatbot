import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import qs from 'qs';

function LoginPage() {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    // ✅ 개발자 테스트 계정 우회 (실제 로그인 로직이 없을 때만 사용)
    /*if (!userId && !password) {
      const devUser = {
        userId: 9999,
        accessToken: 'dev-token-placeholder',
      };
      localStorage.setItem('userId', devUser.userId);
      localStorage.setItem('token', devUser.accessToken);
      axios.defaults.headers.common['Authorization'] = `Bearer ${devUser.accessToken}`;
      alert('✅ 개발자 계정으로 로그인했습니다.');
      navigate('/main');
      return;
    }*/

    // ✅ 실제 로그인 API 사용 시 아래 코드 사용
    try {
      const response = await axios.post(
        '/v1/auth/login',
        qs.stringify({
          userId: userId,
          password: password,
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      console.log('✅ 로그인 성공:', response.data);
      const userData = response.data;
      const token = response.headers['authorization'];
      // localStorage.setItem('userId', userData.userId);
      // localStorage.setItem('token', token);
      // axios.defaults.headers.common['Authorization'] = token;
      // 수정함
      let backToken = token;
      if (token && token.startsWith('Bearer ')) {
        backToken = token.substring(7); // "Bearer " (7글자) 이후의 순수 토큰만 남김
      }
      localStorage.setItem('userId', userData.userId);
      localStorage.setItem('token', backToken);
      axios.defaults.headers.common['Authorization'] = `Bearer ${backToken}`;

      navigate('/main');
    } catch (error) {
      console.error('❌ 로그인 실패:', error);
      alert('로그인에 실패했습니다. 아이디나 비밀번호를 확인하세요.');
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
    signupText: {
      textAlign: 'center',
      marginTop: '12px',
      fontSize: '14px',
    },
    signupLink: {
      color: '#1976d2',
      cursor: 'pointer',
      fontWeight: 'bold',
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

      <p style={styles.subtitle}>Kết nối tài khoản của bạn</p>

      <form onSubmit={handleLogin} style={styles.form}>
        <label style={styles.label}>ID</label>
        <input
          type="text"
          placeholder="ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          style={styles.input}
        />

        <label style={styles.label}>PASSWORD</label>
        <input
          type="password"
          placeholder="PASSWORD"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button type="submit" style={styles.button}>
          LOGIN
        </button>

        <p style={styles.signupText}>
          Bạn chưa có tài khoản?{' '}
          <span style={styles.signupLink} onClick={() => navigate('/signup')}>
            tham gia thành viên
          </span>
        </p>
      </form>
    </div>
  );
}

export default LoginPage;
