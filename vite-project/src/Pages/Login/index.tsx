import { useState } from 'react';
import {useNavigate} from 'react-router-dom';
import { Card, Form, Input, Button, Tabs, ConfigProvider } from 'antd';
import type { TabsProps, FormProps } from 'antd';

interface LoginFormValues {
  username: string;
  password: string;
}

interface RegisterFormValues {
  username: string;
  password: string;
  confirmPassword: string;
}
//定义Login和Register表单的值类型
export default function Login() {
 const navigate = useNavigate();
  const [activeKey, setActiveKey] = useState<'login' | 'register'>('login');
  //定义当前激活的选项卡，默认为Login选项卡
  const [formLogin] = Form.useForm<LoginFormValues>();
  const [formRegister] = Form.useForm<RegisterFormValues>();

  const onLoginFinish: FormProps<LoginFormValues>['onFinish'] = () => {
    navigate('/Home');
  };
  //定义登录表单提交成功后的回调函数，跳转到Home页面

  const onRegisterFinish: FormProps<RegisterFormValues>['onFinish'] = () => {
    setActiveKey('login');
    formRegister.resetFields();
  };
  //定义注册表单提交成功后的回调函数，切换到Login选项卡并重置注册表单

  const loginChildren = (
    <Form
      form={formLogin}
      layout="vertical"
      onFinish={onLoginFinish}
      autoComplete="off"
    >
      <Form.Item
        label="用户名"
        name="username"
        rules={[
          { required: true, message: '请输入用户名' },
          { min: 3, message: '用户名至少为3个字符' },
        ]}
      >
        <Input placeholder="用户名" />
      </Form.Item>
      <Form.Item
        label="密码"
        name="password"
        rules={[
          { required: true, message: '请输入密码' },
          { min: 6, message: '密码至少为6个字符' },
        ]}
      >
        <Input.Password placeholder="密码" />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          登录
        </Button>
      </Form.Item>
    </Form>
  );
  //定义登录表单的内容，包括用户名和密码输入框，以及登录按钮

  const registerChildren = (
    <Form
      form={formRegister}
      layout="vertical"
      onFinish={onRegisterFinish}
      autoComplete="off"
    >
      <Form.Item
        label="用户名"
        name="username"
        rules={[
          { required: true, message: '请输入用户名' },
          { min: 3, message: '用户名至少为3个字符' },
        ]}
      >
        <Input placeholder="用户名" />
      </Form.Item>
      <Form.Item
        label="密码"
        name="password"
        rules={[
          { required: true, message: '请输入密码' },
          { min: 6, message: '密码至少为6个字符' },
        ]}
      >
        <Input.Password placeholder="密码" />
      </Form.Item>
      <Form.Item
        label="确认密码"
        name="confirmPassword"
        dependencies={['password']}
        rules={[
          { required: true, message: '请输入确认密码' },
          ({ getFieldValue }) => ({
            validator(_, value) {
              if (!value || getFieldValue('password') === value) {
                return Promise.resolve();
              }
              return Promise.reject(new Error('两次输入的密码不一致！'));
            },
          }),
        ]}
      >
        <Input.Password placeholder="确认密码" />
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          注册
        </Button>
      </Form.Item>
    </Form>
    //定义注册表单的内容，包括用户名、密码和确认密码输入框，以及注册按钮
  );

  const items: TabsProps['items'] = [
    { key: 'login', label: '登录', children: loginChildren },
    { key: 'register', label: '注册', children: registerChildren },
  ];
  //定义选项卡的内容，包括登录和注册两个选项卡，每个选项卡对应一个表单

  const theme = {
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
        controlHeight: 40,
      },
      Tabs: {
        inkBarColor: '#FF8A3D',
        itemActiveColor: '#FF8A3D',
        itemHoverColor: '#F26B1D',
        itemSelectedColor: '#FF8A3D',
        itemColor: '#7A5A44',
        titleFontSize: 16,
      },
      Input: {
        activeBorderColor: '#FF8A3D',
        hoverBorderColor: '#F26B1D',
        activeShadow: '0 0 0 3px rgba(255, 138, 61, 0.15)',
        borderRadius: 8,
        controlHeight: 40,
      },
      Card: {
        colorBgContainer: '#FFF7E8',
        colorBorderSecondary: '#FF8A3D',
        borderRadiusLG: 16,
      },
    },
  };
  //定义主题样式，包括颜色、边框、圆角等属性，应用于按钮、选项卡、输入框和卡片组件

  const currentTitle = items.find((item) => item.key === activeKey)?.label;
  //根据当前激活的选项卡，获取对应的标题，用于显示在卡片组件的头部

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#FFF7E8',
        padding: 20,
      }}
    >
      <ConfigProvider theme={theme}>
        <Card
          style={{
            width: 440,
            maxWidth: '100%',
            borderColor: '#FF8A3D',
            borderWidth: 2,
            boxShadow: '0 8px 32px rgba(255, 138, 61, 0.15)',
          }}
          headStyle={{
            borderBottom: '2px solid #FF8A3D',
            color: '#F26B1D',
            fontSize: 20,
            fontWeight: 600,
            padding: '16px 24px',
          }}
          bodyStyle={{ padding: '24px 28px 32px' }}
          title={currentTitle}
          bordered
        >
          <Tabs
            activeKey={activeKey}
            items={items}
            onChange={(key) => setActiveKey(key as 'login' | 'register')}
            centered
            size="large"
            tabBarStyle={{
              marginBottom: 8,
              borderBottom: '1px solid rgba(255, 138, 61, 0.25)',
            }}
          />
        </Card>
      </ConfigProvider>
    </div>
  );
  //渲染
}