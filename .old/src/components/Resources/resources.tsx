import { useState } from 'react';
import { Table, Button, Tabs, Tag,  Dropdown, Menu } from 'antd';
import { MoreOutlined } from '@ant-design/icons';

interface ResourceData {
  key: string;
  title: string;
  category: string;
  submittedBy: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export default function Resources() {
  const [resources, setResources] = useState<ResourceData[]>([
    {
      key: '1',
      title: 'Introduction to React',
      category: 'Programming',
      submittedBy: 'John Doe',
      status: 'Pending',
    },
    {
      key: '2',
      title: 'Linear Algebra Notes',
      category: 'Mathematics',
      submittedBy: 'Jane Smith',
      status: 'Approved',
    },
    {
      key: '3',
      title: 'History of Art',
      category: 'Humanities',
      submittedBy: 'Emily Johnson',
      status: 'Rejected',
    },
  ]);

  // Handle resource status updates
  const updateResourceStatus = (key: string, status: 'Pending' | 'Approved' | 'Rejected') => {
    setResources((prevResources) =>
      prevResources.map((resource) =>
        resource.key === key ? { ...resource, status } : resource
      )
    );
  };

  // Columns for the resource table
  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: 'Submitted By',
      dataIndex: 'submittedBy',
      key: 'submittedBy',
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
      render: (_: unknown, record: ResourceData) => (
        <Dropdown
          overlay={
            <Menu>
              <Menu.Item
                key="approve"
                onClick={() => updateResourceStatus(record.key, 'Approved')}
              >
                Approve
              </Menu.Item>
              <Menu.Item
                key="reject"
                onClick={() => updateResourceStatus(record.key, 'Rejected')}
              >
                Reject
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

  // Categorized Tabs
  const getFilteredResources = (status: 'Pending' | 'Approved' | 'Rejected') =>
    resources.filter((resource) => resource.status === status);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Resource Management</h2>
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="Pending" key="1">
          <Table
            dataSource={getFilteredResources('Pending')}
            columns={columns}
            pagination={{ pageSize: 5 }}
            bordered
          />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Approved" key="2">
          <Table
            dataSource={getFilteredResources('Approved')}
            columns={columns}
            pagination={{ pageSize: 5 }}
            bordered
          />
        </Tabs.TabPane>
        <Tabs.TabPane tab="Rejected" key="3">
          <Table
            dataSource={getFilteredResources('Rejected')}
            columns={columns}
            pagination={{ pageSize: 5 }}
            bordered
          />
        </Tabs.TabPane>
      </Tabs>
    </div>
  );
}
