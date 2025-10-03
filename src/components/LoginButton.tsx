import { useAuth0 } from "@auth0/auth0-react";
import { Button } from "react-bootstrap";

const LoginButton: React.FC = () => {
  // Destructure loginWithRedirect and isAuthenticated from the useAuth0 hook.
  const { loginWithRedirect, isAuthenticated } = useAuth0();

  const handleLogin = async () => {
    //sends the browser to your Auth0 tenant's hosted login page
    await loginWithRedirect({
      appState: { 
        returnTo: "/profile", //user should be redirected to after logging in
      },
      authorizationParams: {
        prompt: "login", // forces the login screen to be shown (even if the user is already logged in) when they logout.
      },
    });
  };
  // If the user is not logged in, it renders the "Log In" button.
  if (!isAuthenticated) return <Button onClick={handleLogin}>Log In</Button>;
  return null; // If the user is already authenticated, the component does not render anything (returns null), meaning no login button is shown.
};

export default LoginButton;
