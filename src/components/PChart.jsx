// src/components/charts/CategoryPieChart.jsx
import React from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { Card, Spinner } from "react-bootstrap";
import { formatCurrency } from "../utils/helpers.js";

const COLORS = ["#0d6efd", "#6610f2", "#6f42c1", "#d63384", "#fd7e14", "#20c997", "#198754"];

const PChart = ({ loading, data, title }) => {
  return (
    <Card className="shadow-sm mb-4">
      <Card.Body>
        <Card.Title>{title}</Card.Title>

        {loading ? (
          <div className="d-flex justify-content-center py-3">
            <Spinner animation="border" />
          </div>
        ) : data.length === 0 ? (
          <p className="text-muted">No expenses to show</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value)} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        )}
      </Card.Body>
    </Card>
  );
};

export default PChart;
