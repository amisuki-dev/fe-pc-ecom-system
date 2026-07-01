"use client";
import { useEffect, useState } from "react";
import { Button, Table, message, Input, Select, Form, Space } from "antd";
import { listUser } from "@/app/action/user";
import { globalConfig } from "@/utils/constants";

const UserTable = () => {
  const [form] = Form.useForm(); // Quản lý dữ liệu của các ô nhập filter
  const [users, setUsers] = useState<IUser[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const { defaultPage, defaultLimit } = globalConfig;

  const [meta, setMeta] = useState({
    current: defaultPage,
    pageSize: defaultLimit,
    total: 0,
  });

  // State lưu trữ các giá trị filter hiện tại để dùng khi chuyển trang
  const [searchFilters, setSearchFilters] = useState<any>({});

  // 1. Hàm gọi API lấy dữ liệu (đã gộp chung cả phân trang lẫn bộ lọc)
  const fetchUsers = async (page: number, limit: number, filters = {}) => {
    setLoading(true);
    try {
      const res = await listUser({
        page: page,
        limit: limit,
        ...filters,
      });

      if (res.error) {
        message.error(res.error);
        return;
      }

      console.log("list user", res);

      // SỬA TẠI ĐÂY: Kiểm tra nếu res tồn tại và res.data là một mảng
      if (res && Array.isArray(res.data)) {
        setUsers(res.data); // res.data chính là mảng user [ {}, {} ]

        setMeta({
          // Chú ý: API trả về page: 0, nhưng Ant Design Table hiển thị từ trang 1
          // Nếu API của bạn tính trang từ 0, hãy cộng thêm 1: res.pagination.page + 1
          current: res.pagination ? res.pagination.page + 1 : defaultPage,
          pageSize: res.pagination ? res.pagination.limit : defaultLimit,
          total: res.pagination ? res.pagination.total : 0,
        });
      }
    } catch (err) {
      console.error(err); // Log lỗi ra để dễ debug
      message.error("Đã xảy ra lỗi khi kết nối server");
    } finally {
      setLoading(false);
    }
  };

  // 2. Tự động gọi API ở lần đầu hiển thị ứng dụng
  useEffect(() => {
    fetchUsers(meta.current, meta.pageSize);
  }, []);

  // 3. Hàm kích hoạt khi bấm nút "Tìm kiếm"
  const onFinishSearch = (values: any) => {
    // Lưu lại bộ lọc vào state để khi bấm chuyển sang trang 2, trang 3 vẫn giữ nguyên bộ lọc này
    setSearchFilters(values);
    // Reset về trang 1 khi bắt đầu tìm kiếm một từ khóa mới
    fetchUsers(defaultPage, meta.pageSize, values);
  };

  // 4. Hàm kích hoạt khi bấm nút "Xóa bộ lọc" (Clear)
  const onResetSearch = () => {
    form.resetFields();
    setSearchFilters({});
    fetchUsers(defaultPage, meta.pageSize, {});
  };

  // 5. Xử lý khi bấm nút chuyển trang hoặc đổi số lượng bản ghi hiển thị
  const handleTableChange = (pagination: any) => {
    // Đảm bảo khi sang trang mới, các filter đang tìm kiếm vẫn được đính kèm đi theo
    fetchUsers(pagination.current, pagination.pageSize, searchFilters);
  };

  const columns = [
    {
      title: "Username",
      dataIndex: "username",
      key: "username",
    },
    {
      title: "Display Name",
      dataIndex: "displayName",
      key: "displayName",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      {/* Tiêu đề & Nút Tạo mới */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <span style={{ fontSize: "18px", fontWeight: "bold" }}>
          Manager Users
        </span>
        <Button type="primary">Create User</Button>
      </div>

      {/* --- THANH FILTER TÌM KIẾM --- */}
      <Form
        form={form}
        onFinish={onFinishSearch}
        layout="vertical"
        style={{
          background: "#fcfcfc",
          padding: "20px 20px 0px 20px",
          borderRadius: 8,
          border: "1px solid #f000",
          marginBottom: 20,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "0 16px",
          }}
        >
          <Form.Item name="username" label="Username">
            <Input placeholder="Nhập username..." allowClear />
          </Form.Item>

          <Form.Item name="email" label="Email">
            <Input placeholder="Nhập email..." allowClear />
          </Form.Item>

          <Form.Item name="code" label="Mã định danh (Code)">
            <Input placeholder="Nhập mã code..." allowClear />
          </Form.Item>

          <Form.Item name="status" label="Trạng thái">
            <Select placeholder="Chọn trạng thái" allowClear>
              <Select.Option value="ACTIVE">Hoạt động</Select.Option>
              <Select.Option value="INACTIVE">Khóa</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item name="roleCode" label="Quyền (Role)">
            <Select placeholder="Chọn quyền hạn" allowClear>
              <Select.Option value="ADMIN">Quản trị viên</Select.Option>
              <Select.Option value="USER">Người dùng công cộng</Select.Option>
            </Select>
          </Form.Item>
        </div>

        <Form.Item style={{ textAlign: "right" }}>
          <Space>
            <Button onClick={onResetSearch}>Xóa bộ lọc</Button>
            <Button type="primary" htmlType="submit">
              Tìm kiếm
            </Button>
          </Space>
        </Form.Item>
      </Form>
      {/* --- HẾT THANH FILTER --- */}

      <Table
        bordered
        rowKey={(record) => record.username}
        dataSource={users}
        columns={columns}
        loading={loading}
        pagination={{
          current: meta.current,
          pageSize: meta.pageSize,
          total: meta.total,
          showSizeChanger: true,
          pageSizeOptions: ["5", "10", "20", "50"],
        }}
        onChange={handleTableChange}
      />
    </div>
  );
};

export default UserTable;
