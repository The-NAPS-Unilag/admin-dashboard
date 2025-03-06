import { useState } from 'react';
import { Table, Button, Tabs, Modal, Form, Input, Tag, Dropdown, Menu, Space, notification } from 'antd';
import { MoreOutlined } from '@ant-design/icons';

interface MentorshipApplication {
  key: string;
  applicant: string;
  email: string;
  expertise: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export default function MentorshipApprovals() {
  const [applications, setApplications] = useState<MentorshipApplication[]>([
    {
      key: '1',
      applicant: 'Alice Johnson',
      email: 'alice.johnson@example.com',
      expertise: 'Machine Learning',
      status: 'Pending',
    },
    {
      key: '2',
      applicant: 'Bob Smith',
      email: 'bob.smith@example.com',
      expertise: 'Frontend Development',
      status: 'Approved',
    },
    {
      key: '3',
      applicant: 'Charlie Brown',
      email: 'charlie.brown@example.com',
      expertise: 'Data Science',
      status: 'Rejected',
    },
  ]);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentApplication, setCurrentApplication] = useState<MentorshipApplication | null>(null);

  // Handle status updates
  const updateApplicationStatus = (key: string, status: 'Approved' | 'Rejected') => {
    setApplications((prevApplications) =>
      prevApplications.map((app) =>
        app.key === key ? { ...app, status } : app
      )
    );

    // Notification
    const action = status === 'Approved' ? 'approved' : 'rejected';
    notification.success({
      message: `Application ${action}`,
      description: `The application for mentorship has been ${action}.`,
    });
  };

  // Handle modal visibility
  const showAssignModal = (application: MentorshipApplication) => {
    setCurrentApplication(application);
    setIsModalVisible(true);
  };

  const handleAssignMentees = (values: { mentee: string }) => {
    notification.success({
      message: 'Mentor Assigned',
      description: `${currentApplication?.applicant} has been assigned a mentee: ${values.mentee}.`,
    });
    setIsModalVisible(false);
    setCurrentApplication(null);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setCurrentApplication(null);
  };

  // Table columns
  const columns = [
    {
      title: 'Applicant',
      dataIndex: 'applicant',
      key: 'applicant',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Expertise',
      dataIndex: 'expertise',
      key: 'expertise',
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const color =
          status === 'Pending'
            ? 'orange'
            : status === 'Approved'
            ? 'green'
            : 'red';
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: MentorshipApplication) => (
        <Dropdown
          overlay={
            <Menu>
              <Menu.Item key="approve" onClick={() => updateApplicationStatus(record.key, 'Approved')}>
                Approve
              </Menu.Item>
              <Menu.Item key="reject" onClick={() => updateApplicationStatus(record.key, 'Rejected')}>
                Reject
              </Menu.Item>
              {record.status === 'Approved' && (
                <Menu.Item key="assign" onClick={() => showAssignModal(record)}>
                  Assign Mentees
                </Menu.Item>
              )}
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
      <h2>Mentorship Approvals</h2>
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="Pending" key="1">
          <Table
            dataSource={applications.filter((app) => app.status === 'Pending')}
            columns={columns}
            pagination={{ pageSize: 5 }}
            bordered
          />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Approved" key="2">
          <Table
            dataSource={applications.filter((app) => app.status === 'Approved')}
            columns={columns}
            pagination={{ pageSize: 5 }}
            bordered
          />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Rejected" key="3">
          <Table
            dataSource={applications.filter((app) => app.status === 'Rejected')}
            columns={columns}
            pagination={{ pageSize: 5 }}
            bordered
          />
        </Tabs.TabPane>
      </Tabs>

      {/* Modal for assigning mentees */}
      <Modal
        title="Assign Mentees"
        visible={isModalVisible}
        onCancel={handleCancel}
        footer={null}
      >
        <Form onFinish={handleAssignMentees} layout="vertical">
          <Form.Item
            name="mentee"
            label="Mentee Name"
            rules={[{ required: true, message: 'Please input the mentee name!' }]}
          >
            <Input placeholder="Enter mentee name" />
          </Form.Item>
          <Space>
            <Button onClick={handleCancel}>Cancel</Button>
            <Button type="primary" htmlType="submit">
              Assign
            </Button>
          </Space>
        </Form>
      </Modal>
    </div>
  );
}
