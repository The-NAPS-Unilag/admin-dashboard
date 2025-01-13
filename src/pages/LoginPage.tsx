import { Row, Col } from 'antd';
import Login from '../components/Auth/login';

export default function LoginPage() {
  return (
    <Row justify="center" align="middle" style={{ minHeight: '100vh' }}>
      <Col>
        <Login />
      </Col>
    </Row>
  );
}
