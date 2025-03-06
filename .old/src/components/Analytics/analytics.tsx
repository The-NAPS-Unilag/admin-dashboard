import  { useState } from 'react';
import { Button, Table, Alert, Space, Dropdown, Menu, message } from 'antd';
import { DownloadOutlined, ExclamationCircleOutlined } from '@ant-design/icons';

interface ReportData {
  key: string;
  metric: string;
  value: string | number;
  description: string;
}

export default function AnalyticsPage() {
  const [data, setData] = useState<ReportData[]>([
    { key: '1', metric: 'Active Users', value: 1200, description: 'Number of active users on the platform.' },
    { key: '2', metric: 'Total Feedback', value: 320, description: 'Total feedback submitted by users.' },
    { key: '3', metric: 'Resolved Complaints', value: 270, description: 'Number of resolved complaints.' },
  ]);

  const [error, setError] = useState(false);

  // Simulate export options
  const handleExport = (type: string) => {
    message.success(`Exported report as ${type.toUpperCase()} successfully!`);
  };

  const exportMenu = (
    <Menu>
      <Menu.Item key="csv" onClick={() => handleExport('csv')}>
        Export as CSV
      </Menu.Item>
      <Menu.Item key="pdf" onClick={() => handleExport('pdf')}>
        Export as PDF
      </Menu.Item>
      <Menu.Item key="excel" onClick={() => handleExport('excel')}>
        Export as Excel
      </Menu.Item>
    </Menu>
  );

  // Simulate error toggle
  const simulateError = () => setError((prev) => !prev);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Platform Analytics</h2>

      {/* Error Handling */}
      {error && (
        <Alert
          message="Data Unavailable"
          description="There was an issue fetching the analytics data. Please try again later."
          type="error"
          showIcon
          icon={<ExclamationCircleOutlined />}
          style={{ marginBottom: '20px' }}
        />
      )}

      {/* Analytics Summary Table */}
      {!error && (
        <Table
          dataSource={data}
          columns={[
            { title: 'Metric', dataIndex: 'metric', key: 'metric' },
            { title: 'Value', dataIndex: 'value', key: 'value' },
            { title: 'Description', dataIndex: 'description', key: 'description' },
          ]}
          pagination={false}
          bordered
          style={{ marginBottom: '20px' }}
        />
      )}

      {/* Actions */}
      <Space style={{ display: 'flex', justifyContent: 'space-between' }}>
        <Dropdown overlay={exportMenu} trigger={['click']}>
          <Button type="primary" icon={<DownloadOutlined />}>
            Export Reports
          </Button>
        </Dropdown>
        <Button onClick={simulateError} type="link">
          Simulate Error
        </Button>
      </Space>
    </div>
  );
}
