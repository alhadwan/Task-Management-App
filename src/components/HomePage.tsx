import { Col, Container } from "react-bootstrap";
// import LoginButton from "./LoginButton";
// import LogoutButton from "./LogoutButton";
import PageLayout from "./PageLayout";

const HomePage: React.FC = () => {
  return (
    <PageLayout>
      <Container>
        <Col>
          <h1 className="text-center">Task Management App</h1>
          {/* <LoginButton />
          <LogoutButton /> */}
        </Col>
      </Container>
    </PageLayout>
  );
};

export default HomePage;
