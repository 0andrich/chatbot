import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// Axios 인스턴스 생성
const api = axios.create({
  baseURL: '/',
  headers: { 'Content-Type': 'application/json' },
});

function MainPage() {
  const navigate = useNavigate();

  const [userId, setUserId] = useState(null);
  const [conversationId, setConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [input, setInput] = useState('');
  const [situation, setSituation] = useState('');
  const [situationLocked, setSituationLocked] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const messageInputRef = useRef(null);

  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem('token');
      const storedUserId = parseInt(localStorage.getItem('userId'), 10);
      const rawConversationId = localStorage.getItem('conversationId');
      const storedConversationId = rawConversationId ? parseInt(rawConversationId, 10) : null;

      if (!token) {
        alert('로그인이 필요합니다.');
        navigate('/');
        return;
      }
      // api.defaults.headers.common['Authorization'] = token;
      // 수정함
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      console.log(token);

      setUserId(storedUserId || null);
      setConversationId(storedConversationId || null);
      fetchConversationList(storedUserId);
    };
    init();
  }, [navigate]);

  const fetchConversationList = async (userId) => {
    try {
      const res = await api.get('/v1/chats/list');
      setConversations(res.data.conversations || []);
    } catch (error) {
      console.error('대화 목록 불러오기 실패:', error);
      setConversations([]);
    }
  };

  const handleSelectConversation = async (conversationId) => {
    localStorage.setItem('conversationId', conversationId);
    setConversationId(conversationId);
    setSituationLocked(true);
    try {
      const res = await api.get(`/v1/chats/${conversationId}`);
      setMessages(res.data.messages || []);
    } catch (error) {
      console.error('대화 불러오기 실패:', error);
    }
  };

  const handleNewConversation = async () => {
    setMessages([]);
    setInput('');
    setSituation('nói chuyện như một người bạn');
    setSituationLocked(false);
    setConversationId(null);
    localStorage.removeItem('conversationId');

    try {
      const situationRes = await api.post('/v1/chats', {
        userId,
        situation: 'nói chuyện như một người bạn',
      });

      const newConversationId = situationRes.data.conversationId;
      console.log('생성된 대화 ID:', newConversationId);

      if (newConversationId) {
        localStorage.setItem('conversationId', newConversationId);
        setConversationId(newConversationId);
        fetchConversationList(userId);
      } else {
        alert('대화 생성에 실패했습니다.');
      }
    } catch (error) {
      console.error('대화 생성 실패:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await api.post('/v1/auth/logout', { userId });
      localStorage.clear();
      navigate('/');
    } catch (error) {
      alert('로그아웃 실패');
    }
  };

  const handleChangePassword = () => navigate('/change-password');

  const handleDeleteAccount = async () => {
    if (window.confirm('정말로 탈퇴하시겠습니까?')) {
      try {
        await api.delete('/v1/auth/sign', { data: { userId } });
        localStorage.clear();
        navigate('/');
      } catch (error) {
        alert('회원 탈퇴 실패');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const original = input;
    setInput('');
    const fixedSituation = situation.trim() || 'nói chuyện như một người bạn';

    try {
      if (!situationLocked) {
        setSituation(fixedSituation);
        setSituationLocked(true);
      }
      if (!conversationId) {
        const situationRes = await api.post('/v1/chats', {
          userId,
          situation: fixedSituation,
        });

        const newConversationId = situationRes.data.conversationId;
        localStorage.setItem('conversationId', newConversationId);
        setConversationId(newConversationId);
        fetchConversationList(userId);
      }

      const res = await api.post('/v1/ai/correction', {
        userId,
        input: original,
        conversationId,
      });

      const { correction, response } = res.data;
      setMessages((prev) => [...prev, { original, correction, response }]);
    } catch (error) {
      console.error('API 호출 실패:', error);
      setMessages((prev) => [
        ...prev,
        { original, correction: '(교정 실패)', response: '(답변 실패)' },
      ]);
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'sans-serif' }}>
      {/* 사이드바 */}
      <div style={{ width: '240px', borderRight: '1px solid #ccc', background: '#f9f9f9', padding: '12px 16px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <div style={{ fontWeight: 'bold', fontSize: '14px' }}>👤 {userId}</div>
          <div style={{ display: 'flex', gap: '4px' }}>
            <button onClick={handleLogout} style={sidebarBtnStyle}>🚪</button>
            <button onClick={handleChangePassword} style={sidebarBtnStyle}>🔑</button>
            <button onClick={handleDeleteAccount} style={{ ...sidebarBtnStyle, color: '#b71c1c' }}>❌</button>
          </div>
        </div>

        <button onClick={handleNewConversation} style={{ marginTop: '20px', marginBottom: '16px', padding: '4px 10px', fontSize: '12px', border: '1px solid #888', borderRadius: '4px', cursor: 'pointer' }}>➕ 새 대화 시작하기</button>

        <div style={{ marginBottom: '10px' }}>
          <h4>📜 대화 목록</h4>
          <ul style={{ listStyle: 'none', paddingLeft: '0', fontSize: '13px' }}>
            {conversations.map((conv) => (
              <li key={conv.conversationId} style={{ marginBottom: '6px', cursor: 'pointer' }} onClick={() => handleSelectConversation(conv.conversationId)}>
                🗨 {conv.title || `대화 ${conv.conversationId}`}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 대화 영역 */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', background: '#fff', borderBottom: '1px solid #ddd' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img src="/chatbot.jpg" alt="chatbot" style={{ width: '64px', height: '64px', marginRight: '10px' }} />
            <div>
              <div style={{ fontSize: '36px', fontWeight: 'bold' }}>무엇을 도와드릴까요?</div>
              <div style={{ fontSize: '28px', color: '#666' }}>한국어 문장을 자연스럽게 바꿔드려요 ✨</div>
            </div>
          </div>
          <img src="/vietnamflag.jpg" alt="Vietnam Flag" style={{ width: '90px', height: '64px', borderRadius: '4px' }} />
        </div>

        <div style={{ padding: '16px 24px', background: '#f5f5f5', borderBottom: '1px solid #ddd' }}>
          <strong>📝 현재 상황:</strong>{' '}
          {situationLocked ? (
            <span>{situation}</span>
          ) : (
            <input
              type="text"
              value={situation}
              onChange={(e) => setSituation(e.target.value)}
              placeholder="nói chuyện như một người bạn"
              onKeyDown={(e) => e.key === 'Enter' && messageInputRef.current?.focus()}
              style={{ width: '320px', padding: '4px 8px', fontSize: '14px', border: '1px solid #ccc', borderRadius: '4px', marginLeft: '8px', backgroundColor: situationLocked ? '#eee' : 'white', color: situationLocked ? '#888' : 'black', cursor: situationLocked ? 'not-allowed' : 'text' }}
              disabled={situationLocked}
            />
          )}
        </div>

        <div style={{ flex: 1, padding: '20px', overflowY: 'auto', background: '#fff' }}>
          {messages.map((msg, idx) => (
            <div key={idx}>
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '4px' }}>
                <div style={{ background: '#e0f7fa', padding: '10px 14px', borderRadius: '16px', maxWidth: '70%' }}>{msg.original}</div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '4px' }}>
                <div style={{ background: '#f1f8e9', padding: '10px 14px', borderRadius: '16px', maxWidth: '70%' }}>{msg.correction}</div>
              </div>
              {msg.response && (
                <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '16px' }}>
                  <div style={{ background: '#fff8e1', padding: '10px 14px', borderRadius: '16px', maxWidth: '70%' }}>{msg.response}</div>
                </div>
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', alignItems: 'center', padding: '16px 24px', background: '#fafafa', borderTop: '1px solid #ddd' }}>
          <input
            type="text"
            placeholder="Bắt đầu cuộc trò chuyện!"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            ref={messageInputRef}
            style={{ flex: 1, padding: '28px 36px', fontSize: '16px', borderRadius: '12px', border: '1px solid #ccc' }}
          />
          <button type="submit" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} style={{ marginLeft: '12px', width: '52px', height: '52px', fontSize: '20px', borderRadius: '50%', background: isHovered ? '#e0f0ff' : 'white', border: '1px solid #ccc', cursor: 'pointer', transition: 'background 0.2s' }}>⬆</button>
        </form>
      </div>
    </div>
  );
}

const sidebarBtnStyle = {
  padding: '6px 10px',
  fontSize: '10px',
  background: '#fff',
  border: '1px solid #ccc',
  borderRadius: '4px',
  cursor: 'pointer',
  textAlign: 'left',
  transition: 'all 0.2s',
  lineHeight: '1.4',
};

export default MainPage;
