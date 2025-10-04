import React, { useState } from "react";
import { Button, Col, Form } from "react-bootstrap";
import { addUser } from "../Redux/actions/userActions";
import ModalComponent from "./UI/ModalComponent";
import { connect } from "react-redux";

const initialUserData = {
  name: "",
  email: "",
  designation: "Software Engineer",
  isActive: false,
  department: "",
  age: "",
};

const AddUser = ({ userData, addUser }) => {
  const [newUser, setnewUser] = useState(initialUserData);
  const [showAddModal, setShowAddModal] = useState(false);

  const handleAdd = () => {
    setShowAddModal(true);
  };

  const confirmAdd = () => {
    fetch(`https://68ddd2dcd7b591b4b78d953a.mockapi.io/keshi/users`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: newUser.name,
        email: newUser.email,
        designation: newUser.designation,
        isActive: newUser.isActive === "true" ? true : false,
        department: newUser.department,
        age: Number(newUser.age),
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        addUser(data);
        setShowAddModal(false);
        setnewUser(initialUserData);
      })
      .catch((error) => {
        console.error("There was a problem with the fetch operation:", error);
      });
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  return (
    <>
      <Col>
        <Button variant="outline-primary" className="pe-none">
          All Users <span class="badge bg-secondary">{userData.length}</span>
        </Button>
      </Col>
      <Col className="text-end">
        <Button variant="primary" onClick={handleAdd}>
          Add user
        </Button>
      </Col>

      {showAddModal && (
        <ModalComponent
          showModal={showAddModal}
          setShowModal={setShowAddModal}
          confirmAction={confirmAdd}
          title="Add New Employer"
          content={
            <NewUserFormComponent newUser={newUser} setnewUser={setnewUser} />
          }
          confirmButtonText="Update"
          cancelButtonText="Cancel"
          isConfirmDisabled={
            newUser.name === "" ||
            newUser.email === "" ||
            !validateEmail(newUser.email)
          }
        />
      )}
    </>
  );
};

const NewUserFormComponent = ({ newUser, setnewUser }) => {
  return (
    <div>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="name"
            name="name"
            value={newUser.name}
            onChange={(e) => setnewUser({ ...newUser, name: e.target.value })}
            required
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            placeholder="email"
            name="email"
            value={newUser.email}
            onChange={(e) => setnewUser({ ...newUser, email: e.target.value })}
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Designation</Form.Label>
          <Form.Control
            as="select"
            name="designation"
            value={newUser.designation}
            onChange={(e) =>
              setnewUser({
                ...newUser,
                designation: e.target.value,
              })
            }
          >
            <option value="Software Engineer">Software Engineer</option>
            <option value="Sr. Software Engineer">Sr. Software Engineer</option>
            <option value="Tech Lead">Tech Lead</option>
            <option value="Product Manager">Product Manager</option>
          </Form.Control>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Status</Form.Label>
          <Form.Control
            as="select"
            name="isActive"
            value={newUser.isActive.toString()} // Convert boolean to string
            onChange={(e) =>
              setnewUser({
                ...newUser,
                isActive: e.target.value,
              })
            }
          >
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </Form.Control>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Department</Form.Label>
          <Form.Control
            type="text"
            placeholder="Department"
            name="department"
            value={newUser.department}
            onChange={(e) => setnewUser({ ...newUser, department: e.target.value })}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Age</Form.Label>
          <Form.Control
            type="number"
            placeholder="56"
            name="age"
            value={newUser.age}
            onChange={(e) => setnewUser({ ...newUser, age: e.target.value })}
          />
        </Form.Group>
      </Form>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    userData: state.user.userData,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    addUser: (data) => dispatch(addUser(data)),
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(AddUser);
