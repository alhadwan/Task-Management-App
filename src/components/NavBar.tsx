import { Nav, Navbar } from "react-bootstrap";
// a hook that helps manage user authentication in a React application
import { useAuth0 } from "@auth0/auth0-react";
import NavBarButtons from "./NavBarButtons";

const NavBar: React.FC = () => {
  // If true, the user is logged in; if false, the user is not logged in.
  const { isAuthenticated } = useAuth0();

  return (
    <Navbar className="me-auto bg-dark p-2 mb-3" variant="dark">
      <Nav>
        <Nav.Link href="/">Home</Nav.Link>
        {isAuthenticated && (
          <>
            {/* If the user is authenticated (isAuthenticated is true), 
          the "Profile" and "Dashboard" links are displayed in the navigation bar. */}
            <Nav.Link href="/profile"> Profile</Nav.Link>
            <Nav.Link href="/dashboard"> Dashboard</Nav.Link>
          </>
        )}
        <NavBarButtons />
      </Nav>
    </Navbar>
  );
};

export default NavBar;
