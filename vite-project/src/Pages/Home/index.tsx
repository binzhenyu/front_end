import {useState} from "react";
import {Outlet, useNavigate} from "react-router-dom";
import {ConfigProvider,Layout,Typography,Button,Menu,Drawer,Avatar,Space} from "antd";
import type { MenuProps } from 'antd';

const { Header,Content } = Layout;
const { Title } = Typography;

const themeConfig = {
  token: {
    colorPrimary: '#FF8A3D',
    colorBgContainer: '#FFF7E8',
    colorBorder: '#FF8A3D',
    colorText: '#5A3E2B',
    colorTextSecondary: '#7A5A44',
    borderRadius: 8,
  },
  components: {
    Button: {
      colorPrimary: '#FF8A3D',
      colorPrimaryHover: '#F26B1D',
      colorPrimaryActive: '#F26B1D',
      borderRadius: 8,
    },
    Menu: {
      itemColor: '#5A3E2B',
      itemHoverColor: '#FF8A3D',
      itemSelectedColor: '#FF8A3D',
      itemSelectedBg: 'rgba(255, 138, 61, 0.1)',
    },
    Drawer: {
      colorBgContainer: '#FFF7E8',
    },
    Layout: {
      headerBg: '#FFF7E8',
      bodyBg: '#FFF7E8',
    },
    Avatar: {
      colorBgContainer: '#FF8A3D',
      colorText: '#FFFFFF',
    },
  },
} as const;

export default function Home() {
  const navigate = useNavigate();
  const [drawerVisible, setDrawerVisible] = useState(false);
  const showDrawer = () => {
    setDrawerVisible(true);
  }
  const onCloseDrawer = () => {
    setDrawerVisible(false);
  }
  const handleMenuClick: MenuProps['onClick'] = (e) => {
    navigate(e.key);
    setDrawerVisible(false);
  };
  const menuItems: MenuProps['items'] = [
    { key: 'FamilySetup', label: '家庭' },
    { key: 'TodayDishes', label: '菜品' },
    { key: 'Profile', label: '个人中心' },
  ];
  return (
    <ConfigProvider theme={themeConfig}>
      <Layout style={{ minHeight: '100vh', background: '#FFF7E8' }}>
        <Header style={{ 
          display: 'flex',
          top: 0,
          left: 0,
          right: 0,
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#FFF7E8',
          borderBottom: '2px solid #FF8A3D',
          padding: '0 24px',
          height: 64,
          boxShadow: '0 2px 8px rgba(255, 138, 61, 0.15)',
        }}>
          <div style={{ 
            display: 'flex',
             alignItems: 'center' }}>
          <Title level={3} style={{ margin: 0, color: '#F26B1D', fontWeight: 600 }}>
            家庭厨房
          </Title>
        </div>
        <Space size="middle">
          <Button
            type="primary"
            onClick={showDrawer}
            style={{ borderRadius: 8 }}>
            菜单
          </Button>
          <Avatar
            size={40}
            style={{ backgroundColor: '#FF8A3D', cursor: 'pointer' }}
            onClick={showDrawer}/>
        </Space>
      </Header> 
      <Content
        style={{
          marginTop: 64,
          padding: 24,
          background: '#FFF7E8',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
        }}>
        <Outlet />
      </Content>
      <Drawer
          title="导航菜单"
          placement="right"
          onClose={onCloseDrawer}
          open={drawerVisible}
          width={280}
          closable={true}
          bodyStyle={{
            padding: 0,
            background: '#FFF7E8',
          }}
          headerStyle={{
            background: '#FFF7E8',
            borderBottom: '1px solid rgba(255, 138, 61, 0.3)',
            color: '#F26B1D',
          }}>
        <Menu
            mode="inline"
            items={menuItems}
            onClick={handleMenuClick}
            style={{
              background: 'transparent',
              borderRight: 'none',
              padding: '16px 0',
            }}/>
        </Drawer>
      </Layout>
    </ConfigProvider>
  );
}