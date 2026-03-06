import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button, Form, Input } from "antd";
import "@ant-design/v5-patch-for-react-19";
import * as authService from "../../service/auth.service.js";

export default function Login() {
  const [form] = Form.useForm();
  let navigate = useNavigate();

  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   console.log("token: ", token);
  //   if (token) {
  //     navigate("/");
  //   }
  // });

  const onFinish = async (values) => {
    const { result } = await authService.login(values);
    console.log("result: ", result.success);

    if (result.success) {
      navigate("/");
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div className="flex items-center justify-center h-[80vh]">
      <Form
        form={form}
        layout="vertical"
        style={{ maxWidth: 1000 }}
        initialValues={{ remember: true }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <h2 className="text-center mb-6 font-semibold text-xl">
          Login to Prescripto
        </h2>
        <Form.Item
          label="Email"
          name="email"
          rules={[{ required: true, message: "Please input your email!" }]}
          initialValue={"abhiky21@gmail.com"}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Password"
          name="password"
          rules={[{ required: true, message: "Please input your password!" }]}
          initialValue={"1212"}
        >
          <Input.Password />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
          <p style={{ marginTop: "10px" }}>
            New user? <Link to="/signup">Register here</Link>
          </p>
        </Form.Item>
      </Form>
    </div>
  );
}
