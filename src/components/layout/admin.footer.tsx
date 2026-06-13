"use client";
import { Layout } from "antd";

const AdminFooter = () => {
  const { Footer } = Layout;

  return (
    <>
      <Footer style={{ textAlign: "center" }}>
        Amisuki Developer ©{new Date().getFullYear()} Created by @amisuki
      </Footer>
    </>
  );
};

export default AdminFooter;
