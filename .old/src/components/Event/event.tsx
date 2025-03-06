import  { useState } from 'react';
import { Table, Button, Tabs, Modal, Form, Input, DatePicker, Tag, Dropdown, Menu, Space } from 'antd';
import { MoreOutlined } from '@ant-design/icons';

interface EventData {
  key: string;
  title: string;
  date: string;
  organizer: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export default function EventManagement() {
  const [events, setEvents] = useState<EventData[]>([
    {
      key: '1',
      title: 'Tech Talk on AI',
      date: '2025-02-20',
      organizer: 'Jane Doe',
      status: 'Pending',
    },
    {
      key: '2',
      title: 'Hackathon 2025',
      date: '2025-03-15',
      organizer: 'John Smith',
      status: 'Approved',
    },
    {
      key: '3',
      title: 'Photography Workshop',
      date: '2025-02-25',
      organizer: 'Emily Johnson',
      status: 'Rejected',
    },
  ]);

  const [editingEvent, setEditingEvent] = useState<EventData | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  // Handle status updates
  const updateEventStatus = (key: string, status: 'Pending' | 'Approved' | 'Rejected') => {
    setEvents((prevEvents) =>
      prevEvents.map((event) => (event.key === key ? { ...event, status } : event))
    );
  };

  // Show and handle modal for editing
  const showEditModal = (event: EventData) => {
    setEditingEvent(event);
    setIsModalVisible(true);
  };

  const handleEditSubmit = (values: { title: string; date: string; organizer: string }) => {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.key === editingEvent?.key
          ? { ...event, title: values.title, date: values.date, organizer: values.organizer }
          : event
      )
    );
    setIsModalVisible(false);
    setEditingEvent(null);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setEditingEvent(null);
  };

  // Table columns
  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: 'Organizer',
      dataIndex: 'organizer',
      key: 'organizer',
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
      render: (_: unknown, record: EventData) => (
        <Dropdown
          overlay={
            <Menu>
              <Menu.Item key="approve" onClick={() => updateEventStatus(record.key, 'Approved')}>
                Approve
              </Menu.Item>
              <Menu.Item key="reject" onClick={() => updateEventStatus(record.key, 'Rejected')}>
                Reject
              </Menu.Item>
              <Menu.Item key="edit" onClick={() => showEditModal(record)}>
                Edit Details
              </Menu.Item>
            </Menu>
          }
          trigger={['click']}
        >
          <Button type="text" icon={<MoreOutlined />} />
        </Dropdown>
      ),
    },
  ];

  // Categorize events based on their status
  const getFilteredEvents = (status: 'Pending' | 'Approved' | 'Rejected') =>
    events.filter((event) => event.status === status);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Event Management</h2>
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="Pending" key="1">
          <Table
            dataSource={getFilteredEvents('Pending')}
            columns={columns}
            pagination={{ pageSize: 5 }}
            bordered
          />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Approved" key="2">
          <Table
            dataSource={getFilteredEvents('Approved')}
            columns={columns}
            pagination={{ pageSize: 5 }}
            bordered
          />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Rejected" key="3">
          <Table
            dataSource={getFilteredEvents('Rejected')}
            columns={columns}
            pagination={{ pageSize: 5 }}
            bordered
          />
        </Tabs.TabPane>
      </Tabs>

      {/* Modal for editing event details */}
      <Modal
        title="Edit Event Details"
        visible={isModalVisible}
        onCancel={handleCancel}
        footer={null}
      >
      {/*fix the initialvalues */}
        <Form
          initialValues={editingEvent}
          onFinish={handleEditSubmit}
          layout="vertical"
        >
          <Form.Item name="title" label="Event Title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="date" label="Event Date" rules={[{ required: true }]}>
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>
          <Form.Item name="organizer" label="Organizer" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Space>
            <Button onClick={handleCancel}>Cancel</Button>
            <Button type="primary" htmlType="submit">
              Save Changes
            </Button>
          </Space>
        </Form>
      </Modal>
    </div>
  );
}
