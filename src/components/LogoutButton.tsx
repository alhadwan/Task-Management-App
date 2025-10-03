import { useAuth0 } from "@auth0/auth0-react"; //A hook provided by the Auth0 React SDK that gives access to authentication methods and state
import { Button } from "react-bootstrap";

const LogoutButton: React.FC = () => {
  //Destructure the logout function and isAuthenticated boolean from the useAuth0 hook
  const { logout, isAuthenticated } = useAuth0();

  const handleLogout = () => {
    logout({
      logoutParams: {
        //This parameter can be set to window.location.origin to redirect the user back to the same origin (e.g., the homepage)
        returnTo: window.location.origin,
      },
    });
  };
  
  // If the user is authenticated (isAuthenticated is true),
  // the button is rendered with the text "Log Out"
  // If the user is not authenticated, nothing is rendered (returns null)
  if (isAuthenticated) return <Button onClick={handleLogout}>Log Out</Button>;
  return null; 
};

export default LogoutButton;
