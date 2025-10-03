// withAuthenticationRequired is a function provided by the Auth0 React SDK that wraps a component and enforces authentication. If the user is not authenticated, they are redirected to the login page. If the user is authenticated, the original component is rendered.
import { withAuthenticationRequired } from "@auth0/auth0-react";

type AuthenticationGuardProps = {
  component: React.ReactNode | any; // The component prop represents the component that you want to wrap and protect with authentication.
};
//Here, the withAuthenticationRequired function is called to wrap the component passed as a prop.
const AuthenticationGuard: React.FC<AuthenticationGuardProps> = ({
  component,
}) => {
  const Component = withAuthenticationRequired(component, {
    //If the user is not authenticated, they will be redirected to the Auth0 login page.
    onRedirecting: () => <div>Redirecting you to the login page...</div>,
  });

  return <Component />;
};

export default AuthenticationGuard;
