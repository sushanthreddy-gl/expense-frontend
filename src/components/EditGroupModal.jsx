// src/components/EditGroupModal.jsx
import React, { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { Modal, Button, Form, InputGroup, ListGroup, Badge, Alert, Stack } from "react-bootstrap";
import API from "../api/axiosInstance";

const EditGroupModal = ({ open, onClose, group, onUpdated, onDeleted }) => {
  const user = useSelector((s) => s.user.user);

  const [name, setName] = useState("");
  const [members, setMembers] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (group) {
      setName(group.name || "");
      setMembers(group.members || []);
    }
  }, [group]);

  if (!group) return null;

  const isCreator = group.createdBy === user.id;

  const searchUsers = async (q) => {
    setSearchQuery(q);
    if (!q.trim()) {
      setSearchResults([]);
      return;
    }
    try {
      const res = await API.get(`/users/search?q=${q}`);
      setSearchResults(res.data.users);
    } catch (err) {
      console.error(err);
    }
  };

  const addMember = (u) => {
    if (members.find((m) => m._id === u._id)) return;
    setMembers([...members, u]);
    setSearchQuery("");
    setSearchResults([]);
    searchInputRef.current?.focus();
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");

    if (!isCreator) {
      setError("Only the group creator can update this group.");
      return;
    }

    if (!name.trim()) {
      setError("Group name cannot be empty");
      return;
    }

    try {
      const currentMemberIds = members.map((m) => m._id);
      const originalMemberIds = group.members.map((m) => m._id);
      const membersToAdd = currentMemberIds.filter(
        (id) => !originalMemberIds.includes(id)
      );

      const res = await API.put(`/groups/${group._id}`, {
        name,
        membersToAdd,
      });

      onUpdated(res.data.group);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update group");
    }
  };

  const handleDelete = async () => {
    if (!isCreator) {
      setError("Only the group creator can delete this group.");
      return;
    }

    try {
      await API.delete(`/groups/${group._id}`);
      onDeleted(group._id);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete group");
    }
  };

  return (
    <Modal show={open} onHide={onClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Edit Group</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        {!isCreator && (
          <Alert variant="warning">
            You are not the creator. You cannot edit this group.
          </Alert>
        )}

        <Form onSubmit={handleUpdate}>
          <Form.Group className="mb-3">
            <Form.Label>Group Name</Form.Label>
            <Form.Control
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={!isCreator}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Add Members</Form.Label>
            <Form.Control
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              placeholder="Search by username or email"
              onChange={(e) => searchUsers(e.target.value)}
              disabled={!isCreator}
            />

            {searchResults.length > 0 && (
              <ListGroup className="mt-2" style={{ maxHeight: "200px", overflowY: "auto" }}>
                {searchResults.map((u) => (
                  <ListGroup.Item
                    key={u._id}
                    action
                    onClick={() => addMember(u)}
                  >
                    {u.username} ({u.email})
                  </ListGroup.Item>
                ))}
              </ListGroup>
            )}
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Members</Form.Label>
            <Stack direction="horizontal" gap={2} className="flex-wrap">
              {members.map((m, i) => (
                <Badge bg="secondary" key={String(m._id ?? m.id ?? `${m.username}-${i}`)}>
                  {m.username}
                </Badge>
              ))}
            </Stack>
          </Form.Group>

          <div className="d-flex justify-content-between mt-4">
            {isCreator && (
              <Button variant="danger" onClick={() => setConfirmDelete(true)}>
                Delete Group
              </Button>
            )}

            <div className="d-flex gap-2">
              <Button variant="secondary" onClick={onClose}>
                Cancel
              </Button>

              {isCreator && (
                <Button type="submit" variant="primary">
                  Save Changes
                </Button>
              )}
            </div>
          </div>
        </Form>

        {confirmDelete && (
          <Alert variant="danger" className="mt-3">
            <p>Are you sure? This action cannot be undone.</p>
            <div className="d-flex justify-content-end gap-2">
              <Button variant="secondary" onClick={() => setConfirmDelete(false)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={handleDelete}>
                Yes, Delete
              </Button>
            </div>
          </Alert>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default EditGroupModal;
