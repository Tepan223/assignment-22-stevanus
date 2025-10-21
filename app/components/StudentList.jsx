"use client"
import { Typography, Divider, Table, Card } from "antd"
const { Title, Text } = Typography

function StudentList({ students }) {
  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      sorter: (a, b) => a.id - b.id,
      align: 'center',
    },
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      responsive: ['md'],
    },
    {
      title: 'City',
      dataIndex: 'city',
      key: 'city',
      responsive: ['lg'],
    },
  ]

  return (
    <div style={{
      maxWidth: 900,
      margin: '40px auto',
      padding: '20px',
    }}>
      <Card
        style={{
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          borderRadius: 12,
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <Title level={3} style={{ marginBottom: 0 }}>Student List</Title>
          <Text type="secondary">Using Ant Design Table</Text>
        </div>

        <Divider />

        <Table
          dataSource={students}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 5 }}
          bordered
          style={{
            backgroundColor: 'white',
            borderRadius: 8,
          }}
        />
      </Card>
    </div>
  )
}

export default StudentList
