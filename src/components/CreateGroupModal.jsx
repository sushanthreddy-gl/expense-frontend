// src/components/CreateGroupModal.jsx
import React, { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { Modal, Button, Form, ListGroup, Badge, Alert, Stack } from "react-bootstrap";
import API from "../api/axiosInstance";

const CreateGroupModal = ({ open, onClose, onCreated }) => {
  const user = useSelector((s) => s.user.user);

  const [name, setName] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [members, setMembers] = useState(() =>
    user ? [{ _id: user.id, username: user.username, email: user.email }] : []
  );
  const [error, setError] = useState("");
  const [searchMessage, setSearchMessage] = useState("");
  const searchInputRef = useRef(null);

  // Ensure current user is present whenever modal opens / user changes
  useEffect(() => {
    if (!open || !user) return;
    setMembers((prev) => {
      if (prev.find((m) => String(m._id) === String(user.id))) return prev;
      return [{ _id: user.id, username: user.username, email: user.email }, ...prev];
    });
  }, [open, user]);

  if (!open) return null;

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
    if (members.find((m) => String(m._id) === String(u._id))) {
      setSearchMessage("User already added");
      setTimeout(() => {
        setSearchMessage("");
        searchInputRef.current?.focus();
      }, 1800);
      return;
    }

    setMembers([...members, u]);
    setSearchQuery("");
    setSearchResults([]);
    searchInputRef.current?.focus();
  };

  const removeMember = (id) => {
    if (user && String(id) === String(user.id)) return; // keep current user
    setMembers(members.filter((m) => String(m._id) !== String(id)));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Group name is required");
      return;
    }

    if (members.length < 1) {
      setError("Select at least one member to form a group");
      return;
    }

    try {
      const memberIds = [...members.map((m) => m._id), user.id];
      const uniqueMemberIds = [...new Set(memberIds)];

      const res = await API.post("/groups", {
        name,
        members: uniqueMemberIds,
      });

      if (res.data?.group) {
        onCreated(res.data.group);
        setName("");
        setMembers(user ? [{ _id: user.id, username: user.username, email: user.email }] : []);
        setSearchQuery("");
        setSearchResults([]);
        onClose();
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create group");
    }
  };

  return (
    <Modal show={open} onHide={onClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Create Group</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        {searchMessage && <Alert variant="warning">{searchMessage}</Alert>}

        <Form onSubmit={handleSubmit}>
          {/* Group Name */}
          <Form.Group className="mb-3">
            <Form.Label>Group Name</Form.Label>
            <Form.Control
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Group name (e.g., Goa Trip)"
              required
            />
          </Form.Group>

          {/* Search Users */}
          <Form.Group className="mb-3">
            <Form.Label>Add Members</Form.Label>
            <Form.Control
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              placeholder="Search by username or email"
              onChange={(e) => searchUsers(e.target.value)}
            />

            {searchResults.length > 0 && (
              <ListGroup className="mt-2" style={{ maxHeight: "200px", overflowY: "auto" }}>
                {searchResults.map((u) => (
                  <ListGroup.Item
                    key={u._id}
                    action
                    onClick={() => addMember(u)}
                    className="d-flex justify-content-between align-items-center"
                  >
                    <span>{u.username} ({u.email})</span>
                    <Button size="sm" variant="outline-primary" onClick={(e) => { e.stopPropagation(); addMember(u); }}>
                      Add
                    </Button>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            )}
          </Form.Group>

          {/* Selected Members */}
          <Form.Group className="mb-3">
            <Form.Label>Selected Members</Form.Label>
            {members.length === 0 ? (
              <p className="text-muted">No members selected</p>
            ) : (
              <Stack direction="horizontal" gap={2} className="flex-wrap">
                {members.map((m) => (
                  <Badge bg="secondary" key={m._id} className="d-flex align-items-center gap-1">
                    {m.username}
                    {user && String(m._id) === String(user.id) && <small>(you)</small>}
                    <Button
                      size="sm"
                      variant="light"
                      className="text-danger ms-1 p-0"
                      onClick={() => removeMember(m._id)}
                      disabled={user && String(m._id) === String(user.id)}
                    >
                      ✕
                    </Button>
                  </Badge>
                ))}
              </Stack>
            )}
          </Form.Group>

          {/* Actions */}
          <div className="d-flex justify-content-end gap-2">
            <Button variant="secondary" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="primary">Create</Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default CreateGroupModal;
