import { Link, useNavigate } from "react-router-dom";
import { Button, Form, Input } from "antd";
import * as authService from "../../service/auth.service.js";

export default function SignUp() {
  let navigateLogin = useNavigate();
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    const { result} = await authService.register(values);
    console.log("result: ", result.success);
    
    if (result.success) {
      navigateLogin("/");
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div className="flex items-center justify-center py-10 min-h-[80vh] my-10">
      <div className="bg-white shadow-md rounded-lg p-10 w-full max-w-md">
        <h2 className="text-center mb-6 font-semibold text-2xl text-gray-700">
          Login to Prescripto
        </h2>
        <Form
          form={form}
          layout="horizontal"
          style={{ maxWidth: 1000 }}
          initialValues={{ remember: true, layout: "horizontal" }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please input your name" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please input your email!" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item
            label="Phone No"
            name="phone"
            rules={[{ required: true, message: "Please input your number!" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit">
              Submit
            </Button>
            <p style={{ marginTop: "10px" }}>
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}
