import React, { useEffect, useState } from "react";
import axios from "axios";
import { Table, Button, Tabs, Tag, Popconfirm, message, Modal, Form, Input, Select } from "antd";

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [hotels, setHotels] = useState([]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingHotel, setEditingHotel] = useState(null);
  const [form] = Form.useForm();

  const fetchData = async () => {
    try {
      const uRes = await axios.get("http://localhost:5000/api/users");
      const cRes = await axios.get("http://localhost:5000/api/categories");
      const hRes = await axios.get("http://localhost:5000/api/hotels");
      setUsers(uRes.data);
      setCategories(cRes.data);
      setHotels(hRes.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // --- USER FUNCTIONS ---
  const handleDeleteUser = async (id) => {
    try {
        await axios.delete(`http://localhost:5000/api/users/${id}`);
        message.success("User soft deleted");
        fetchData();
    } catch (err) { console.error(err); }
  };

  const handleRoleChange = async (id, newRole) => {
    try {
        await axios.patch(`http://localhost:5000/api/users/${id}/role`, { role_id: newRole });
        message.success("Role updated");
        fetchData();
    } catch (err) { console.error(err); }
  };

  const userColumns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Email', dataIndex: 'email', key: 'email' },
    { 
      title: 'Role', key: 'role', 
      render: (_, record) => (
        <Tag color={record.role_id === 1 ? 'gold' : 'blue'}>
          {record.role_id === 1 ? 'Admin' : 'User'}
        </Tag>
      ) 
    },
    {
      title: 'Actions', key: 'action',
      render: (_, record) => (
        <div className="flex gap-2">
            {record.role_id === 2 ? (
                <Button size="small" onClick={() => handleRoleChange(record.id, 1)}>Make Admin</Button>
            ) : (
                <Button size="small" onClick={() => handleRoleChange(record.id, 2)}>Make User</Button>
            )}
            <Popconfirm title="Delete user?" onConfirm={() => handleDeleteUser(record.id)}>
                <Button danger size="small">Delete</Button>
            </Popconfirm>
        </div>
      ),
    },
  ];

  // --- CATEGORY FUNCTIONS ---
  const handleDeleteCategory = async (id) => {
    try {
        await axios.delete(`http://localhost:5000/api/categories/${id}`);
        message.success("Category deleted");
        fetchData();
    } catch (err) {
        message.error(err.response?.data || "Cannot delete");
    }
  };

  const handleAddCategory = async (values) => {
    try {
        await axios.post("http://localhost:5000/api/categories", values);
        message.success("Category added");
        fetchData();
    } catch (err) { console.error(err); }
  };

  const categoryColumns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: 'Name', dataIndex: 'name', key: 'name' },
    {
        title: 'Actions', key: 'action',
        render: (_, record) => (
          <Popconfirm title="Delete Category?" onConfirm={() => handleDeleteCategory(record.id)}>
              <Button danger size="small">Delete</Button>
          </Popconfirm>
        ),
    },
  ];

  // --- HOTEL FUNCTIONS ---
  const handleDeleteHotel = async (id) => {
    try {
        await axios.delete(`http://localhost:5000/api/hotels/${id}`);
        message.success("Hotel deleted");
        fetchData();
    } catch (err) { console.error(err); }
  };

  const openHotelModal = (hotel = null) => {
    setEditingHotel(hotel);
    if(hotel) form.setFieldsValue(hotel);
    else form.resetFields();
    setIsModalOpen(true);
  };

  const handleSaveHotel = async (values) => {
    try {
        if (editingHotel) {
            await axios.put(`http://localhost:5000/api/hotels/${editingHotel.id}`, values);
            message.success("Hotel updated");
        } else {
            await axios.post("http://localhost:5000/api/hotels", values);
            message.success("Hotel added");
        }
        setIsModalOpen(false);
        fetchData();
    } catch (err) { console.error(err); }
  };

  const hotelColumns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Category', dataIndex: 'category', key: 'category' },
    { 
        title: 'Actions', key: 'action',
        render: (_, record) => (
          <div className="flex gap-2">
            <Button size="small" onClick={() => openHotelModal(record)}>Edit</Button>
            <Popconfirm title="Delete Hotel?" onConfirm={() => handleDeleteHotel(record.id)}>
                <Button danger size="small">Delete</Button>
            </Popconfirm>
          </div>
        ),
    },
  ];

  const items = [
    {
      key: '1', label: 'User Management',
      children: <Table dataSource={users} columns={userColumns} rowKey="id" />
    },
    {
      key: '2', label: 'Categories',
      children: (
        <div>
            <Form layout="inline" onFinish={handleAddCategory} className="mb-4">
                <Form.Item name="name" rules={[{ required: true }]}><Input placeholder="New Category Name" /></Form.Item>
                <Button type="primary" htmlType="submit">Add Category</Button>
            </Form>
            <Table dataSource={categories} columns={categoryColumns} rowKey="id" />
        </div>
      ),
    },
    {
        key: '3', label: 'Hotels',
        children: (
          <div>
              <Button type="primary" onClick={() => openHotelModal(null)} className="mb-4">Add New Hotel</Button>
              <Table dataSource={hotels} columns={hotelColumns} rowKey="id" />
          </div>
        ),
      },
  ];

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6 bg-white shadow-xl rounded-xl">
      <h1 className="text-3xl font-bold mb-6">👑 Admin Dashboard</h1>
      <Tabs defaultActiveKey="1" items={items} />

      <Modal title={editingHotel ? "Edit Hotel" : "Add Hotel"} open={isModalOpen} onCancel={() => setIsModalOpen(false)} footer={null}>
        <Form form={form} layout="vertical" onFinish={handleSaveHotel}>
            <Form.Item name="name" label="Name" rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="location" label="Location" rules={[{ required: true }]}><Input /></Form.Item>
            <Form.Item name="category" label="Category" rules={[{ required: true }]}>
                <Select>
                    {categories.map(c => <Select.Option key={c.id} value={c.name}>{c.name}</Select.Option>)}
                </Select>
            </Form.Item>
            <Form.Item name="price_range" label="Price (1-5)" rules={[{ required: true }]}>
                <Select>
                    <Select.Option value={1}>1</Select.Option>
                    <Select.Option value={3}>3</Select.Option>
                    <Select.Option value={5}>5</Select.Option>
                </Select>
            </Form.Item>
            <Form.Item name="image_url" label="Image URL"><Input /></Form.Item>
            <Form.Item name="description" label="Description"><Input.TextArea rows={4} /></Form.Item>
            <Button type="primary" htmlType="submit" className="w-full">Save Hotel</Button>
        </Form>
      </Modal>
    </div>
  );
};

export default AdminPanel;