"use client"
import { useState } from "react"
import { Spin, List, Typography, Divider, Card } from "antd"
const { Title, Text } = Typography

function RecentPosts({ posts }) {
  const [loadingUpdate, setLoadingUpdate] = useState(false)

  const handleClientUpdate = () => {
    setLoadingUpdate(true)
    setTimeout(() => {
      alert("Loading simulator finished")
      setLoadingUpdate(false)
    }, 1500)
  }

  return (
    <div
      style={{
        maxWidth: 800,
        margin: "40px auto",
        padding: "20px",
      }}
    >
      <Card
        style={{
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          borderRadius: 12,
        }}
      >
        <Spin spinning={loadingUpdate} tip="Fetching update...">
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <Title level={3} style={{ marginBottom: 0 }}>
              Recent Posts
            </Title>
            <Text type="secondary">Click an item to simulate update</Text>
          </div>

          <Divider />

          <List
            bordered
            itemLayout="vertical"
            dataSource={posts}
            renderItem={(item) => (
              <List.Item
                onClick={handleClientUpdate}
                style={{
                  cursor: "pointer",
                  transition: "all 0.2s ease-in-out",
                  borderRadius: 8,
                }}
                className="hover:bg-gray-50"
              >
                <List.Item.Meta
                  title={
                    <a
                      href={`#post-${item.id}`}
                      style={{
                        fontWeight: "600",
                        fontSize: "1.1rem",
                        color: "#1677ff",
                      }}
                    >
                      {item.title}
                    </a>
                  }
                  description={<Text type="secondary">User ID: {item.userId}</Text>}
                />
                <Text>{item.body.substring(0, 100)}...</Text>
              </List.Item>
            )}
          />
        </Spin>
      </Card>
    </div>
  )
}

export default RecentPosts
