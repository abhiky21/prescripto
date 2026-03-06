import { useEffect, useState } from 'react'
import zustand from '../Store/zustand';
import * as userService from "../../service/user.service.js";
import { Button, Space, Table } from 'antd';
import { useNavigate } from 'react-router-dom';
import { DeleteOutlined, PrinterOutlined } from "@ant-design/icons";
import { AppointmentPdf } from '../../utils/AppointmentPdf.js';

function Appointment_show() {
  const { userdata, user, userid } = zustand()
  const navigateToLogin = useNavigate()
  let navigateToPage = useNavigate();
  // const [data, setData] = useState([]);

const cols = [
  { title: "Doctor", dataIndex: "doctor" },
  { title: "Date & Time", dataIndex: "date" },
  { title: "Department", dataIndex: "department" },
  { title: "Status", dataIndex: "status" },
  {
    title: "",
    dataIndex: "id",
    width: 80,
    render: (id, row) => (
      <div className="flex items-center justify-center p-2">
        <Space.Compact>
          <Button>
            <DeleteOutlined onClick={() => del(id)}/>
          </Button>
          <Button>
            <PrinterOutlined onClick={() => AppointmentPdf()}/>
          </Button>
        </Space.Compact>
      </div>
    )
  }
];



const del = async (id) => {
  
    const  success  = await userService.deleteAppointment(id);
    if (success) {
      userService.fetchedAppointment(userid);
      console.log(success);
    }
  };

// const fetchAppointment = async (id) => {
//   const {success, result} = await userService.fetchedAppointment(id);
//   if(success) {
//     console.log(success);
//     setData(result)
    
//   }
// }


useEffect(() => {
  
  const token = localStorage.getItem('token')
  if(token) {
    userService.fetchedAppointment(userid);
  } else {
    navigateToLogin("/login");
  }
}, [])

  return (
    <div>
      <Table rowClassName={() => "group"} rowKey={record => record.id} size="small" columns={cols} dataSource={userdata}></Table>
      </div>
  )
}

export default Appointment_show;
