"use client";

import { useEffect, useState } from "react";
import { Table, message } from "antd";
import { listTicket } from "@/app/action/ticket";

const TicketTable = () => {
  const [tickets, setTickets] = useState<ITicket[]>([]);
  const [loading, setLoading] = useState(false);
  const [meta, setMeta] = useState({
    current: 1,
    pageSize: 5,
    total: 0,
  });

  const fetchTickets = async (page: number, limit: number) => {
    setLoading(true);
    try {
      const res = await listTicket({ page: page - 1, limit, type: 0 });

      if (res.error) {
        message.error(res.error);
        return;
      }

      setTickets(res.data ?? []);
      setMeta({
        current: (res.pagination?.page ?? 0) + 1,
        pageSize: res.pagination?.limit ?? limit,
        total: res.pagination?.total ?? 0,
      });
    } catch (error) {
      message.error("Failed to load ticket list");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets(1, 5);
  }, []);

  const columns = [
    {
      title: "Code",
      dataIndex: "code",
      key: "code",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Quantity",
      dataIndex: "quantity",
      key: "quantity",
    },
    {
      title: "Timezone",
      dataIndex: "timezone",
      key: "timezone",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (status: number) => (status === 0 ? "Active" : "Inactive"),
    },
    {
      title: "Created At",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (value: string) => new Date(value).toLocaleString(),
    },
  ];

  return (
    <Table
      bordered
      rowKey="id"
      loading={loading}
      columns={columns}
      dataSource={tickets}
      pagination={{
        current: meta.current,
        pageSize: meta.pageSize,
        total: meta.total,
        showSizeChanger: true,
        pageSizeOptions: ["5", "10", "20", "50"],
      }}
      onChange={(pagination) => {
        fetchTickets(pagination.current ?? 1, pagination.pageSize ?? 5);
      }}
    />
  );
};

export default TicketTable;
