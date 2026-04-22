// src/layouts/MainLayout.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Container, Nav } from "react-bootstrap";
import Header from "../components/Header";

const MainLayout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Updated Tabs
  const tabs = [
    { id: "dashboard", label: "Home", path: "/dashboard" },
    { id: "groups", label: "Groups", path: "/groups" },
    { id: "expenses", label: "Personal Expenses", path: "/personal-expenses" },
  ];

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      {/* Header */}
      <Header />

      {/* NavBar */}
      <Container className="mt-4">
        <Nav variant="tabs">
          {tabs.map((tab) => {
            const isActive = location.pathname.startsWith(tab.path);
            return (
              <Nav.Item key={tab.id}>
                <Nav.Link
                  active={isActive}
                  onClick={() => navigate(tab.path)}
                  className={isActive ? "fw-bold" : ""}
                >
                  {tab.label}
                </Nav.Link>
              </Nav.Item>
            );
          })}
        </Nav>
      </Container>

      {/* Main content */}
      <Container className="mt-4 flex-grow-1">{children}</Container>
    </div>
  );
};

export default MainLayout;
