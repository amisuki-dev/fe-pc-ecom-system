"use client";

import { useEffect, useState } from "react";
import { Button, Form, Input, Select, Space, Table, message } from "antd";
import { listAdAccount } from "@/app/action/ad-account";

interface IAdAccountFilters {
  fromDate?: string;
  toDate?: string;
  status?: number;
}

const AdAccountTable = () => {
  const [form] = Form.useForm();
  const [adAccounts, setAdAccounts] = useState<IAdAccount[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<IAdAccountFilters>({});
  const [meta, setMeta] = useState({
    current: 1,
    pageSize: 5,
    total: 0,
  });

  const fetchAdAccounts = async (
    page: number,
    limit: number,
    currentFilters: IAdAccountFilters = {},
  ) => {
    setLoading(true);
    try {
      const res = await listAdAccount({
        page: page - 1,
        limit,
        type: 0,
        fromDate: currentFilters.fromDate,
        toDate: currentFilters.toDate,
        status: currentFilters.status,
      });

      if (res.error) {
        message.error(res.error);
        return;
      }

      setAdAccounts(res.data ?? []);
      setMeta({
        current: (res.pagination?.page ?? 0) + 1,
        pageSize: res.pagination?.limit ?? limit,
        total: res.pagination?.total ?? 0,
      });
    } catch {
      message.error("Failed to load ad account list");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdAccounts(1, 5, {});
  }, []);

  const onSearch = (values: IAdAccountFilters) => {
    setFilters(values);
    fetchAdAccounts(1, meta.pageSize, values);
  };

  const onReset = () => {
    form.resetFields();
    const emptyFilters = {};
    setFilters(emptyFilters);
    fetchAdAccounts(1, meta.pageSize, emptyFilters);
  };

  return (
    <div style={{ padding: 20 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <h2 style={{ margin: 0 }}>Ad Account Management</h2>
      </div>

      <Form
        form={form}
        layout="vertical"
        onFinish={onSearch}
        style={{
          background: "#fcfcfc",
          padding: "16px 16px 0 16px",
          borderRadius: 8,
          marginBottom: 16,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "0 16px",
          }}
        >
          <Form.Item name="fromDate" label="From Date (YYYY-MM-DD)">
            <Input placeholder="2026-07-01" />
          </Form.Item>
          <Form.Item name="toDate" label="To Date (YYYY-MM-DD)">
            <Input placeholder="2026-07-31" />
          </Form.Item>
          <Form.Item name="status" label="Status">
            <Select allowClear placeholder="Select status">
              <Select.Option value={0}>Active</Select.Option>
              <Select.Option value={1}>Inactive</Select.Option>
            </Select>
          </Form.Item>
        </div>

        <Form.Item style={{ textAlign: "right" }}>
          <Space>
            <Button onClick={onReset}>Reset</Button>
            <Button type="primary" htmlType="submit">
              Search
            </Button>
          </Space>
        </Form.Item>
      </Form>

      <Table
        bordered
        rowKey="id"
        loading={loading}
        dataSource={adAccounts}
        columns={[
          { title: "Code", dataIndex: "code", key: "code" },
          { title: "Name", dataIndex: "name", key: "name" },
          { title: "Account ID", dataIndex: "accountId", key: "accountId" },
          { title: "Email", dataIndex: "email", key: "email" },
          {
            title: "Status",
            dataIndex: "status",
            key: "status",
            render: (status: number) => (status === 0 ? "Active" : "Inactive"),
          },
          { title: "Timezone", dataIndex: "timezone", key: "timezone" },
          {
            title: "Created At",
            dataIndex: "createdAt",
            key: "createdAt",
            render: (value: string) => new Date(value).toLocaleString(),
          },
        ]}
        pagination={{
          current: meta.current,
          pageSize: meta.pageSize,
          total: meta.total,
          showSizeChanger: true,
          pageSizeOptions: ["5", "10", "20", "50"],
        }}
        onChange={(pagination) => {
          fetchAdAccounts(
            pagination.current ?? 1,
            pagination.pageSize ?? 5,
            filters,
          );
        }}
      />
    </div>
  );
};

export default AdAccountTable;
