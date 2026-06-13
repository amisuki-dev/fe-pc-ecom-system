"use client";
import { Button, Col, Divider, Form, Input, Row, message } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { authenticate } from "@/app/action";

const Login = () => {
  // const onFinish = async (values: any) => {
  //   console.log("value", values);
  //   const { identifier, password } = values;
  //   //trigger signin
  //   const signInRequest = await signIn("credentials", {
  //     identifier,
  //     password,
  //     redirectTo: "/dashboard",
  //   });
  //   console.log("sign in function", signInRequest);

  const router = useRouter();

  const onFinish = async (values: unknown) => {
    console.log("value input: ", values);

    // Gọi qua Server Action thay vì gọi signIn trực tiếp ở Client
    const res = await authenticate(values);

    console.log("check response from action: ", res);

    if (res?.error) {
      // Hiển thị lỗi nếu login thất bại giống phút [00:44:15]
      message.error(res.error);
    } else {
      message.success("Đăng nhập thành công!");
      router.push("/dashboard "); // Điều hướng thủ công bằng router của Next.js
    }
  };

  return (
    <Row justify={"center"} style={{ marginTop: "30px" }}>
      <Col xs={24} md={16} lg={8}>
        <fieldset
          style={{
            padding: "15px",
            margin: "5px",
            border: "1px solid #ccc",
            borderRadius: "5px",
          }}
        >
          <legend>Đăng Nhập</legend>
          <Form
            name="basic"
            onFinish={onFinish}
            autoComplete="off"
            layout="vertical"
          >
            <Form.Item
              label="Tài khoản"
              name="identifier"
              rules={[
                {
                  required: true,
                  message: "Vui lòng nhập thông tin tài khoản hoặc email",
                },
              ]}
            >
              <Input placeholder="Tài khoản hoặc email" />
            </Form.Item>

            <Form.Item
              label="Mật khẩu"
              name="password"
              rules={[
                {
                  required: true,
                  message: "Vui lòng đăng nhập mật khẩu",
                },
              ]}
            >
              <Input.Password placeholder="Mật khẩu" />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit">
                Login
              </Button>
            </Form.Item>
          </Form>
          <Link href={"/"}>
            <ArrowLeftOutlined /> Quay lại trang chủ
          </Link>
          <Divider />
          <div style={{ textAlign: "center" }}>
            Chưa có tài khoản?{" "}
            <Link href={"/auth/register"}>Đăng ký tại đây</Link>
          </div>
        </fieldset>
      </Col>
    </Row>
  );
};

export default Login;
