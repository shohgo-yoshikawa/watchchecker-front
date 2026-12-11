import { useState } from "react";
import { Button, Container, Form } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  // 入力されたログインIDとパスワード
  const [loginId, setLoginId] = useState("");
  const [loginPass, setLoginPass] = useState("");

  // エラーメッセージ
  const [errorMessage, setErrorMessage] = useState("");

  // 送信中かどうか
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  // ログイン処理
  const handleSubmit = async (event) => {
    event.preventDefault();

    setErrorMessage("");
    setIsSubmitting(true);

    try {
      // Spring BootのログインAPIに情報を送信
      await axios.post("/api/auth/login", {
        loginId: loginId,
        loginPass: loginPass,
      });

      // ログイン成功後、時計一覧へ移動
      navigate("/watches", { replace: true });
    } catch (error) {
      // ログインに失敗した場合
      setErrorMessage(
        error.response?.data?.message ||
          "ログインに失敗しました。もう一度お試しください。",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container fluid className="login-page">
      <div className="login-card">
        <div className="login-logo">◉ WATCHCHECKER</div>

        <div className="login-heading">
          <h1>ログイン</h1>
          <p>アカウント情報を入力してください。</p>
        </div>

        {/* デモ利用時の注意書き */}
        <div className="login-demo-notice">
          <p className="login-demo-notice-title">デモ利用について</p>
          <p className="login-demo-notice-text">
            こちらは複数の方で共用するデモアカウントです。
            <br />
            登録・編集・削除した時計データや稼働記録は、
            ほかの利用者にも表示されます。
            <br />
            個人情報や実際に使用しているパスワードなど、
            機密情報は入力しないでください。
          </p>
        </div>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>ログインID</Form.Label>
            <Form.Control
              type="text"
              value={loginId}
              onChange={(event) => setLoginId(event.target.value)}
              placeholder="ログインIDを入力"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>パスワード</Form.Label>
            <Form.Control
              type="password"
              value={loginPass}
              onChange={(event) => setLoginPass(event.target.value)}
              placeholder="パスワードを入力"
              required
            />
          </Form.Group>

          {errorMessage && <p className="login-error">{errorMessage}</p>}

          <Button
            type="submit"
            className="login-submit-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? "ログイン中..." : "ログイン"}
          </Button>
        </Form>
        {/* サーバー起動に関する注意書き */}
        <p className="login-server-notice">
          ※無料プランのサーバーを使用しているため、
          一定時間アクセスがないと休止状態になります。
          <br />
          休止後の初回アクセス時は、サーバーの起動に約1分かかる場合があります。
          <br />
          ログイン操作後、しばらく反応がない場合もそのままお待ちください。
        </p>
      </div>
    </Container>
  );
}

export default Login;
