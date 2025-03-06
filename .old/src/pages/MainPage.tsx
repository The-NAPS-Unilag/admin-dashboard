import { LaptopOutlined, NotificationOutlined, SettingOutlined, UserOutlined, UsergroupAddOutlined } from '@ant-design/icons';
import { Layout, Menu, theme } from 'antd';
import { Link, Outlet } from 'react-router-dom';

const { Content, Sider } = Layout;

const items = [
  {
    key: 'user',
    icon: <UserOutlined />,
    label: <Link to="/admin/user">User</Link>,
  },
  {
    key: 'resources',
    icon: <LaptopOutlined />,
    label: <Link to="/admin/resources">Resources</Link>,
  },
  {
    key: 'event',
    icon: <NotificationOutlined />,
    label: <Link to="/admin/event">Event</Link>,
  },
  {
    key: 'mentorship',
    icon: <UsergroupAddOutlined />,
    label: <Link to="/admin/mentorship">Mentorship</Link>,
  },
  {
    key: 'analytics',
    icon: <SettingOutlined />,
    label: <Link to="/admin/analytics">Analytics</Link>,
  },
];

export default function MainPage() {
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        width={200}
        style={{
          background: colorBgContainer,
          height: '100vh',
          position: 'fixed',
          left: 0,
          overflow: 'auto',
        }}
      >
        <Menu
          mode="inline"
          defaultSelectedKeys={['user']}
          style={{ height: '100%', borderRight: 0 }}
          items={items}
        />
      </Sider>
      <Layout style={{ marginLeft: 200, padding: '24px', background: colorBgContainer }}>
        <Content style={{ margin: 0, minHeight: 280 }}>
          {/* Dynamically rendered content */}
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
