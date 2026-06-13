import { useEffect, useState } from "react";

import API from "../api/axios";
import authHeader from "../api/authHeader";

import "./GroupModal.css";

const GroupModal = ({ fetchChats }) => {

  const [show, setShow] = useState(false);

  const [users, setUsers] = useState([]);

  const [groupName, setGroupName] =
    useState("");

  const [selectedUsers, setSelectedUsers] =
    useState([]);


  // FETCH USERS
  const fetchUsers = async () => {

    try {

      const res = await API.get(
        "/auth/users",
        authHeader()
      );

      setUsers(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);


  // SELECT USER
  const handleUserSelect = (id) => {

    if (selectedUsers.includes(id)) {

      setSelectedUsers(
        selectedUsers.filter(
          (userId) => userId !== id
        )
      );

    } else {

      setSelectedUsers([
        ...selectedUsers,
        id,
      ]);

    }
  };


  // CREATE GROUP
  const createGroup = async () => {

    try {

      if (
        !groupName ||
        selectedUsers.length === 0
      ) {
        return alert(
          "Please fill all fields"
        );
      }

      await API.post(
        "/chat/group",
        {
          name: groupName,
          users: selectedUsers,
        },
        authHeader()
      );

      alert("Group Created");

      setGroupName("");

      setSelectedUsers([]);

      setShow(false);

      fetchChats();

    } catch (error) {

      console.log(error);

      alert(
        error?.response?.data?.message ||
        "Error creating group"
      );
    }
  };

  return (
    <>

      {/* OPEN BUTTON */}
      <button
        className="group-btn"
        onClick={() => setShow(true)}
      >
        Create Group
      </button>


      {/* MODAL */}
      {
        show && (

          <div
            className="modal-overlay"
            onClick={() => setShow(false)}
          >

            <div
              className="modal-box"
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              <h2>Create Group</h2>


              {/* INPUT */}
              <input
                className="group-input"
                type="text"
                placeholder="Enter Group Name"
                value={groupName}
                onChange={(e) =>
                  setGroupName(
                    e.target.value
                  )
                }
              />


              {/* USERS */}
              <div className="users-list">

                {
                  users.map((user) => (

                    <div
                      key={user._id}
                      className={
                        selectedUsers.includes(
                          user._id
                        )
                          ? "user-item active-user"
                          : "user-item"
                      }
                      onClick={() =>
                        handleUserSelect(
                          user._id
                        )
                      }
                    >

                      {user.name}

                    </div>

                  ))
                }

              </div>


              {/* BUTTONS */}
              <div className="modal-buttons">

                <button
                  className="create-btn"
                  onClick={createGroup}
                >
                  Create
                </button>

                <button
                  className="close-btn"
                  onClick={() =>
                    setShow(false)
                  }
                >
                  Cancel
                </button>

              </div>

            </div>

          </div>

        )
      }

    </>
  );
};

export default GroupModal;