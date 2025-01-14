import React from 'react';
import { Input, Table, Button, Dropdown, Menu, Space } from 'antd';
import { SearchOutlined, MoreOutlined } from '@ant-design/icons';

// Define the user data type
interface UserData {
  key: string;
  name: string;
  email: string;
  matric_no: string;
  role: string;
  status: string;
}

export default function User() {
  // Placeholder user data
  const userData: UserData[] = [
    {
      key: '1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      matric_no: '230904002',
      role: 'Student',
      status: 'Active',
    },
    {
      key: '2',
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      matric_no: 'nil',
      role: 'Mentor',
      status: 'Suspended',
    },
    {
      key: '3',
      name: 'Emily Johnson',
      email: 'emily.j@example.com',
      matric_no: 'nil',
      role: 'Admin',
      status: 'Active',
    },
  ];

  // Columns definition for the table
  const columns = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Matric No',
      dataIndex: 'matric_no',
      key: 'matric_no',
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: UserData) => (
        <Dropdown
          overlay={
            <Menu>
              <Menu.Item key="view">View Profile</Menu.Item>
              <Menu.Item key="changeRole">Change Role</Menu.Item>
              <Menu.Item key="suspend">Suspend Account</Menu.Item>
              <Menu.Item key="delete">Delete User</Menu.Item>
            </Menu>
          }
          trigger={['click']}
        >
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h2>User Management</h2>
      {/* Search and Filter */}
      <Space style={{ marginBottom: 20, width: '100%' }} direction="vertical">
        <Input
          placeholder="Search users by name, email, or role"
          prefix={<SearchOutlined />}
          style={{ width: '100%' }}
        />
      </Space>

      {/* User Table */}
      <Table
        dataSource={userData}
        columns={columns}
        pagination={{ pageSize: 5 }}
        bordered
      />
    </div>
  );
}
