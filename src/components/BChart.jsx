import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LabelList
} from "recharts";

import { Card } from "react-bootstrap";

const BChart = ({ loading, data, title }) => {
  return (
    <Card className="shadow-sm mb-4">
      <Card.Body>
        <Card.Title>{title}</Card.Title>

        {loading ? (
          <div className="d-flex justify-content-center py-3">
            <span>Loading...</span>
          </div>
        ) : data.length === 0 ? (
          <p className="text-muted">No expenses to show</p>
        ) : (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis
                dataKey="groupName"
                interval={0}
                angle={-25}
                textAnchor="end"
                height={70}
              />

              <YAxis domain={[0, (dataMax) => dataMax * 1.2]} allowDecimals={false} />

              <Tooltip formatter={(val) => `₹ ${val}`} />

              <Bar dataKey="userTotal" barSize={50} fill="#8884d8">
                <LabelList
                  dataKey="userTotal"
                  position="top"
                  formatter={(v) => `₹${v.toFixed(2)}`}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </Card.Body>
    </Card>
  );
};

export default BChart;
