"use client"
import { Tabs, Card, Typography } from "antd"
import { StudentList, RecentPosts } from "./exportComponents"

const { Title, Text } = Typography

function Students({ studentList, recentPosts }) {
  const items = [
    {
      key: "1",
      label: `Student List`,
      children: <StudentList students={studentList} />,
    },
    {
      key: "2",
      label: `Recent Posts`,
      children: <RecentPosts posts={recentPosts} />,
    },
  ]

  return (
    <div
      style={{
        maxWidth: 1000,
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <Card
        style={{
          borderRadius: 16,
          boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
          backgroundColor: "#fff",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <Title level={2} style={{ marginBottom: 4 }}>
            Students Dashboard
          </Title>
          <Text type="secondary">
            Explore student data and recent posts interactively
          </Text>
        </div>

        <Tabs
          defaultActiveKey="1"
          items={items}
          centered
          size="large"
          tabBarGutter={40}
          animated
          tabBarStyle={{
            fontWeight: 600,
            fontSize: "1rem",
          }}
        />
      </Card>
    </div>
  )
}

export default Students
