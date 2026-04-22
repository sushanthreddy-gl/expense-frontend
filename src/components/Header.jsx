// src/components/Header.jsx
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../store/userSlice";
import { Navbar, Container, Button, Nav } from "react-bootstrap";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  return (
    <Navbar bg="white" expand="md" className="shadow-sm rounded mb-3">
      <Container>
        {/* App Title */}
        <Navbar.Brand className="d-flex align-items-center gap-2 fw-bold text-primary">
          💸 Expense Splitter
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-user" />
        <Navbar.Collapse id="navbar-user" className="justify-content-end">
          <Nav className="align-items-center gap-3">
            {user && (
              <span className="text-secondary">
                Welcome, <b>{user.username}</b> 👋
              </span>
            )}
            <Button variant="danger" onClick={handleLogout}>
              Logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
