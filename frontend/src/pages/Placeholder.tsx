import { Button, Card } from "antd";
import { useNavigate } from "react-router-dom";
import { StatusResult } from "../components/StatusResult";

// Stand-in for modules not built yet (Work in progress illustration).
export const Placeholder = ({ title }: { title: string }) => (
  <Card>
    <StatusResult kind="wip" title={`${title} — work in progress`} />
  </Card>
);

// Catch-all route.
export const NotFound = () => {
  const navigate = useNavigate();
  return (
    <Card>
      <StatusResult
        kind="notFound"
        extra={
          <Button type="primary" onClick={() => navigate("/")}>
            Back to home
          </Button>
        }
      />
    </Card>
  );
};
