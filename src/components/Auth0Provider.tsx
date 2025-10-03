import React from "react";
//This is the primary Auth0 provider that gives access to the authentication context
import { Auth0Provider } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";

type Auth0ProviderWithNavigateProps = {
  children: any;
};
// This component wraps the Auth0Provider to integrate Auth0 authentication with React Router navigation.
// It ensures that after login or logout, users are redirected to the appropriate page within the React application.
// This prop represents the child components that will be wrapped by the Auth0Provider.
const Auth0ProviderWithNavigate: React.FC<Auth0ProviderWithNavigateProps> = ({
  children,
}) => {
  //redirect users after they successfully log in or log out.
  const navigate = useNavigate();
  // Configuration values for Auth0
  const domain = import.meta.env.VITE_AUTH0_DOMAIN as string;
  const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID as string;
  const redirectUri = import.meta.env.VITE_AUTH0_REDIRECT_URI as string;

  // This function handles the redirect after a successful login.
  // Auth0 uses onRedirectCallback to define what happens once the
  // user returns from the Auth0 login page.
  const onRedirectCallback = (appState: any) => {
    // If appState has a returnTo property, navigate to that; otherwise, stay on the current path.
    navigate((appState && appState.returnTo) || window.location.pathname);
  };

  // Ensure that the necessary Auth0 configuration values are present.
  if (!(domain && clientId && redirectUri)) {
    return null;
  }
  // The Auth0Provider component wraps the application and provides authentication context to its children.
  return (
    <Auth0Provider
      domain={domain}
      clientId={clientId}
      // These parameters define what information is requested from Auth0 during the authentication process
      authorizationParams={{
        redirect_uri: redirectUri, // URL to which Auth0 will redirect after authentication
        scope: "openid profile email", // request access to the user's profile and email information
      }}
      onRedirectCallback={onRedirectCallback} // function to handle redirection after login
      cacheLocation="localstorage" //This setting tells Auth0 where to store the authentication tokens
    >
      {children} {/*App.tsx */}
    </Auth0Provider>
  );
};

export default Auth0ProviderWithNavigate;
