// src/components/GroupCard.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Card, Button, Badge, Stack } from "react-bootstrap";
import EditGroupModal from "./EditGroupModal";

const GroupCard = ({ group, onUpdated, onDeleted }) => {
  const navigate = useNavigate();
  const [openEdit, setOpenEdit] = useState(false);
  const user = useSelector((s) => s.user.user);

  const membersCount = group.members ? group.members.length : 0;
  const isCreator = user && group && String(group.createdBy) === String(user.id);

  return (
    <>
      <Card className="mb-3 shadow-sm">
        <Card.Body>
          <Stack direction="horizontal" gap={3} className="justify-content-between align-items-center">
            <div>
              <Card.Title>{group.name}</Card.Title>
              <Card.Text className="text-muted mb-0">
                {membersCount} member{membersCount !== 1 ? "s" : ""}
              </Card.Text>
            </div>

            <Stack direction="horizontal" gap={2}>
              <Button
                variant="outline-primary"
                size="sm"
                onClick={() => navigate(`/groups/${group._id}`)}
              >
                Open
              </Button>

              {isCreator && (
                <>
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    onClick={() => setOpenEdit(true)}
                  >
                    Edit
                  </Button>

                  <EditGroupModal
                    open={openEdit}
                    onClose={() => setOpenEdit(false)}
                    group={group}
                    onUpdated={() => {
                      onUpdated?.();
                      setOpenEdit(false);
                    }}
                    onDeleted={() => {
                      onDeleted?.();
                      setOpenEdit(false);
                    }}
                  />
                </>
              )}
            </Stack>
          </Stack>
        </Card.Body>
      </Card>
    </>
  );
};

export default GroupCard;
