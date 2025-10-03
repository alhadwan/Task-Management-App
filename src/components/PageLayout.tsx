import { Col, Container } from "react-bootstrap";
import NavBar from "./NavBar";
// import NavBarButtons from "./NavBarButtons";

//TypeScript type definition for the PageLayout component’s props.
type PageLayoutProps = {
  children?: React.ReactNode;
};

const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  return (
    <Container className="mt-3 p-3 mb-3 border border-dark rounded">
      <Col>
        <NavBar />
      </Col>
      {/* <h1>My App</h1> */}
      {/* {children}: This is where dynamic content passed to the PageLayout component will be rendered. 
      For example, if PageLayout is used for a page like a user profile, 
      the profile content will be rendered inside this section. */}
      {children}
      {/* <footer>
        <NavBarButtons />
      </footer> */}
    </Container>
  );
};

export default PageLayout;
